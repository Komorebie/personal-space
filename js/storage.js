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
  let syncMode = "browser"; // "disk" | "browser"
  let diskApiAvailable = false;
  let saveTimer = null;
  const listeners = [];

  function notifyListeners() {
    listeners.forEach((fn) => {
      try {
        fn({ syncMode, state });
      } catch (e) {}
    });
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

  function saveState(immediate) {
    state.lastModified = Date.now();
    saveLocalOnly();
    pushToDisk(!!immediate);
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
      syncMode = "browser";
      notifyListeners();
      return false;
    }

    try {
      const resp = await global.fetch("/api/progress", { cache: "no-store" });
      if (!resp.ok) throw new Error("No local progress API");
      const json = await resp.json();
      if (!json || !json.ok) throw new Error("Invalid API response");

      diskApiAvailable = true;
      syncMode = "disk";

      const remote = json.exists && json.data ? normalizeState(json.data) : null;
      const localHas = hasAnyData(state);
      const remoteHas = hasAnyData(remote);

      let changed = false;

      if (remoteHas && !localHas) {
        // 新浏览器 / 新端口 / 清过缓存：直接从磁盘文件无损恢复
        state = remote;
        saveLocalOnly();
        changed = true;
      } else if (localHas && !remoteHas) {
        // 首次接入本地文件同步：把现有浏览器进度立刻落盘到 user-data/progress.json
        if (!state.lastModified) state.lastModified = Date.now();
        saveLocalOnly();
        pushToDisk(true);
      } else if (remoteHas && localHas) {
        // 两端都有记录：以更新时间戳较新的一方为主，并保留另一端较新的单题记录
        const primary = remote.lastModified >= state.lastModified ? remote : state;
        const secondary = primary === remote ? state : remote;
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

        state = merged;
        saveLocalOnly();
        pushToDisk(true);
        changed = true;
      }

      notifyListeners();
      return changed;
    } catch (e) {
      diskApiAvailable = false;
      syncMode = "browser";
      notifyListeners();
      return false;
    }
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
      saveState(true);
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
        saveState(true);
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
        saveState(true);
      }
    },

    clearWrongBook(qids) {
      if (!qids) {
        state.wrongBook = [];
      } else {
        const dropSet = new Set(qids);
        state.wrongBook = state.wrongBook.filter((id) => !dropSet.has(id));
      }
      saveState(true);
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
      saveState(true);
    },

    exportBackupJson() {
      return JSON.stringify(state, null, 2);
    },

    importBackupJson(rawText) {
      const parsed = JSON.parse(rawText);
      const next = normalizeState(parsed);
      state = next;
      saveState(true);
      notifyListeners();
      return state;
    }
  };

  global.QuizStorage = QuizStorage;
})(window);
