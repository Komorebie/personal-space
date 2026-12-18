(function (global) {
  const STORAGE_KEY = "personal_site_exam_hub_v1";

  const DEFAULT_STATE = {
    version: 2,
    lastModified: 0,
    attempts: {}, // { [qid]: { lastAnswer: string[], isCorrect: boolean, correctCount: number, wrongCount: number, updatedAt: number } }
    wrongBook: [], // string[]
    favorites: [], // string[]
    lastSeqIndex: { all: 0, ml: 0, dl: 0, em: 0 },
    examHistory: [], // Array<{ id, title, course, mode, total, correct, score, durationSec, timestamp }>
    essayProgress: {}, // { [id]: { checked: number[], score: number, draft: string, updatedAt: number } }
    mlNotesReviewed: {}, // { [chapterNum]: boolean }
    mlExamProgress: {}, // { [examId]: { choices, fills, fillGrades, codeDraft, codeChecked, calcDrafts, calcChecked, submitted, totalScore, updatedAt } }
    dlGlossaryMastered: {}, // { [termId]: boolean }
    emExamProgress: {}, // { [paperId]: { choices, fills, fillGrades, calcDrafts, calcScores, submitted, totalScore, updatedAt } }
    emMastered: {}, // { [topicOrSyllabusId]: boolean }
    settings: {
      autoNextOnCorrect: false,
      autoRemoveWrong: true
    }
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function normalizeState(parsed) {
    if (!parsed || typeof parsed !== "object") return cloneDefault();
    return {
      version: 2,
      lastModified: typeof parsed.lastModified === "number" ? parsed.lastModified : 0,
      attempts: parsed.attempts && typeof parsed.attempts === "object" ? parsed.attempts : {},
      wrongBook: Array.isArray(parsed.wrongBook) ? parsed.wrongBook : [],
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      lastSeqIndex: Object.assign({ all: 0, ml: 0, dl: 0, em: 0 }, parsed.lastSeqIndex || {}),
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      essayProgress:
        parsed.essayProgress && typeof parsed.essayProgress === "object" ? parsed.essayProgress : {},
      mlNotesReviewed:
        parsed.mlNotesReviewed && typeof parsed.mlNotesReviewed === "object" ? parsed.mlNotesReviewed : {},
      mlExamProgress:
        parsed.mlExamProgress && typeof parsed.mlExamProgress === "object" ? parsed.mlExamProgress : {},
      dlGlossaryMastered:
        parsed.dlGlossaryMastered && typeof parsed.dlGlossaryMastered === "object"
          ? parsed.dlGlossaryMastered
          : {},
      emExamProgress:
        parsed.emExamProgress && typeof parsed.emExamProgress === "object" ? parsed.emExamProgress : {},
      emMastered:
        parsed.emMastered && typeof parsed.emMastered === "object" ? parsed.emMastered : {},
      settings: Object.assign(cloneDefault().settings, parsed.settings || {})
    };
  }

  function hasAnyData(st) {
    if (!st) return false;
    return (
      Object.keys(st.attempts || {}).length > 0 ||
      (st.wrongBook || []).length > 0 ||
      (st.favorites || []).length > 0 ||
      (st.examHistory || []).length > 0 ||
      Object.keys(st.essayProgress || {}).length > 0 ||
      Object.keys(st.mlNotesReviewed || {}).length > 0 ||
      Object.keys(st.mlExamProgress || {}).length > 0 ||
      Object.keys(st.dlGlossaryMastered || {}).length > 0 ||
      Object.keys(st.emExamProgress || {}).length > 0 ||
      Object.keys(st.emMastered || {}).length > 0
    );
  }

  function loadLocalState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      return normalizeState(JSON.parse(raw));
    } catch (e) {
      return cloneDefault();
    }
  }

  let state = loadLocalState();
  let syncMode = "browser"; // "cloud" | "disk" | "browser"
  let diskApiAvailable = false;
  let saveTimer = null;

  let cloudToken = null;
  let cloudTokenExpiresAt = 0;
  let cloudApiAvailable = false;
  let cloudBaseLastModified = 0;
  let cloudSaveTimer = null;
  let cloudSaving = false;
  let cloudDirty = false;
  let cloudForceReplacePending = false;
  let lastCloudSyncAt = 0;

  const listeners = [];

  function notifyListeners() {
    listeners.forEach((fn) => {
      try {
        fn({ syncMode, state, lastCloudSyncAt });
      } catch (e) {}
    });
  }

  function getCloudConfig() {
    const cfg = global.SITE_CONFIG && global.SITE_CONFIG.cloudSync;
    if (!cfg || !cfg.enabled || !cfg.supabaseUrl || !cfg.publishableKey) return null;
    const base = String(cfg.supabaseUrl).replace(/\/+$/, "");
    const fnName = cfg.syncFunction || "sync-progress";
    return {
      endpoint: base + "/functions/v1/" + fnName,
      apikey: cfg.publishableKey
    };
  }

  async function fetchWithTimeout(url, options, timeoutMs) {
    if (typeof global.fetch !== "function") {
      throw new Error("fetch unavailable");
    }
    if (typeof global.AbortController !== "function" || !timeoutMs) {
      return global.fetch(url, options);
    }
    const controller = new global.AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await global.fetch(url, Object.assign({}, options, { signal: controller.signal }));
    } finally {
      clearTimeout(timer);
    }
  }

  function mergeStateData(localState, remoteState) {
    const primary = remoteState.lastModified >= localState.lastModified ? remoteState : localState;
    const secondary = primary === remoteState ? localState : remoteState;
    const merged = normalizeState(JSON.parse(JSON.stringify(primary)));

    Object.keys(secondary.attempts).forEach((qid) => {
      const sAtt = secondary.attempts[qid];
      const pAtt = merged.attempts[qid];
      if (!pAtt || (sAtt.updatedAt || 0) > (pAtt.updatedAt || 0)) {
        merged.attempts[qid] = sAtt;
      }
    });
    Object.keys(secondary.essayProgress).forEach((eid) => {
      const sEp = secondary.essayProgress[eid];
      const pEp = merged.essayProgress[eid];
      if (!pEp || (sEp.updatedAt || 0) > (pEp.updatedAt || 0)) {
        merged.essayProgress[eid] = sEp;
      }
    });
    Object.keys(secondary.mlNotesReviewed || {}).forEach((ch) => {
      if (secondary.mlNotesReviewed[ch] && !merged.mlNotesReviewed[ch]) {
        merged.mlNotesReviewed[ch] = true;
      }
    });
    Object.keys(secondary.mlExamProgress || {}).forEach((examId) => {
      const sEx = secondary.mlExamProgress[examId];
      const pEx = merged.mlExamProgress[examId];
      if (!pEx || (sEx.updatedAt || 0) > (pEx.updatedAt || 0)) {
        merged.mlExamProgress[examId] = sEx;
      }
    });
    Object.keys(secondary.dlGlossaryMastered || {}).forEach((tid) => {
      if (secondary.dlGlossaryMastered[tid] && !merged.dlGlossaryMastered[tid]) {
        merged.dlGlossaryMastered[tid] = true;
      }
    });
    Object.keys(secondary.emExamProgress || {}).forEach((pid) => {
      const sP = secondary.emExamProgress[pid];
      const pP = merged.emExamProgress[pid];
      if (!pP || (sP.updatedAt || 0) > (pP.updatedAt || 0)) {
        merged.emExamProgress[pid] = sP;
      }
    });
    Object.keys(secondary.emMastered || {}).forEach((mid) => {
      if (secondary.emMastered[mid] && !merged.emMastered[mid]) {
        merged.emMastered[mid] = true;
      }
    });

    merged.lastModified = Math.max(localState.lastModified || 0, remoteState.lastModified || 0, Date.now());
    return merged;
  }

  function saveLocalOnly() {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore browser storage restrictions gracefully
    }
  }

  function pushToDisk(immediate) {
    if (!diskApiAvailable || typeof global.fetch !== "function") return;
    const doPost = () => {
      global
        .fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(state),
          keepalive: true
        })
        .catch(() => {});
    };
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (immediate) {
      doPost();
    } else {
      saveTimer = setTimeout(doPost, 180);
    }
  }

  function pushToCloud(immediate, forceReplace) {
    const cfg = getCloudConfig();
    if (!cfg || !cloudToken || !cloudApiAvailable) return;
    if (cloudTokenExpiresAt && Date.now() >= cloudTokenExpiresAt) {
      cloudToken = null;
      cloudApiAvailable = false;
      syncMode = diskApiAvailable ? "disk" : "browser";
      notifyListeners();
      return;
    }

    cloudDirty = true;
    if (forceReplace) cloudForceReplacePending = true;

    const doUpload = async () => {
      if (!cloudToken || !cloudApiAvailable) return;
      if (cloudSaving) {
        if (!cloudSaveTimer) {
          cloudSaveTimer = setTimeout(() => {
            cloudSaveTimer = null;
            if (cloudDirty) doUpload();
          }, 500);
        }
        return;
      }

      const useForce = cloudForceReplacePending;
      const snapshot = state;
      const snapshotModified = snapshot.lastModified || Date.now();
      const payloadStr = JSON.stringify({
        action: "save",
        state: snapshot,
        baseLastModified: cloudBaseLastModified,
        forceReplace: useForce
      });

      cloudSaving = true;
      try {
        const useKeepalive = !!immediate && payloadStr.length < 58000;
        const resp = await fetchWithTimeout(
          cfg.endpoint,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              apikey: cfg.apikey,
              "x-owner-token": cloudToken
            },
            body: payloadStr,
            keepalive: useKeepalive
          },
          12000
        );

        if (resp.status === 401) {
          cloudToken = null;
          cloudApiAvailable = false;
          syncMode = diskApiAvailable ? "disk" : "browser";
          notifyListeners();
          return;
        }

        if (!resp.ok) return;
        const json = await resp.json();
        if (!json || !json.ok) return;

        cloudBaseLastModified = Number(json.clientLastModified || snapshotModified);
        lastCloudSyncAt = Date.now();
        if (state.lastModified === snapshotModified) {
          cloudDirty = false;
          cloudForceReplacePending = false;
        }

        if (json.merged && json.data) {
          state = normalizeState(json.data);
          cloudBaseLastModified = Number(json.clientLastModified || state.lastModified || Date.now());
          saveLocalOnly();
          pushToDisk(true);
          notifyListeners();
        }
      } catch (e) {
        // Keep cloudDirty = true for retry on next edit or online reconnect
      } finally {
        cloudSaving = false;
      }
    };

    if (cloudSaveTimer) {
      clearTimeout(cloudSaveTimer);
      cloudSaveTimer = null;
    }

    if (immediate) {
      doUpload();
    } else {
      cloudSaveTimer = setTimeout(() => {
        cloudSaveTimer = null;
        doUpload();
      }, 600);
    }
  }

  function saveState(immediate, forceReplace) {
    state.lastModified = Date.now();
    saveLocalOnly();
    pushToDisk(!!immediate);
    pushToCloud(!!immediate, !!forceReplace);
  }

  async function unlockCloud(passcode) {
    const cfg = getCloudConfig();
    if (!cfg || typeof global.fetch !== "function") {
      return { ok: false, error: "disabled" };
    }

    try {
      const resp = await fetchWithTimeout(
        cfg.endpoint,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: cfg.apikey
          },
          body: JSON.stringify({ action: "unlock", passcode: String(passcode || "") })
        },
        8000
      );

      let json = null;
      try {
        json = await resp.json();
      } catch (e) {}

      if (resp.status === 401) {
        return { ok: false, error: "wrong_passcode" };
      }
      if (resp.status === 429) {
        return {
          ok: false,
          error: "rate_limited",
          retryAfterSec: json && json.retryAfterSec ? json.retryAfterSec : 300
        };
      }
      if (!resp.ok || !json || !json.ok || !json.token) {
        return { ok: false, error: "network" };
      }

      cloudToken = json.token;
      cloudTokenExpiresAt = Number(json.expiresAt || 0);
      cloudApiAvailable = true;
      syncMode = "cloud";
      lastCloudSyncAt = Date.now();

      const remote = json.exists && json.data ? normalizeState(json.data) : null;
      const remoteModified = Number(json.clientLastModified || (remote ? remote.lastModified : 0) || 0);
      cloudBaseLastModified = remoteModified;

      const localHas = hasAnyData(state);
      const remoteHas = hasAnyData(remote);
      let changed = false;

      if (remoteHas && !localHas) {
        state = remote;
        saveLocalOnly();
        pushToDisk(true);
        changed = true;
      } else if (localHas && !remoteHas) {
        state.lastModified = Math.max(state.lastModified || 0, remoteModified + 1, Date.now());
        saveLocalOnly();
        pushToCloud(true, true);
      } else if (remoteHas && localHas) {
        if (remoteModified !== state.lastModified || JSON.stringify(remote) !== JSON.stringify(state)) {
          state = mergeStateData(state, remote);
          saveLocalOnly();
          pushToDisk(true);
          pushToCloud(true, false);
          changed = true;
        }
      }

      notifyListeners();
      return { ok: true, verifiedBy: "cloud", changed };
    } catch (e) {
      return { ok: false, error: "network" };
    }
  }

  async function pullFromCloud() {
    const cfg = getCloudConfig();
    if (!cfg || !cloudToken || !cloudApiAvailable || cloudSaving) return false;
    if (cloudTokenExpiresAt && Date.now() >= cloudTokenExpiresAt) {
      cloudToken = null;
      cloudApiAvailable = false;
      syncMode = diskApiAvailable ? "disk" : "browser";
      notifyListeners();
      return false;
    }

    if (cloudDirty) {
      pushToCloud(true, cloudForceReplacePending);
      return false;
    }

    try {
      const resp = await fetchWithTimeout(
        cfg.endpoint,
        {
          method: "GET",
          headers: {
            apikey: cfg.apikey,
            "x-owner-token": cloudToken
          },
          cache: "no-store"
        },
        8000
      );

      if (resp.status === 401) {
        cloudToken = null;
        cloudApiAvailable = false;
        syncMode = diskApiAvailable ? "disk" : "browser";
        notifyListeners();
        return false;
      }
      if (!resp.ok) return false;

      const json = await resp.json();
      if (!json || !json.ok || !json.exists || !json.data) return false;

      const remoteModified = Number(json.clientLastModified || json.data.lastModified || 0);
      if (remoteModified <= cloudBaseLastModified) return false;

      const remote = normalizeState(json.data);
      if ((state.lastModified || 0) <= cloudBaseLastModified) {
        // 本设备自上次同步后未改动，直接采用云端最新快照（含跨设备重置/取消收藏）
        state = remote;
      } else {
        state = mergeStateData(state, remote);
        pushToCloud(true, false);
      }

      cloudBaseLastModified = Math.max(remoteModified, state.lastModified || 0);
      lastCloudSyncAt = Date.now();
      saveLocalOnly();
      pushToDisk(true);
      notifyListeners();
      return true;
    } catch (e) {
      return false;
    }
  }

  function lockCloud() {
    if (cloudSaveTimer) {
      clearTimeout(cloudSaveTimer);
      cloudSaveTimer = null;
    }
    cloudToken = null;
    cloudTokenExpiresAt = 0;
    cloudApiAvailable = false;
    cloudDirty = false;
    cloudForceReplacePending = false;
    syncMode = diskApiAvailable ? "disk" : "browser";
    notifyListeners();
  }

  /**
   * 尝试从本地服务 server.py 恢复 user-data/progress.json，并与浏览器本地进度智能合并
   */
  async function initRemoteSync() {
    if (
      typeof global.fetch !== "function" ||
      !global.location ||
      (global.location.protocol !== "http:" && global.location.protocol !== "https:")
    ) {
      if (!cloudApiAvailable) syncMode = "browser";
      notifyListeners();
      return false;
    }

    try {
      const resp = await global.fetch("/api/progress", { cache: "no-store" });
      if (!resp.ok) throw new Error("No local progress API");
      const json = await resp.json();
      if (!json || !json.ok) throw new Error("Invalid API response");

      diskApiAvailable = true;
      if (!cloudApiAvailable) syncMode = "disk";

      const remote = json.exists && json.data ? normalizeState(json.data) : null;
      const localHas = hasAnyData(state);
      const remoteHas = hasAnyData(remote);

      let changed = false;

      if (remoteHas && !localHas) {
        // 新浏览器 / 新端口 / 清过缓存：直接从磁盘文件无损恢复
        state = remote;
        saveLocalOnly();
        if (cloudApiAvailable) pushToCloud(true, false);
        changed = true;
      } else if (localHas && !remoteHas) {
        // 首次接入本地文件同步：把现有浏览器进度立刻落盘到 user-data/progress.json
        if (!state.lastModified) state.lastModified = Date.now();
        saveLocalOnly();
        pushToDisk(true);
      } else if (remoteHas && localHas) {
        state = mergeStateData(state, remote);
        saveLocalOnly();
        pushToDisk(true);
        if (cloudApiAvailable) pushToCloud(true, false);
        changed = true;
      }

      notifyListeners();
      return changed;
    } catch (e) {
      diskApiAvailable = false;
      if (!cloudApiAvailable) syncMode = "browser";
      notifyListeners();
      return false;
    }
  }

  if (typeof global.addEventListener === "function") {
    global.addEventListener("online", () => {
      if (cloudToken && cloudApiAvailable) {
        if (cloudDirty) {
          pushToCloud(true, cloudForceReplacePending);
        } else {
          pullFromCloud();
        }
      }
    });
    global.addEventListener("pagehide", () => {
      if (cloudDirty && cloudToken && cloudApiAvailable) {
        pushToCloud(true, cloudForceReplacePending);
      }
    });
  }

  const QuizStorage = {
    getState() {
      return state;
    },

    getSyncMode() {
      return syncMode;
    },

    onChange(fn) {
      if (typeof fn === "function") listeners.push(fn);
    },

    initRemoteSync,
    unlockCloud,
    pullFromCloud,
    lockCloud,

    isCloudConnected() {
      return !!(cloudToken && cloudApiAvailable);
    },

    getSetting(key) {
      return state.settings[key];
    },

    setSetting(key, value) {
      state.settings[key] = value;
      saveState();
    },

    recordAttempt(qid, userAnswer, isCorrect) {
      const prev = state.attempts[qid] || {
        lastAnswer: [],
        isCorrect: false,
        correctCount: 0,
        wrongCount: 0,
        updatedAt: 0
      };
      state.attempts[qid] = {
        lastAnswer: [...userAnswer],
        isCorrect,
        correctCount: prev.correctCount + (isCorrect ? 1 : 0),
        wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
        updatedAt: Date.now()
      };

      const wrongIdx = state.wrongBook.indexOf(qid);
      if (!isCorrect) {
        if (wrongIdx === -1) state.wrongBook.unshift(qid);
      } else if (state.settings.autoRemoveWrong && wrongIdx !== -1) {
        state.wrongBook.splice(wrongIdx, 1);
      }

      saveState();
    },

    removeFromWrongBook(qid) {
      const idx = state.wrongBook.indexOf(qid);
      if (idx !== -1) {
        state.wrongBook.splice(idx, 1);
        saveState();
      }
    },

    isFavorite(qid) {
      return state.favorites.includes(qid);
    },

    toggleFavorite(qid) {
      const idx = state.favorites.indexOf(qid);
      if (idx === -1) {
        state.favorites.unshift(qid);
        saveState();
        return true;
      } else {
        state.favorites.splice(idx, 1);
        saveState();
        return false;
      }
    },

    isInWrongBook(qid) {
      return state.wrongBook.includes(qid);
    },

    getAttempt(qid) {
      return state.attempts[qid] || null;
    },

    getLastSeqIndex(course) {
      return state.lastSeqIndex[course] || 0;
    },

    setLastSeqIndex(course, idx) {
      state.lastSeqIndex[course] = Math.max(0, idx);
      saveState();
    },

    addExamRecord(record) {
      state.examHistory.unshift(record);
      if (state.examHistory.length > 20) {
        state.examHistory = state.examHistory.slice(0, 20);
      }
      saveState(true);
    },

    getEssayProgress(essayId) {
      return state.essayProgress[essayId] || { checked: [], score: 0, draft: "", updatedAt: 0 };
    },

    saveEssayProgress(essayId, patch) {
      const prev = state.essayProgress[essayId] || { checked: [], score: 0, draft: "", updatedAt: 0 };
      state.essayProgress[essayId] = Object.assign({}, prev, patch, { updatedAt: Date.now() });
      saveState();
    },

    resetEssayProgress() {
      state.essayProgress = {};
      saveState(true, true);
    },

    isMlNoteReviewed(chapterNum) {
      return !!(state.mlNotesReviewed && state.mlNotesReviewed[String(chapterNum)]);
    },

    toggleMlNoteReviewed(chapterNum) {
      const key = String(chapterNum);
      if (!state.mlNotesReviewed) state.mlNotesReviewed = {};
      state.mlNotesReviewed[key] = !state.mlNotesReviewed[key];
      saveState();
      return state.mlNotesReviewed[key];
    },

    getMlExamProgress(examId) {
      const raw = (state.mlExamProgress && state.mlExamProgress[examId]) || {};
      return {
        choices: Object.assign({}, raw.choices || {}),
        fills: Object.assign({}, raw.fills || {}),
        fillGrades: Object.assign({}, raw.fillGrades || {}),
        codeDraft: typeof raw.codeDraft === "string" ? raw.codeDraft : "",
        codeChecked: Array.isArray(raw.codeChecked) ? raw.codeChecked.slice() : [],
        calcDrafts: Object.assign({}, raw.calcDrafts || {}),
        calcChecked: Object.assign({}, raw.calcChecked || {}),
        submitted: !!raw.submitted,
        totalScore: typeof raw.totalScore === "number" ? raw.totalScore : 0,
        updatedAt: typeof raw.updatedAt === "number" ? raw.updatedAt : 0
      };
    },

    saveMlExamProgress(examId, nextData, immediate) {
      if (!state.mlExamProgress) state.mlExamProgress = {};
      state.mlExamProgress[examId] = Object.assign({}, nextData, { updatedAt: Date.now() });
      saveState(!!immediate);
    },

    resetMlExamProgress(examId) {
      if (state.mlExamProgress && state.mlExamProgress[examId]) {
        delete state.mlExamProgress[examId];
        saveState(true, true);
      }
    },

    isDlTermMastered(termId) {
      return !!(state.dlGlossaryMastered && state.dlGlossaryMastered[termId]);
    },

    toggleDlTermMastered(termId) {
      if (!state.dlGlossaryMastered) state.dlGlossaryMastered = {};
      state.dlGlossaryMastered[termId] = !state.dlGlossaryMastered[termId];
      saveState();
      return state.dlGlossaryMastered[termId];
    },

    setDlTermMastered(termId, value) {
      if (!state.dlGlossaryMastered) state.dlGlossaryMastered = {};
      state.dlGlossaryMastered[termId] = !!value;
      saveState();
    },

    isEmMastered(itemId) {
      return !!(state.emMastered && state.emMastered[itemId]);
    },

    toggleEmMastered(itemId) {
      if (!state.emMastered) state.emMastered = {};
      state.emMastered[itemId] = !state.emMastered[itemId];
      saveState();
      return state.emMastered[itemId];
    },

    getEmExamProgress(paperId) {
      const raw = (state.emExamProgress && state.emExamProgress[paperId]) || {};
      return {
        choices: Object.assign({}, raw.choices || {}),
        fills: Object.assign({}, raw.fills || {}),
        fillGrades: Object.assign({}, raw.fillGrades || {}),
        calcDrafts: Object.assign({}, raw.calcDrafts || {}),
        calcScores: Object.assign({}, raw.calcScores || {}),
        submitted: !!raw.submitted,
        totalScore: typeof raw.totalScore === "number" ? raw.totalScore : 0,
        updatedAt: typeof raw.updatedAt === "number" ? raw.updatedAt : 0
      };
    },

    saveEmExamProgress(paperId, nextData, immediate) {
      if (!state.emExamProgress) state.emExamProgress = {};
      state.emExamProgress[paperId] = Object.assign({}, nextData, { updatedAt: Date.now() });
      saveState(!!immediate);
    },

    resetEmExamProgress(paperId) {
      if (state.emExamProgress && state.emExamProgress[paperId]) {
        delete state.emExamProgress[paperId];
        saveState(true, true);
      }
    },

    clearWrongBook(qids) {
      if (!qids) {
        state.wrongBook = [];
      } else {
        const dropSet = new Set(qids);
        state.wrongBook = state.wrongBook.filter((id) => !dropSet.has(id));
      }
      saveState(true, true);
    },

    resetProgress(course, allQuestions) {
      if (!course || course === "all") {
        state.attempts = {};
        state.wrongBook = [];
        state.examHistory = [];
        state.lastSeqIndex = { all: 0, ml: 0, dl: 0, em: 0 };
      } else {
        const dropIds = new Set(allQuestions.filter((q) => q.course === course).map((q) => q.id));
        Object.keys(state.attempts).forEach((id) => {
          if (dropIds.has(id)) delete state.attempts[id];
        });
        state.wrongBook = state.wrongBook.filter((id) => !dropIds.has(id));
        state.examHistory = state.examHistory.filter((h) => h.course !== course);
        state.lastSeqIndex[course] = 0;
      }
      saveState(true, true);
    },

    exportBackupJson() {
      return JSON.stringify(state, null, 2);
    },

    importBackupJson(rawText) {
      const parsed = JSON.parse(rawText);
      const next = normalizeState(parsed);
      state = next;
      saveState(true, true);
      notifyListeners();
      return state;
    }
  };

  global.QuizStorage = QuizStorage;
})(window);
