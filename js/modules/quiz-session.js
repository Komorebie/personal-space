(function (global) {
  const Bank = global.QuizBank;
  const Storage = global.QuizStorage;
  const UI = global.UI;

  let activeSession = null;
  let timerId = null;
  let autoNextTimeout = null;
  let keydownHandler = null;

  function renderQuestionDiagram(diagramType) {
    if (diagramType !== "activation-curves") return "";
    return `
      <div class="q-diagram-grid" aria-label="四种激活函数曲线示意图">
        <div class="q-diagram-item">
          <div class="q-diagram-formula">σ(x) = 1 / (1 + e⁻ˣ)</div>
          <svg viewBox="0 0 140 88" class="q-curve-svg" aria-hidden="true">
            <line x1="12" y1="74" x2="132" y2="74" stroke="#94a3b8" stroke-width="1"/>
            <line x1="72" y1="10" x2="72" y2="82" stroke="#94a3b8" stroke-width="1"/>
            <line x1="12" y1="18" x2="132" y2="18" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="1"/>
            <text x="76" y="21" font-size="9" fill="#64748b">1.0</text>
            <text x="76" y="48" font-size="9" fill="#64748b">0.5</text>
            <path d="M 16 73 C 42 73, 56 66, 72 46 C 88 26, 102 19, 128 19" fill="none" stroke="#2451c6" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="72" cy="46" r="3" fill="#2451c6"/>
          </svg>
          <div class="q-diagram-caption">图 1</div>
        </div>
        <div class="q-diagram-item">
          <div class="q-diagram-formula">tanh(x) = 2σ(2x) - 1</div>
          <svg viewBox="0 0 140 88" class="q-curve-svg" aria-hidden="true">
            <line x1="12" y1="46" x2="132" y2="46" stroke="#94a3b8" stroke-width="1"/>
            <line x1="72" y1="10" x2="72" y2="82" stroke="#94a3b8" stroke-width="1"/>
            <line x1="12" y1="18" x2="132" y2="18" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="1"/>
            <line x1="12" y1="74" x2="132" y2="74" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="1"/>
            <text x="76" y="21" font-size="9" fill="#64748b">+1</text>
            <text x="76" y="79" font-size="9" fill="#64748b">-1</text>
            <path d="M 16 73 C 44 73, 58 68, 72 46 C 86 24, 100 19, 128 19" fill="none" stroke="#0d7c66" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="72" cy="46" r="3" fill="#0d7c66"/>
          </svg>
          <div class="q-diagram-caption">图 2</div>
        </div>
        <div class="q-diagram-item">
          <div class="q-diagram-formula">f(x) = max(0, x)</div>
          <svg viewBox="0 0 140 88" class="q-curve-svg" aria-hidden="true">
            <line x1="12" y1="70" x2="132" y2="70" stroke="#94a3b8" stroke-width="1"/>
            <line x1="68" y1="10" x2="68" y2="82" stroke="#94a3b8" stroke-width="1"/>
            <polyline points="16,70 68,70 124,16" fill="none" stroke="#6d28d9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="68" cy="70" r="3" fill="#6d28d9"/>
          </svg>
          <div class="q-diagram-caption">图 3</div>
        </div>
        <div class="q-diagram-item">
          <div class="q-diagram-formula">max(w₁ᵀx+b₁, w₂ᵀx+b₂)</div>
          <svg viewBox="0 0 140 88" class="q-curve-svg" aria-hidden="true">
            <line x1="12" y1="74" x2="132" y2="74" stroke="#94a3b8" stroke-width="1"/>
            <line x1="22" y1="10" x2="22" y2="82" stroke="#94a3b8" stroke-width="1"/>
            <polyline points="24,18 46,56 96,68 126,42" fill="none" stroke="#c97a00" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="q-diagram-caption">图 4</div>
        </div>
      </div>
    `;
  }

  function arraysEqual(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    const sa = a.slice().sort();
    const sb = b.slice().sort();
    return sa.every((v, i) => v === sb[i]);
  }

  function cleanup() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    if (autoNextTimeout) {
      clearTimeout(autoNextTimeout);
      autoNextTimeout = null;
    }
    if (keydownHandler) {
      document.removeEventListener("keydown", keydownHandler);
      keydownHandler = null;
    }
  }

  function startSession(container, config, app) {
    cleanup();

    const rawQuestions = (config.questions || []).slice();
    if (rawQuestions.length === 0) {
      UI.showToast("当前筛选条件下没有可练习的题目");
      app.exitQuizSession();
      return;
    }

    const questions = rawQuestions.map((q) => Bank.shuffleChoiceQuestion(q));

    const restoredRecords = {};
    if (config.restoreHistory && config.mode !== "exam") {
      questions.forEach((q) => {
        const att = Storage.getAttempt(q.id);
        if (att && Array.isArray(att.lastAnswer) && att.lastAnswer.length > 0) {
          const mappedSel = att.lastAnswer
            .map((k) => (q._origToDisp && q._origToDisp[k]) || k)
            .sort();
          restoredRecords[q.id] = {
            selected: mappedSel,
            submitted: true,
            isCorrect: !!att.isCorrect
          };
        }
      });
    }

    let defaultStartIdx = 0;
    if (typeof config.startIndex === "number") {
      defaultStartIdx = config.startIndex;
    } else if (config.restoreHistory) {
      const firstUnanswered = questions.findIndex((q) => !restoredRecords[q.id]);
      defaultStartIdx = firstUnanswered !== -1 ? firstUnanswered : 0;
    }
    const startIdx = Math.min(Math.max(0, defaultStartIdx), questions.length - 1);

    activeSession = {
      config,
      title: config.title || "专项练习",
      course: config.course || "all",
      mode: config.mode || "practice", // "practice" | "exam"
      questions,
      index: startIdx,
      reciteMode: false,
      examSubmitted: false,
      showReport: false,
      sheetOpen: false,
      settingsOpen: false,
      elapsedSec: 0,
      // Per-question state in THIS session:
      // records[qid] = { selected: string[], submitted: boolean, isCorrect: boolean }
      records: restoredRecords,
      // draft[qid] = string[] (selected options before Enter confirm, or exam mode before submit)
      draft: {},
      onlyWrongNav: false
    };

    if (config.isSequential) {
      Storage.setLastSeqIndex(config.course || "all", startIdx);
    }

    // Start elapsed timer
    timerId = setInterval(() => {
      if (!activeSession || activeSession.examSubmitted || activeSession.showReport) return;
      activeSession.elapsedSec += 1;
      const timerEl = container.querySelector("#session-timer-text");
      if (timerEl) {
        timerEl.textContent = UI.formatDuration(activeSession.elapsedSec);
      }
    }, 1000);

    // Keyboard shortcuts
    keydownHandler = (e) => {
      if (!activeSession || activeSession.showReport) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const q = activeSession.questions[activeSession.index];
      if (!q) return;

      const keyUpper = e.key.toUpperCase();
      const numMap = { "1": "A", "2": "B", "3": "C", "4": "D" };
      const mappedOpt = numMap[e.key] || (["A", "B", "C", "D"].includes(keyUpper) ? keyUpper : null);

      if (mappedOpt && !activeSession.reciteMode) {
        const hasOpt = q.options.some((o) => o.key === mappedOpt);
        if (hasOpt) {
          e.preventDefault();
          handleOptionClick(container, app, q, mappedOpt);
        }
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        if (document.activeElement && document.activeElement.tagName === "BUTTON") {
          document.activeElement.blur();
        }
        if (activeSession.mode === "practice" && !activeSession.reciteMode) {
          const rec = activeSession.records[q.id];
          if (!rec) {
            confirmAnswer(container, app, q);
          } else if (activeSession.index < activeSession.questions.length - 1) {
            goToQuestion(container, app, activeSession.index + 1);
          } else {
            UI.showToast("已是最后一题");
          }
        } else if (activeSession.index < activeSession.questions.length - 1) {
          goToQuestion(container, app, activeSession.index + 1);
        } else {
          UI.showToast("已是最后一题");
        }
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToQuestion(container, app, activeSession.index - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToQuestion(container, app, activeSession.index + 1);
      } else if (keyUpper === "S") {
        e.preventDefault();
        const isFav = Storage.toggleFavorite(q.id);
        UI.showToast(isFav ? "已加入收藏夹" : "已取消收藏");
        renderSession(container, app);
      }
    };
    document.addEventListener("keydown", keydownHandler);

    renderSession(container, app);
  }

  function goToQuestion(container, app, targetIndex) {
    if (!activeSession) return;
    if (autoNextTimeout) {
      clearTimeout(autoNextTimeout);
      autoNextTimeout = null;
    }
    if (targetIndex < 0 || targetIndex >= activeSession.questions.length) return;
    activeSession.index = targetIndex;
    activeSession.sheetOpen = false;
    activeSession.settingsOpen = false;
    if (activeSession.config.isSequential) {
      Storage.setLastSeqIndex(activeSession.course, targetIndex);
    }
    renderSession(container, app);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleOptionClick(container, app, q, optKey) {
    if (!activeSession) return;
    if (activeSession.reciteMode) return;
    if (activeSession.examSubmitted) return;
    if (activeSession.mode === "practice" && activeSession.records[q.id]) return;

    // Select/toggle into draft only; user confirms with Enter (or button) in practice mode
    if (q.type === "multiple") {
      const cur = (activeSession.draft[q.id] || []).slice();
      const idx = cur.indexOf(optKey);
      if (idx === -1) cur.push(optKey);
      else cur.splice(idx, 1);
      activeSession.draft[q.id] = cur.sort();
    } else {
      activeSession.draft[q.id] = [optKey];
    }
    renderSession(container, app);
  }

  function confirmAnswer(container, app, q) {
    if (!activeSession || activeSession.records[q.id]) return;
    const selected = (activeSession.draft[q.id] || []).slice().sort();
    if (selected.length === 0) {
      UI.showToast("请先按 1-4 选择选项，再按 Enter 确认");
      return;
    }
    const isCorrect = arraysEqual(selected, q.answer);
    activeSession.records[q.id] = { selected, submitted: true, isCorrect };
    const origSelected = selected.map((k) => (q._dispToOrig && q._dispToOrig[k]) || k).sort();
    Storage.recordAttempt(q.id, origSelected, isCorrect);
    renderSession(container, app);
    maybeScheduleAutoNext(container, app, isCorrect);
  }

  function maybeScheduleAutoNext(container, app, isCorrect) {
    if (!isCorrect) return;
    if (!Storage.getSetting("autoNextOnCorrect")) return;
    if (activeSession.index >= activeSession.questions.length - 1) return;

    if (autoNextTimeout) clearTimeout(autoNextTimeout);
    autoNextTimeout = setTimeout(() => {
      if (activeSession && !activeSession.showReport) {
        goToQuestion(container, app, activeSession.index + 1);
      }
    }, 650);
  }

  function submitExam(container, app) {
    if (!activeSession || activeSession.examSubmitted) return;

    const total = activeSession.questions.length;
    let answeredCount = 0;
    activeSession.questions.forEach((q) => {
      if ((activeSession.draft[q.id] || []).length > 0) answeredCount++;
    });

    if (answeredCount < total) {
      const ok = global.confirm(
        `还有 ${total - answeredCount} 道题未作答，确定现在交卷评分吗？`
      );
      if (!ok) return;
    }

    let correctCount = 0;
    activeSession.questions.forEach((q) => {
      const sel = (activeSession.draft[q.id] || []).slice().sort();
      const isCorrect = sel.length > 0 && arraysEqual(sel, q.answer);
      if (isCorrect) correctCount++;
      activeSession.records[q.id] = {
        selected: sel,
        submitted: true,
        isCorrect
      };
      if (sel.length > 0) {
        const origSel = sel.map((k) => (q._dispToOrig && q._dispToOrig[k]) || k).sort();
        Storage.recordAttempt(q.id, origSel, isCorrect);
      } else {
        Storage.recordAttempt(q.id, [], false);
      }
    });

    activeSession.examSubmitted = true;
    activeSession.showReport = true;
    const score = Math.round((correctCount / total) * 100);

    Storage.addExamRecord({
      id: "exam-" + Date.now(),
      title: activeSession.title,
      course: activeSession.course,
      mode: activeSession.mode,
      total,
      correct: correctCount,
      score,
      durationSec: activeSession.elapsedSec,
      timestamp: Date.now()
    });

    renderSession(container, app);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openPracticeSummary(container, app) {
    if (!activeSession) return;
    const total = activeSession.questions.length;
    const stats = getSessionStats();
    if (stats.answered > 0 && activeSession.config.isCustomTest && !activeSession.savedPracticeRecord) {
      const score = Math.round((stats.correct / total) * 100);
      Storage.addExamRecord({
        id: "prac-" + Date.now(),
        title: activeSession.title,
        course: activeSession.course,
        mode: "practice",
        total,
        correct: stats.correct,
        score,
        durationSec: activeSession.elapsedSec,
        timestamp: Date.now()
      });
      activeSession.savedPracticeRecord = true;
    }
    activeSession.showReport = true;
    renderSession(container, app);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getSessionStats() {
    let correct = 0;
    let wrong = 0;
    let answered = 0;
    activeSession.questions.forEach((q) => {
      if (activeSession.mode === "exam" && !activeSession.examSubmitted) {
        if ((activeSession.draft[q.id] || []).length > 0) answered++;
      } else {
        const rec = activeSession.records[q.id];
        if (rec) {
          answered++;
          if (rec.isCorrect) correct++;
          else wrong++;
        }
      }
    });
    const total = activeSession.questions.length;
    return { total, answered, pending: total - answered, correct, wrong };
  }

  function renderSession(container, app) {
    if (!activeSession) return;
    if (activeSession.showReport) {
      renderReportView(container, app);
      return;
    }

    const s = activeSession;
    const q = s.questions[s.index];
    const stats = getSessionStats();
    const rec = s.records[q.id] || null;
    const draftSel = s.draft[q.id] || [];
    const isExamActive = s.mode === "exam" && !s.examSubmitted;
    const showExplanation = !isExamActive && (!!rec || s.reciteMode);
    const isFav = Storage.isFavorite(q.id);
    const prevAttempt = Storage.getAttempt(q.id);
    const courseBadgeCls = q.course === "dl" ? "badge-dl" : "badge-ml";
    const typeBadgeCls =
      q.type === "single"
        ? "badge-single"
        : q.type === "multiple"
        ? "badge-multiple"
        : "badge-judge";

    const optionsHtml = q.options
      .map((opt) => {
        const isCorrectOpt = q.answer.includes(opt.key);
        let stateCls = "";
        let tagHtml = "";

        if (isExamActive) {
          if (draftSel.includes(opt.key)) stateCls = "selected";
        } else if (rec) {
          const picked = rec.selected.includes(opt.key);
          if (picked && isCorrectOpt) {
            stateCls = "correct";
            tagHtml = `<span class="option-tag">正确</span>`;
          } else if (picked && !isCorrectOpt) {
            stateCls = "wrong";
            tagHtml = `<span class="option-tag">错选</span>`;
          } else if (!picked && isCorrectOpt) {
            stateCls = q.type === "multiple" ? "missed" : "correct";
            tagHtml = `<span class="option-tag">${q.type === "multiple" ? "漏选" : "正确答案"}</span>`;
          }
        } else if (s.reciteMode) {
          if (isCorrectOpt) {
            stateCls = "correct";
            tagHtml = `<span class="option-tag">正确答案</span>`;
          }
        } else if (draftSel.includes(opt.key)) {
          stateCls = "selected";
        }

        const disabledAttr = !isExamActive && (!!rec || s.reciteMode) ? "disabled" : "";
        return `
          <button
            class="option-item ${q.type === "multiple" ? "is-multi" : ""} ${stateCls}"
            data-opt-key="${opt.key}"
            ${disabledAttr}
          >
            <span class="option-key">${opt.key}</span>
            <span class="option-text">${q.course === "em" ? UI.formatMathText(opt.text) : UI.formatRichText(opt.text)}</span>
            ${tagHtml}
          </button>
        `;
      })
      .join("");

    // Explanation block (Jiakao Baodian style)
    let explanationHtml = "";
    if (showExplanation) {
      let bannerCls = "is-recite";
      let bannerTitle = `背题模式 · 标准答案：${q.answer.join("")}`;
      let answerDetail = "";

      if (rec) {
        const userAnsText = rec.selected.length ? rec.selected.join("") : "未作答";
        const stdAnsText =
          q.type === "judge"
            ? `${q.answer[0]}（${q.answer[0] === "A" ? "对" : "错"}）`
            : q.answer.join("");
        const userDisplay =
          q.type === "judge" && rec.selected.length
            ? `${rec.selected[0]}（${rec.selected[0] === "A" ? "对" : "错"}）`
            : userAnsText;

        if (rec.isCorrect) {
          bannerCls = "is-correct";
          bannerTitle = `${UI.icon("check")} 回答正确`;
          answerDetail = `<span>正确答案：<strong>${stdAnsText}</strong></span>`;
        } else {
          bannerCls = "is-wrong";
          bannerTitle = `${UI.icon("x")} 回答错误`;
          answerDetail = `<span>你的答案：<strong>${userDisplay}</strong></span><span>正确答案：<strong>${stdAnsText}</strong></span>`;
        }
      } else if (q.type === "judge") {
        bannerTitle = `背题模式 · 标准答案：${q.answer[0]}（${q.answer[0] === "A" ? "对" : "错"}）`;
      }

      const cleanedTip = q.mistakeTip
        ? q.mistakeTip.replace(/^(?:考前秒杀口诀|考前口诀|秒杀口诀|牢记口诀|口诀)[：:]\s*/, "")
        : "";

      explanationHtml = `
        <div class="explanation-box">
          <div class="explanation-banner ${bannerCls}">
            <span class="explanation-banner-title">${bannerTitle}</span>
            <div class="explanation-answers">${answerDetail}</div>
          </div>
          <div class="explanation-body">
            <div class="explanation-heading">题目解析</div>
            <p class="explanation-text">${q.course === "em" ? UI.formatMathText(q.explanation) : UI.formatRichText(q.explanation)}</p>
            ${
              cleanedTip
                ? `<div class="mistake-tip-box"><strong>考前秒杀口诀：</strong>${q.course === "em" ? UI.formatMathText(cleanedTip) : UI.formatRichText(cleanedTip)}</div>`
                : ""
            }
            <div class="explanation-footer">
              <span>所属知识点：<strong>${UI.escapeHtml(q.knowledgeGroup)}</strong> · 考点：${UI.escapeHtml(q.topic)}</span>
              <div style="display:flex;align-items:center;gap:6px;">
                ${
                  rec && !s.examSubmitted
                    ? `<button class="btn btn-ghost btn-sm" id="btn-redo-single" style="padding:2px 8px;">重做本题</button>`
                    : ""
                }
                ${
                  Storage.isInWrongBook(q.id)
                    ? `<button class="btn btn-ghost btn-sm" id="btn-remove-wrong" style="color:var(--primary);padding:2px 8px;">移出错题本</button>`
                    : ""
                }
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Answer Sheet cells
    const sheetCellsHtml = s.questions
      .map((item, idx) => {
        const isCurrent = idx === s.index;
        let cls = "";
        if (isExamActive) {
          if ((s.draft[item.id] || []).length > 0) cls = "answered-hidden";
        } else {
          const r = s.records[item.id];
          if (r) cls = r.isCorrect ? "correct" : "wrong";
        }
        const favDot = Storage.isFavorite(item.id) ? `<span class="fav-dot"></span>` : "";
        return `<button class="sheet-cell tabular-nums ${cls} ${isCurrent ? "current" : ""}" data-jump-idx="${idx}">${idx + 1}${favDot}</button>`;
      })
      .join("");

    const isLast = s.index === s.questions.length - 1;
    const autoNextChecked = Storage.getSetting("autoNextOnCorrect") ? "checked" : "";
    const autoRemoveChecked = Storage.getSetting("autoRemoveWrong") ? "checked" : "";

    container.innerHTML = `
      <!-- Top Session Bar -->
      <div class="session-topbar">
        <div class="session-topbar-left">
          <button class="btn btn-secondary btn-sm" id="btn-exit-session">
            ${UI.icon("arrowLeft")}
            <span>返回题库</span>
          </button>
          <span class="session-title-text">${UI.escapeHtml(s.title)}</span>
        </div>

        <div class="session-topbar-right">
          ${
            !isExamActive
              ? `
                <div class="mode-pill-toggle" role="tablist" aria-label="切换答题与背题模式">
                  <button class="${!s.reciteMode ? "active" : ""}" data-recite="false">答题模式</button>
                  <button class="${s.reciteMode ? "active" : ""}" data-recite="true">背题模式</button>
                </div>
              `
              : ""
          }

          <div class="timer-chip tabular-nums" title="本次练习计时">
            ${UI.icon("clock")}
            <span id="session-timer-text">${UI.formatDuration(s.elapsedSec)}</span>
          </div>

          <button class="btn btn-secondary btn-sm mobile-sheet-trigger" id="btn-open-sheet">
            ${UI.icon("list")}
            <span>答题卡 ${stats.answered}/${stats.total}</span>
          </button>

          ${
            isExamActive
              ? `<button class="btn btn-primary btn-sm" id="btn-submit-exam">交卷评分 (${stats.answered}/${stats.total})</button>`
              : s.examSubmitted
              ? `<button class="btn btn-soft btn-sm" id="btn-back-report">查看成绩报告</button>`
              : stats.answered > 0
              ? `<button class="btn btn-soft btn-sm" id="btn-open-summary">本次小结</button>`
              : ""
          }

          ${
            !isExamActive
              ? `
                <div class="settings-wrap">
                  <button class="btn btn-secondary btn-sm" id="btn-toggle-settings" title="刷题设置">
                    ${UI.icon("settings")}
                  </button>
                  ${
                    s.settingsOpen
                      ? `
                        <div class="settings-popover">
                          <label class="setting-toggle-row">
                            <span>
                              答对自动下一题
                              <small>答错仍停留查看解析</small>
                            </span>
                            <input type="checkbox" class="switch-input" id="setting-auto-next" ${autoNextChecked} />
                          </label>
                          <label class="setting-toggle-row">
                            <span>
                              答对自动移出错题本
                              <small>巩固掌握后自动消错</small>
                            </span>
                            <input type="checkbox" class="switch-input" id="setting-auto-remove" ${autoRemoveChecked} />
                          </label>
                        </div>
                      `
                      : ""
                  }
                </div>
              `
              : ""
          }
        </div>
      </div>

      <!-- Main Workspace: Question Card + Answer Sheet -->
      <div class="session-layout">
        <div>
          <article class="question-card">
            <div class="q-meta-row">
              <div class="q-meta-left">
                <span class="q-counter tabular-nums">${String(s.index + 1).padStart(2, "0")} <span>/ ${s.questions.length}</span></span>
                <span class="badge ${typeBadgeCls}">${Bank.TYPE_LABELS[q.type]}</span>
              </div>

              <button class="fav-btn ${isFav ? "active" : ""}" id="btn-toggle-fav" title="快捷键 S 收藏题目">
                ${UI.icon(isFav ? "starFill" : "star")}
                <span>${isFav ? "已收藏" : "收藏"}</span>
              </button>
            </div>

            <h2 class="q-stem">${q.course === "em" ? UI.formatMathText(q.stem) : UI.formatRichText(q.stem)}</h2>
            ${renderQuestionDiagram(q.diagramType)}

            ${
              q.type === "multiple" && !rec && !s.reciteMode
                ? `<div class="q-multi-hint">${
                    isExamActive
                      ? "多选题：可勾选多个选项，交卷前可随时修改"
                      : "多选题：勾选所有正确选项后点击「确认答案」查看解析"
                  }</div>`
                : ""
            }

            <div class="options-list">
              ${optionsHtml}
            </div>

            ${
              !isExamActive && !rec && !s.reciteMode
                ? `
                  <div class="multi-submit-row">
                    <button class="btn btn-primary" id="btn-confirm-answer" ${draftSel.length === 0 ? "disabled" : ""}>
                      ${UI.icon("check")}
                      <span>确认答案${draftSel.length ? `：${draftSel.join("")}` : ""} (Enter)</span>
                    </button>
                  </div>
                `
                : ""
            }

            ${explanationHtml}

            <div class="q-nav-footer">
              <button class="btn btn-secondary" id="btn-prev-q" ${s.index === 0 ? "disabled" : ""}>
                ${UI.icon("arrowLeft")}
                <span>上一题</span>
              </button>

              <div class="q-nav-center tabular-nums">
                ${
                  isExamActive
                    ? `<span>已作答 ${stats.answered} / ${stats.total} 题</span>`
                    : `<span>本轮已答 ${stats.answered}/${stats.total} · <strong style="color:var(--success)">对 ${stats.correct}</strong> · <strong style="color:var(--danger)">错 ${stats.wrong}</strong></span>`
                }
              </div>

              ${
                isLast
                  ? isExamActive
                    ? `<button class="btn btn-primary" id="btn-footer-submit"><span>交卷评分</span>${UI.icon("award")}</button>`
                    : `<button class="btn btn-primary" id="btn-footer-summary"><span>查看本次总结</span>${UI.icon("award")}</button>`
                  : `<button class="btn btn-primary" id="btn-next-q"><span>下一题</span>${UI.icon("arrowRight")}</button>`
              }
            </div>
          </article>
        </div>

        <!-- Answer Sheet Side Panel / Mobile Drawer -->
        <div class="sheet-backdrop ${s.sheetOpen ? "open" : ""}" id="sheet-backdrop"></div>
        <aside class="sheet-panel ${s.sheetOpen ? "open" : ""}" aria-label="答题卡">
          <div class="sheet-head">
            <span class="sheet-title">答题卡</span>
            <span class="badge badge-neutral tabular-nums">${s.index + 1} / ${s.questions.length}</span>
          </div>

          <div class="sheet-stats tabular-nums">
            ${
              isExamActive
                ? `
                  <div class="sheet-stat-box">
                    <span class="sheet-stat-num" style="color:var(--primary)">${stats.answered}</span>
                    <span class="sheet-stat-lbl">已作答</span>
                  </div>
                  <div class="sheet-stat-box">
                    <span class="sheet-stat-num pending">${stats.pending}</span>
                    <span class="sheet-stat-lbl">未作答</span>
                  </div>
                  <div class="sheet-stat-box">
                    <span class="sheet-stat-num">${stats.total}</span>
                    <span class="sheet-stat-lbl">总题量</span>
                  </div>
                `
                : `
                  <div class="sheet-stat-box">
                    <span class="sheet-stat-num correct">${stats.correct}</span>
                    <span class="sheet-stat-lbl">答对</span>
                  </div>
                  <div class="sheet-stat-box">
                    <span class="sheet-stat-num wrong">${stats.wrong}</span>
                    <span class="sheet-stat-lbl">答错</span>
                  </div>
                  <div class="sheet-stat-box">
                    <span class="sheet-stat-num pending">${stats.pending}</span>
                    <span class="sheet-stat-lbl">未做</span>
                  </div>
                `
            }
          </div>

          <div class="sheet-grid">
            ${sheetCellsHtml}
          </div>

          <div class="sheet-actions">
            ${
              isExamActive
                ? `<button class="btn btn-primary btn-sm" id="btn-sheet-submit">交卷评分</button>`
                : `<button class="btn btn-secondary btn-sm" id="btn-redo-session">重做本组</button>`
            }
            <button class="btn btn-ghost btn-sm mobile-sheet-trigger" id="btn-close-sheet">收起</button>
          </div>
        </aside>
      </div>
    `;

    bindSessionEvents(container, app, q);
  }

  function bindSessionEvents(container, app, q) {
    const s = activeSession;

    container.querySelector("#btn-exit-session").addEventListener("click", () => {
      if (s.mode === "exam" && !s.examSubmitted) {
        const answeredCount = Object.values(s.draft).filter((v) => v && v.length > 0).length;
        if (answeredCount > 0 && !global.confirm("模拟考试尚未交卷，确定放弃本次作答并返回题库大厅吗？")) {
          return;
        }
      }
      cleanup();
      activeSession = null;
      app.exitQuizSession();
    });

    // Recite mode toggle
    container.querySelectorAll("[data-recite]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s.reciteMode = btn.getAttribute("data-recite") === "true";
        renderSession(container, app);
      });
    });

    // Settings popover
    const settingsBtn = container.querySelector("#btn-toggle-settings");
    if (settingsBtn) {
      settingsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        s.settingsOpen = !s.settingsOpen;
        renderSession(container, app);
      });
    }

    const settingsPopover = container.querySelector(".settings-popover");
    if (settingsPopover) {
      settingsPopover.addEventListener("click", (e) => e.stopPropagation());
      const closeOnOutside = () => {
        if (activeSession && activeSession.settingsOpen) {
          activeSession.settingsOpen = false;
          renderSession(container, app);
        }
      };
      document.addEventListener("click", closeOnOutside, { once: true });
    }

    const autoNextEl = container.querySelector("#setting-auto-next");
    if (autoNextEl) {
      autoNextEl.addEventListener("change", () => {
        Storage.setSetting("autoNextOnCorrect", autoNextEl.checked);
        UI.showToast(autoNextEl.checked ? "已开启：答对自动下一题" : "已关闭自动切题");
      });
    }

    const autoRemoveEl = container.querySelector("#setting-auto-remove");
    if (autoRemoveEl) {
      autoRemoveEl.addEventListener("change", () => {
        Storage.setSetting("autoRemoveWrong", autoRemoveEl.checked);
        UI.showToast(autoRemoveEl.checked ? "已开启：答对自动移出错题本" : "已关闭自动移出错题本");
      });
    }

    // Favorite toggle
    container.querySelector("#btn-toggle-fav").addEventListener("click", () => {
      const isFav = Storage.toggleFavorite(q.id);
      UI.showToast(isFav ? "已加入收藏夹" : "已取消收藏");
      renderSession(container, app);
    });

    // Redo single question (re-shuffle option order fresh)
    const redoSingleBtn = container.querySelector("#btn-redo-single");
    if (redoSingleBtn) {
      redoSingleBtn.addEventListener("click", () => {
        delete s.records[q.id];
        delete s.draft[q.id];
        s.questions[s.index] = Bank.shuffleChoiceQuestion(q);
        renderSession(container, app);
      });
    }

    // Remove from wrong book
    const rmWrongBtn = container.querySelector("#btn-remove-wrong");
    if (rmWrongBtn) {
      rmWrongBtn.addEventListener("click", () => {
        Storage.removeFromWrongBook(q.id);
        UI.showToast("已从错题本移除");
        renderSession(container, app);
      });
    }

    // Option clicks
    container.querySelectorAll("[data-opt-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.blur();
        handleOptionClick(container, app, q, btn.getAttribute("data-opt-key"));
      });
    });

    // Confirm answer button (single / multiple / judge)
    const confirmAnswerBtn = container.querySelector("#btn-confirm-answer");
    if (confirmAnswerBtn) {
      confirmAnswerBtn.addEventListener("click", () => {
        confirmAnswerBtn.blur();
        confirmAnswer(container, app, q);
      });
    }

    // Prev / Next / Submit / Summary
    const prevBtn = container.querySelector("#btn-prev-q");
    if (prevBtn) prevBtn.addEventListener("click", () => goToQuestion(container, app, s.index - 1));

    const nextBtn = container.querySelector("#btn-next-q");
    if (nextBtn) nextBtn.addEventListener("click", () => goToQuestion(container, app, s.index + 1));

    const submitBtns = container.querySelectorAll("#btn-submit-exam, #btn-footer-submit, #btn-sheet-submit");
    submitBtns.forEach((b) => b.addEventListener("click", () => submitExam(container, app)));

    const summaryBtns = container.querySelectorAll("#btn-open-summary, #btn-footer-summary");
    summaryBtns.forEach((b) => b.addEventListener("click", () => openPracticeSummary(container, app)));

    const backReportBtn = container.querySelector("#btn-back-report");
    if (backReportBtn) {
      backReportBtn.addEventListener("click", () => {
        s.showReport = true;
        renderSession(container, app);
      });
    }

    // Sheet navigation
    container.querySelectorAll("[data-jump-idx]").forEach((cell) => {
      cell.addEventListener("click", () => {
        goToQuestion(container, app, Number(cell.getAttribute("data-jump-idx")));
      });
    });

    const openSheetBtn = container.querySelector("#btn-open-sheet");
    if (openSheetBtn) {
      openSheetBtn.addEventListener("click", () => {
        s.sheetOpen = true;
        renderSession(container, app);
      });
    }

    const closeSheetEl = container.querySelectorAll("#btn-close-sheet, #sheet-backdrop");
    closeSheetEl.forEach((el) => {
      el.addEventListener("click", () => {
        s.sheetOpen = false;
        renderSession(container, app);
      });
    });

    const redoBtn = container.querySelector("#btn-redo-session");
    if (redoBtn) {
      redoBtn.addEventListener("click", () => {
        if (global.confirm("确定清空本轮作答状态，重新刷这一组题吗？")) {
          s.questions = s.questions.map((item) => Bank.shuffleChoiceQuestion(item));
          s.records = {};
          s.draft = {};
          s.index = 0;
          s.elapsedSec = 0;
          s.savedPracticeRecord = false;
          renderSession(container, app);
        }
      });
    }
  }

  function renderReportView(container, app) {
    const s = activeSession;
    const stats = getSessionStats();
    const score = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    const accuracy = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;
    const ringCls = score >= 85 ? "pass" : score >= 60 ? "warn" : "fail";
    const headline =
      score >= 90
        ? "表现非常出色，考点掌握扎实！"
        : score >= 75
        ? "整体良好，建议复盘下方薄弱知识点。"
        : score >= 60
        ? "已达及格线，重点回看错题解析可快速提分。"
        : "发现较多薄弱点，建议先刷一遍本次错题与解析！";

    // Knowledge group breakdown
    const groupMap = new Map();
    const wrongQuestions = [];

    s.questions.forEach((q) => {
      const rec = s.records[q.id];
      const ok = rec && rec.isCorrect;
      if (!ok) wrongQuestions.push(q);

      if (!groupMap.has(q.knowledgeGroup)) {
        groupMap.set(q.knowledgeGroup, { name: q.knowledgeGroup, total: 0, correct: 0 });
      }
      const g = groupMap.get(q.knowledgeGroup);
      g.total += 1;
      if (ok) g.correct += 1;
    });

    const groups = Array.from(groupMap.values()).sort(
      (a, b) => a.correct / a.total - b.correct / b.total
    );

    container.innerHTML = `
      <div class="report-wrap">
        <div class="report-hero">
          <div class="score-ring-box">
            <div class="score-circle ${ringCls} tabular-nums">
              <span class="score-big">${score}</span>
              <span class="score-sub">百分制得分</span>
            </div>
            <div>
              <div style="font-size:12.5px;font-weight:700;color:var(--text-muted);margin-bottom:4px;">${UI.escapeHtml(s.title)}</div>
              <h2 style="margin:0;font-size:20px;line-height:1.3;">${headline}</h2>
              <div class="report-metrics tabular-nums">
                <span class="report-metric">答对 <strong style="color:var(--success)">${stats.correct}</strong> / ${stats.total} 题</span>
                <span class="report-metric">答错/未答 <strong style="color:var(--danger)">${stats.total - stats.correct}</strong> 题</span>
                <span class="report-metric">已答正确率 <strong>${accuracy}%</strong></span>
                <span class="report-metric">用时 <strong>${UI.formatDuration(s.elapsedSec)}</strong></span>
              </div>
            </div>
          </div>

          <div class="report-actions">
            <button class="btn btn-primary" id="btn-review-all">逐题查看解析</button>
            ${
              wrongQuestions.length > 0
                ? `<button class="btn btn-danger-soft" id="btn-drill-wrong">只刷本次错题 (${wrongQuestions.length}题)</button>`
                : ""
            }
            ${
              s.config.isCustomTest && s.config.testConfig
                ? `<button class="btn btn-secondary" id="btn-retry-fresh">再来一套同配置测试</button>`
                : ""
            }
            <button class="btn btn-ghost" id="btn-report-home">返回题库大厅</button>
          </div>
        </div>

        <div class="card diagnosis-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;font-size:16.5px;font-weight:800;">本次各知识点掌握度诊断</h3>
              <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">按正确率从低到高排序，薄弱环节一目了然</div>
            </div>
          </div>

          <div class="diagnosis-list">
            ${groups
              .map((g) => {
                const pct = Math.round((g.correct / g.total) * 100);
                const color =
                  pct >= 80 ? "var(--success)" : pct >= 50 ? "var(--amber)" : "var(--danger)";
                return `
                  <div class="diagnosis-item">
                    <span class="diagnosis-name">${UI.escapeHtml(g.name)}</span>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${pct}%;background:${color};"></div>
                    </div>
                    <span class="diagnosis-ratio tabular-nums" style="color:${color}">${g.correct}/${g.total} (${pct}%)</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;

    container.querySelector("#btn-review-all").addEventListener("click", () => {
      s.showReport = false;
      s.index = 0;
      renderSession(container, app);
    });

    const drillWrongBtn = container.querySelector("#btn-drill-wrong");
    if (drillWrongBtn) {
      drillWrongBtn.addEventListener("click", () => {
        app.startQuizSession({
          title: `错题复盘 · ${s.title}`,
          course: s.course,
          mode: "practice",
          questions: wrongQuestions
        });
      });
    }

    const retryBtn = container.querySelector("#btn-retry-fresh");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        const built = Bank.buildCustomTest(s.config.testConfig, Storage);
        app.startQuizSession({
          ...s.config,
          questions: built.questions
        });
      });
    }

    container.querySelector("#btn-report-home").addEventListener("click", () => {
      cleanup();
      activeSession = null;
      app.exitQuizSession();
    });
  }

  global.QuizSessionModule = {
    start: startSession,
    cleanup
  };
})(window);
