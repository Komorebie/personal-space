(function (global) {
  const Storage = global.QuizStorage;
  const UI = global.UI;

  const reviewState = {
    activeChapter: 1,
    examMode: "selfTest", // "selfTest" | "answerKey"
    notesExpandedExamples: {}, // { [chNum_exIdx]: true }
    examRevealed: {}, // { [examId]: { choice_0: true, fill_0: true, code: true, calc_0: true } }
    examChoicePerms: {} // { [examId]: Array<{ displayKeys, dispToOrig, origToDisp }> }
  };

  function getExamChoicePerms(exam, forceRefresh) {
    if (forceRefresh || !reviewState.examChoicePerms[exam.id]) {
      const Bank = global.QuizBank;
      reviewState.examChoicePerms[exam.id] = exam.choices.map(() =>
        Bank && typeof Bank.createChoicePermutation === "function"
          ? Bank.createChoicePermutation(["A", "B", "C", "D"])
          : {
              displayKeys: ["A", "B", "C", "D"],
              dispToOrig: { A: "A", B: "B", C: "C", D: "D" },
              origToDisp: { A: "A", B: "B", C: "C", D: "D" }
            }
      );
    }
    return reviewState.examChoicePerms[exam.id];
  }

  function getNotes() {
    const merged = []
      .concat(global.ML_NOTES_PART1 || [])
      .concat(global.ML_NOTES_PART2 || []);
    return merged.sort((a, b) => a.chapterNum - b.chapterNum);
  }

  function getExams() {
    const merged = []
      .concat(global.ML_MOCK_EXAMS_PART1 || [])
      .concat(global.ML_MOCK_EXAMS_PART2 || [])
      .concat(global.ML_MOCK_EXAMS_PART3 || []);
    return merged.sort((a, b) => a.chapterNum - b.chapterNum);
  }

  function normalizeFillText(text) {
    return String(text || "")
      .replace(/\$/g, "")
      .replace(/\\(?:mathrm|text|operatorname|mathbf|left|right)\{?([^}]*)\}?/g, "$1")
      .trim()
      .toLowerCase()
      .replace(/[\s，,；;。．·*（）()「」""''""'`]/g, "");
  }

  function checkFillAutoMatch(userInput, fillItem) {
    const normUser = normalizeFillText(userInput);
    if (!normUser) return false;
    const candidates = [fillItem.displayAnswer].concat(fillItem.accepted || []);
    return candidates.some((cand) => {
      const normCand = normalizeFillText(cand);
      return normCand && normUser === normCand;
    });
  }

  function computeExamScores(exam, prog) {
    let choiceScore = 0;
    let choiceAnswered = 0;
    exam.choices.forEach((q, idx) => {
      const picked = prog.choices[idx];
      if (picked) {
        choiceAnswered++;
        if (picked === q.answer) choiceScore += 3;
      }
    });

    let fillScore = 0;
    let fillGraded = 0;
    exam.fillIns.forEach((q, idx) => {
      const manual = prog.fillGrades[idx];
      if (manual === true) {
        fillScore += 3;
        fillGraded++;
      } else if (manual === false) {
        fillGraded++;
      } else if (prog.submitted && checkFillAutoMatch(prog.fills[idx], q)) {
        fillScore += 3;
        fillGraded++;
      }
    });

    let codeScore = 0;
    const codeSet = new Set(prog.codeChecked || []);
    exam.codeQuestion.rubric.forEach((r, idx) => {
      if (codeSet.has(idx)) codeScore += r.score;
    });

    let calcScore = 0;
    exam.calcQuestions.forEach((cq, qIdx) => {
      const cSet = new Set((prog.calcChecked && prog.calcChecked[qIdx]) || []);
      cq.rubric.forEach((r, rIdx) => {
        if (cSet.has(rIdx)) calcScore += r.score;
      });
    });

    const total = choiceScore + fillScore + codeScore + calcScore;
    return {
      choiceScore,
      choiceAnswered,
      fillScore,
      fillGraded,
      codeScore,
      calcScore,
      total
    };
  }

  function hasExamActivity(prog) {
    if (!prog) return false;
    return (
      prog.submitted ||
      Object.keys(prog.choices || {}).length > 0 ||
      Object.values(prog.fills || {}).some((v) => String(v || "").trim().length > 0) ||
      (prog.codeChecked || []).length > 0 ||
      Object.values(prog.calcChecked || {}).some((arr) => Array.isArray(arr) && arr.length > 0) ||
      String(prog.codeDraft || "").trim().length > 0
    );
  }

  function getExamRevMap(examId) {
    if (!reviewState.examRevealed[examId]) {
      reviewState.examRevealed[examId] = {};
    }
    return reviewState.examRevealed[examId];
  }

  /* ==================== 1. 知识点总结与例题视图 ==================== */
  function renderNotes(container, app, options) {
    const notes = getNotes();
    if (notes.length === 0) {
      container.innerHTML = `<div class="card empty-state"><h4>暂无机器学习章节知识点数据</h4></div>`;
      return;
    }

    if (options && options.chapterNum) {
      reviewState.activeChapter = options.chapterNum;
    }
    const current = notes.find((n) => n.chapterNum === reviewState.activeChapter) || notes[0];
    reviewState.activeChapter = current.chapterNum;

    const isReviewed = Storage.isMlNoteReviewed(current.chapterNum);
    const reviewedCount = notes.filter((n) => Storage.isMlNoteReviewed(n.chapterNum)).length;

    const allExExpanded =
      current.examples.length > 0 &&
      current.examples.every((_, i) => !!reviewState.notesExpandedExamples[`${current.chapterNum}_${i}`]);

    const chapterBarHtml = `
      <div class="ml-chapter-strip card">
        <div class="ml-chapter-pills" role="tablist" aria-label="选择机器学习章节">
          ${notes
            .map((n) => {
              const active = n.chapterNum === current.chapterNum;
              const done = Storage.isMlNoteReviewed(n.chapterNum);
              return `
                <button class="ml-ch-pill ${active ? "active" : ""} ${done ? "done" : ""}" data-note-ch="${n.chapterNum}">
                  <span>${UI.escapeHtml(n.shortTitle)}</span>
                  ${done ? `<span class="ml-ch-dot" title="已掌握">✓</span>` : ""}
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    const headRowHtml = `
      <div class="ml-panel-head card">
        <div class="ml-panel-head-main">
          <h2 class="ml-panel-title">${UI.escapeHtml(current.title)}</h2>
          <span class="ml-panel-meta tabular-nums">已掌握 ${reviewedCount} / ${notes.length} 章</span>
        </div>
        <div class="ml-panel-head-actions">
          <button class="btn ${isReviewed ? "btn-soft" : "btn-secondary"} btn-sm" id="btn-toggle-note-reviewed">
            ${UI.icon("check")}
            <span>${isReviewed ? "已标记掌握" : "标记本章已掌握"}</span>
          </button>
          <button class="btn btn-primary btn-sm" id="btn-jump-chapter-exam">
            <span>去做第 ${current.chapterNum} 讲模拟卷</span>
            ${UI.icon("arrowRight")}
          </button>
        </div>
      </div>
    `;

    const summaryCardHtml = `
      <section class="card ml-note-card">
        <h3 class="ml-card-heading">一、本章知识点总结</h3>
        <p class="ml-summary-text">${UI.formatRichText(current.summary)}</p>
        ${
          current.flowDiagram
            ? `<pre class="essay-flow-pre">${UI.formatRichText(current.flowDiagram)}</pre>`
            : ""
        }
      </section>
    `;

    const mustMasterHtml = `
      <section class="card ml-note-card">
        <h3 class="ml-card-heading">二、必须掌握的核心知识点</h3>
        <div class="ml-master-grid">
          ${current.mustMaster
            .map(
              (group) => `
                <div class="ml-master-box">
                  <div class="ml-master-box-head">
                    <span class="badge badge-ml">${UI.escapeHtml(group.category)}</span>
                    <h4 class="ml-master-box-title">${UI.escapeHtml(group.title)}</h4>
                  </div>
                  <ul class="ml-master-list">
                    ${group.points
                      .map((pt) => `<li>${UI.formatRichText(pt)}</li>`)
                      .join("")}
                  </ul>
                </div>
              `
            )
            .join("")}
        </div>
      </section>
    `;

    const examplesHtml = `
      <section class="card ml-note-card">
        <div class="ml-card-heading-row">
          <h3 class="ml-card-heading" style="margin:0;">三、经典例题精讲（${current.examples.length} 题）</h3>
          <button class="btn btn-ghost btn-sm" id="btn-toggle-all-examples">
            ${allExExpanded ? "全部收起解答" : "全部展开解答"}
          </button>
        </div>

        <div class="ml-examples-list">
          ${current.examples
            .map((ex, idx) => {
              const exKey = `${current.chapterNum}_${idx}`;
              const open = !!reviewState.notesExpandedExamples[exKey];
              const isCode = ex.type.includes("代码");
              return `
                <article class="ml-example-item">
                  <div class="ml-example-head">
                    <div class="ml-example-title-wrap">
                      <span class="badge ${isCode ? "badge-multiple" : "badge-amber"}">${UI.escapeHtml(ex.type)}</span>
                      <h4 class="ml-example-title">${UI.formatRichText(ex.title)}</h4>
                    </div>
                    <button class="btn ${open ? "btn-secondary" : "btn-soft"} btn-sm" data-toggle-ex="${exKey}">
                      ${open ? "收起解答" : "展开解答"}
                    </button>
                  </div>
                  <div class="ml-example-problem">${UI.formatRichText(ex.problem)}</div>
                  ${
                    open
                      ? `<div class="ml-example-solution">
                           <pre class="${isCode ? "ml-code-pre" : "ml-solution-pre"}">${isCode ? UI.escapeHtml(ex.solution) : UI.formatRichText(ex.solution)}</pre>
                         </div>`
                      : ""
                  }
                </article>
              `;
            })
            .join("")}
        </div>
      </section>
    `;

    container.innerHTML = `
      <div class="ml-review-wrap">
        ${chapterBarHtml}
        ${headRowHtml}
        ${summaryCardHtml}
        ${mustMasterHtml}
        ${examplesHtml}
      </div>
    `;

    // Bind events
    container.querySelectorAll("[data-note-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        reviewState.activeChapter = Number(btn.getAttribute("data-note-ch"));
        renderNotes(container, app, options);
      });
    });

    container.querySelector("#btn-toggle-note-reviewed").addEventListener("click", () => {
      const next = Storage.toggleMlNoteReviewed(current.chapterNum);
      UI.showToast(next ? `已标记「${current.shortTitle}」为已掌握` : `已取消掌握标记`);
      renderNotes(container, app, options);
    });

    container.querySelector("#btn-jump-chapter-exam").addEventListener("click", () => {
      if (options && typeof options.onSwitchToExam === "function") {
        options.onSwitchToExam(current.chapterNum);
      }
    });

    container.querySelector("#btn-toggle-all-examples").addEventListener("click", () => {
      const targetVal = !allExExpanded;
      current.examples.forEach((_, i) => {
        reviewState.notesExpandedExamples[`${current.chapterNum}_${i}`] = targetVal;
      });
      renderNotes(container, app, options);
    });

    container.querySelectorAll("[data-toggle-ex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-toggle-ex");
        reviewState.notesExpandedExamples[key] = !reviewState.notesExpandedExamples[key];
        renderNotes(container, app, options);
      });
    });
  }

  /* ==================== 2. 分章 100 分模拟卷视图 ==================== */
  function renderExam(container, app, options) {
    const exams = getExams();
    if (exams.length === 0) {
      container.innerHTML = `<div class="card empty-state"><h4>暂无机器学习分章模拟卷</h4></div>`;
      return;
    }

    if (options && options.chapterNum) {
      reviewState.activeChapter = options.chapterNum;
    }
    const exam = exams.find((e) => e.chapterNum === reviewState.activeChapter) || exams[0];
    reviewState.activeChapter = exam.chapterNum;

    const prog = Storage.getMlExamProgress(exam.id);
    const rev = getExamRevMap(exam.id);
    const isKeyMode = reviewState.examMode === "answerKey";
    const scores = computeExamScores(exam, prog);
    const choicePerms = getExamChoicePerms(exam, !!(options && options.fresh));

    const paperBarHtml = `
      <div class="ml-chapter-strip card">
        <div class="ml-chapter-pills" role="tablist" aria-label="选择机器学习分章模拟卷">
          ${exams
            .map((e) => {
              const active = e.chapterNum === exam.chapterNum;
              const ep = Storage.getMlExamProgress(e.id);
              const sc = computeExamScores(e, ep);
              const started = hasExamActivity(ep);
              return `
                <button class="ml-ch-pill ${active ? "active" : ""}" data-exam-ch="${e.chapterNum}">
                  <span>${UI.escapeHtml(e.shortTitle)}</span>
                  <span class="ml-ch-score tabular-nums ${sc.total >= 60 ? "pass" : ""}">
                    ${started ? `${sc.total}分` : "未测"}
                  </span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    const stickyBarHtml = `
      <div class="ml-exam-toolbar card">
        <div class="ml-exam-toolbar-top">
          <div class="ml-exam-title-block">
            <h2 class="ml-panel-title">${UI.escapeHtml(exam.title)}</h2>
            <div class="ml-score-breakdown tabular-nums">
              <span>选择 <strong>${scores.choiceScore}</strong>/30</span>
              <span class="ml-sep">·</span>
              <span>填空 <strong>${scores.fillScore}</strong>/30</span>
              <span class="ml-sep">·</span>
              <span>代码 <strong>${scores.codeScore}</strong>/10</span>
              <span class="ml-sep">·</span>
              <span>计算 <strong>${scores.calcScore}</strong>/30</span>
              <span class="ml-sep">·</span>
              <span class="ml-total-score">总分 <strong>${scores.total}</strong> / 100</span>
            </div>
          </div>

          <div class="ml-exam-actions">
            <div class="mode-pill-toggle" role="tablist">
              <button class="${!isKeyMode ? "active" : ""}" data-exam-mode="selfTest">做卷自测</button>
              <button class="${isKeyMode ? "active" : ""}" data-exam-mode="answerKey">速览答案</button>
            </div>
            ${
              !isKeyMode
                ? `<button class="btn btn-primary btn-sm" id="btn-submit-ml-exam">
                     ${UI.icon("check")}
                     <span>${prog.submitted ? "已交卷（刷新计分）" : "交卷评分"}</span>
                   </button>`
                : ""
            }
            <button class="btn btn-secondary btn-sm" id="btn-jump-chapter-notes">本章知识点</button>
            <button class="btn btn-ghost btn-sm" id="btn-reset-ml-exam">重置本卷</button>
          </div>
        </div>

        <div class="ml-section-anchors">
          <button class="chip-btn" data-jump-sec="ml-sec-choice">一、选择题 (30分)</button>
          <button class="chip-btn" data-jump-sec="ml-sec-fill">二、填空题 (30分)</button>
          <button class="chip-btn" data-jump-sec="ml-sec-code">三、代码题 (10分)</button>
          <button class="chip-btn" data-jump-sec="ml-sec-calc">四、计算题 (30分)</button>
        </div>
      </div>
    `;

    /* --- Section 1: 选择题 (10 × 3 = 30分) --- */
    const choicesHtml = `
      <section class="card ml-exam-section" id="ml-sec-choice">
        <div class="ml-sec-head">
          <h3 class="ml-card-heading" style="margin:0;">一、选择题（共 10 题，每题 3 分，共 30 分）</h3>
          <span class="badge badge-ml tabular-nums">${scores.choiceScore} / 30 分</span>
        </div>

        <div class="ml-choice-list">
          ${exam.choices
            .map((q, idx) => {
              const perm = choicePerms[idx];
              const picked = prog.choices[idx] || "";
              const revealed = isKeyMode || prog.submitted || !!rev[`choice_${idx}`];
              const isCorrect = picked && picked === q.answer;
              const dispCorrect = perm.origToDisp[q.answer] || q.answer;
              const dispPicked = picked ? perm.origToDisp[picked] || picked : "";
              const mappedExplanation =
                global.QuizBank && typeof global.QuizBank.remapOptionRefs === "function"
                  ? global.QuizBank.remapOptionRefs(q.explanation, perm.origToDisp, { isMath: false })
                  : q.explanation;
              return `
                <div class="ml-q-item">
                  <div class="ml-q-head">
                    <div class="ml-q-stem">
                      <span class="ml-q-num tabular-nums">${idx + 1}.</span>
                      <span>${UI.formatRichText(q.stem)}</span>
                    </div>
                    ${
                      !isKeyMode && !prog.submitted
                        ? `<button class="btn btn-ghost btn-sm ml-check-single" data-reveal-choice="${idx}">
                             ${rev[`choice_${idx}`] ? "隐藏解析" : "核对"}
                           </button>`
                        : ""
                    }
                  </div>

                  <div class="ml-options-grid">
                    ${perm.displayKeys
                      .map((dispKey) => {
                        const origKey = perm.dispToOrig[dispKey];
                        let cls = "ml-opt-btn";
                        if (revealed) {
                          if (origKey === q.answer) cls += " correct";
                          else if (picked === origKey && origKey !== q.answer) cls += " wrong";
                        } else if (picked === origKey) {
                          cls += " selected";
                        }
                        return `
                          <button class="${cls}" data-pick-choice="${idx}" data-opt="${origKey}" ${isKeyMode ? "disabled" : ""}>
                            <span class="ml-opt-key">${dispKey}</span>
                            <span class="ml-opt-text">${UI.formatRichText(q.options[origKey])}</span>
                          </button>
                        `;
                      })
                      .join("")}
                  </div>

                  ${
                    revealed
                      ? `<div class="ml-explain-box ${picked ? (isCorrect ? "ok" : "err") : ""}">
                           <div class="ml-explain-line">
                             <strong>正确答案：${dispCorrect}</strong>
                             ${picked ? (isCorrect ? `<span class="ml-tag-ok">答对 +3 分</span>` : `<span class="ml-tag-err">你选了 ${dispPicked}（0 分）</span>`) : ""}
                           </div>
                           <p>${UI.formatRichText(mappedExplanation)}</p>
                         </div>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      </section>
    `;

    /* --- Section 2: 填空题 (10 × 3 = 30分) --- */
    const fillInsHtml = `
      <section class="card ml-exam-section" id="ml-sec-fill">
        <div class="ml-sec-head">
          <h3 class="ml-card-heading" style="margin:0;">二、填空题（共 10 题，每题 3 分，共 30 分）</h3>
          <span class="badge badge-ml tabular-nums">${scores.fillScore} / 30 分</span>
        </div>

        <div class="ml-fill-list">
          ${exam.fillIns
            .map((q, idx) => {
              const userVal = prog.fills[idx] || "";
              const revealed = isKeyMode || prog.submitted || !!rev[`fill_${idx}`];
              const manual = prog.fillGrades[idx];
              const effectiveOk =
                manual === true ? true : manual === false ? false : prog.submitted ? checkFillAutoMatch(userVal, q) : null;

              return `
                <div class="ml-q-item">
                  <div class="ml-q-head">
                    <div class="ml-q-stem">
                      <span class="ml-q-num tabular-nums">${idx + 1}.</span>
                      <span>${UI.formatRichText(q.stem)}</span>
                    </div>
                    ${
                      !isKeyMode && !prog.submitted
                        ? `<button class="btn btn-ghost btn-sm ml-check-single" data-reveal-fill="${idx}">
                             ${rev[`fill_${idx}`] ? "隐藏答案" : "核对"}
                           </button>`
                        : ""
                    }
                  </div>

                  ${
                    !isKeyMode
                      ? `<div class="ml-fill-input-row">
                           <input
                             type="text"
                             class="ml-fill-input"
                             data-fill-input="${idx}"
                             placeholder="填写答案（多空用空格或分号隔开）"
                             value="${UI.escapeHtml(userVal)}"
                           />
                         </div>`
                      : ""
                  }

                  ${
                    revealed
                      ? `<div class="ml-explain-box ${effectiveOk === true ? "ok" : effectiveOk === false ? "err" : ""}">
                           <div class="ml-explain-line">
                             <span><strong>参考答案：</strong>${UI.formatRichText(q.displayAnswer)}</span>
                             ${
                               !isKeyMode
                                 ? `<div class="ml-self-grade-btns">
                                      <button class="btn btn-sm ${effectiveOk === true ? "btn-primary" : "btn-secondary"}" data-grade-fill="${idx}" data-val="1">判对 +3</button>
                                      <button class="btn btn-sm ${effectiveOk === false ? "btn-danger-soft" : "btn-secondary"}" data-grade-fill="${idx}" data-val="0">判错 0</button>
                                    </div>`
                                 : ""
                             }
                           </div>
                           <p>${UI.formatRichText(q.explanation)}</p>
                         </div>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      </section>
    `;

    /* --- Section 3: 代码题 (1 × 10 = 10分) --- */
    const cq = exam.codeQuestion;
    const codeRevealed = isKeyMode || prog.submitted || !!rev.code;
    const codeCheckedSet = new Set(prog.codeChecked || []);
    const codeHtml = `
      <section class="card ml-exam-section" id="ml-sec-code">
        <div class="ml-sec-head">
          <h3 class="ml-card-heading" style="margin:0;">三、代码题（共 1 题，${cq.score} 分）</h3>
          <span class="badge badge-multiple tabular-nums">${scores.codeScore} / ${cq.score} 分</span>
        </div>

        <div class="ml-big-q">
          <h4 class="ml-big-q-title">${UI.escapeHtml(cq.title)}</h4>
          <p class="ml-big-q-prompt">${UI.formatRichText(cq.prompt)}</p>

          <pre class="ml-code-pre">${UI.escapeHtml(cq.starterCode)}</pre>

          ${
            !isKeyMode
              ? `<div class="ml-draft-block">
                   <textarea
                     class="essay-draft-input ml-mono-textarea"
                     rows="4"
                     id="ml-code-draft"
                     placeholder="在此写下你的 (1)~(5) 填空答案或完整代码（自动保存）"
                   >${UI.escapeHtml(prog.codeDraft || "")}</textarea>
                   <div class="essay-controls">
                     <button class="btn btn-primary btn-sm" id="btn-toggle-code-ans">
                       ${codeRevealed ? "收起参考代码与采分点" : "展开参考代码与采分点"}
                     </button>
                   </div>
                 </div>`
              : ""
          }

          ${
            codeRevealed
              ? `<div class="ml-big-ans-panel">
                   <div class="explanation-heading">参考完整代码</div>
                   <pre class="ml-code-pre">${UI.escapeHtml(cq.referenceCode)}</pre>
                   <p class="ml-big-explain">${UI.formatRichText(cq.explanation)}</p>

                   <div class="ml-rubric-block">
                     <div class="essay-rubric-head">
                       <span class="explanation-heading" style="margin:0;">采分点自评（共 ${cq.score} 分）</span>
                       <div style="display:flex;gap:8px;">
                         <button class="btn btn-ghost btn-sm" id="btn-code-check-all" style="padding:2px 8px;font-size:12px;color:var(--primary);">全选满分</button>
                         <button class="btn btn-ghost btn-sm" id="btn-code-uncheck-all" style="padding:2px 8px;font-size:12px;">清零</button>
                       </div>
                     </div>
                     <div class="rubric-list">
                       ${cq.rubric
                         .map((r, rIdx) => {
                           const checked = codeCheckedSet.has(rIdx);
                           return `
                             <label class="rubric-item ${checked ? "checked" : ""}">
                               <input type="checkbox" class="rubric-checkbox" data-code-rubric="${rIdx}" ${checked ? "checked" : ""} />
                               <div class="rubric-content">
                                 <div class="rubric-title-row" style="margin:0;">
                                   <span>${UI.formatRichText(r.label)}</span>
                                   <span class="badge ${checked ? "badge-dl" : "badge-neutral"} tabular-nums">+${r.score} 分</span>
                                 </div>
                               </div>
                             </label>
                           `;
                         })
                         .join("")}
                     </div>
                   </div>
                 </div>`
              : ""
          }
        </div>
      </section>
    `;

    /* --- Section 4: 计算题 (2 × 15 = 30分) --- */
    const calcHtml = `
      <section class="card ml-exam-section" id="ml-sec-calc">
        <div class="ml-sec-head">
          <h3 class="ml-card-heading" style="margin:0;">四、计算题（共 ${exam.calcQuestions.length} 题，合计 30 分）</h3>
          <span class="badge badge-amber tabular-nums">${scores.calcScore} / 30 分</span>
        </div>

        <div class="ml-calc-list">
          ${exam.calcQuestions
            .map((calc, qIdx) => {
              const calcRevealed = isKeyMode || prog.submitted || !!rev[`calc_${qIdx}`];
              const cCheckedSet = new Set((prog.calcChecked && prog.calcChecked[qIdx]) || []);
              let qScore = 0;
              calc.rubric.forEach((r, rIdx) => {
                if (cCheckedSet.has(rIdx)) qScore += r.score;
              });

              return `
                <article class="ml-big-q ml-calc-item">
                  <div class="ml-calc-head">
                    <h4 class="ml-big-q-title">${qIdx + 1}. ${UI.formatRichText(calc.title)}（${calc.score} 分）</h4>
                    <span class="badge ${qScore >= calc.score * 0.8 ? "badge-dl" : "badge-neutral"} tabular-nums">
                      自评 ${qScore} / ${calc.score} 分
                    </span>
                  </div>

                  <div class="ml-example-problem">${UI.formatRichText(calc.prompt)}</div>

                  ${
                    !isKeyMode
                      ? `<div class="ml-draft-block">
                           <textarea
                             class="essay-draft-input"
                             rows="4"
                             data-calc-draft="${qIdx}"
                             placeholder="草稿区：写下你的计算公式与中间步骤（自动保存）"
                           >${UI.escapeHtml((prog.calcDrafts && prog.calcDrafts[qIdx]) || "")}</textarea>
                           <div class="essay-controls">
                             <button class="btn btn-primary btn-sm" data-toggle-calc-ans="${qIdx}">
                               ${calcRevealed ? "收起完整解答与采分点" : "展开完整解答与采分点"}
                             </button>
                           </div>
                         </div>`
                      : ""
                  }

                  ${
                    calcRevealed
                      ? `<div class="ml-big-ans-panel">
                           <div class="explanation-heading">完整推导与标准答案</div>
                           <pre class="ml-solution-pre">${UI.formatRichText(calc.fullSolution)}</pre>

                           <div class="ml-rubric-block">
                             <div class="essay-rubric-head">
                               <span class="explanation-heading" style="margin:0;">采分点自评（共 ${calc.score} 分）</span>
                               <div style="display:flex;gap:8px;">
                                 <button class="btn btn-ghost btn-sm" data-calc-check-all="${qIdx}" style="padding:2px 8px;font-size:12px;color:var(--primary);">全选满分</button>
                                 <button class="btn btn-ghost btn-sm" data-calc-uncheck-all="${qIdx}" style="padding:2px 8px;font-size:12px;">清零</button>
                               </div>
                             </div>
                             <div class="rubric-list">
                               ${calc.rubric
                                 .map((r, rIdx) => {
                                   const checked = cCheckedSet.has(rIdx);
                                   return `
                                     <label class="rubric-item ${checked ? "checked" : ""}">
                                       <input type="checkbox" class="rubric-checkbox" data-calc-rubric-q="${qIdx}" data-calc-rubric-r="${rIdx}" ${checked ? "checked" : ""} />
                                       <div class="rubric-content">
                                         <div class="rubric-title-row" style="margin:0;">
                                           <span>${UI.formatRichText(r.label)}</span>
                                           <span class="badge ${checked ? "badge-dl" : "badge-neutral"} tabular-nums">+${r.score} 分</span>
                                         </div>
                                       </div>
                                     </label>
                                   `;
                                 })
                                 .join("")}
                             </div>
                           </div>
                         </div>`
                      : ""
                  }
                </article>
              `;
            })
            .join("")}
        </div>
      </section>
    `;

    container.innerHTML = `
      <div class="ml-review-wrap">
        ${paperBarHtml}
        ${stickyBarHtml}
        ${choicesHtml}
        ${fillInsHtml}
        ${codeHtml}
        ${calcHtml}
      </div>
    `;

    bindExamEvents(container, app, exam, options);
  }

  function persistExamState(exam, prog, immediate) {
    const scores = computeExamScores(exam, prog);
    prog.totalScore = scores.total;
    Storage.saveMlExamProgress(exam.id, prog, immediate);
  }

  function bindExamEvents(container, app, exam, options) {
    const stableOpts = Object.assign({}, options || {}, { fresh: false });
    const rerender = () => renderExam(container, app, stableOpts);
    const rev = getExamRevMap(exam.id);

    // Paper chapter switcher (re-shuffle options for newly opened paper)
    container.querySelectorAll("[data-exam-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        reviewState.activeChapter = Number(btn.getAttribute("data-exam-ch"));
        renderExam(container, app, Object.assign({}, stableOpts, { fresh: true }));
      });
    });

    // Mode switch
    container.querySelectorAll("[data-exam-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        reviewState.examMode = btn.getAttribute("data-exam-mode");
        rerender();
      });
    });

    // Section anchor jump
    container.querySelectorAll("[data-jump-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = container.querySelector("#" + btn.getAttribute("data-jump-sec"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Switch back to chapter notes
    container.querySelector("#btn-jump-chapter-notes").addEventListener("click", () => {
      if (options && typeof options.onSwitchToNotes === "function") {
        options.onSwitchToNotes(exam.chapterNum);
      }
    });

    // Submit & grade entire exam
    const submitBtn = container.querySelector("#btn-submit-ml-exam");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        const prog = Storage.getMlExamProgress(exam.id);
        prog.submitted = true;
        // Auto-grade any ungraded fill-ins using normalized aliases
        exam.fillIns.forEach((q, idx) => {
          if (prog.fillGrades[idx] === undefined || prog.fillGrades[idx] === null) {
            prog.fillGrades[idx] = checkFillAutoMatch(prog.fills[idx], q);
          }
        });
        persistExamState(exam, prog, true);
        const sc = computeExamScores(exam, prog);
        UI.showToast(`已交卷！客观题 ${sc.choiceScore + sc.fillScore}/60 分，代码与计算题请勾选采分点自评`);
        rerender();
      });
    }

    // Reset current paper (re-shuffle option order fresh)
    container.querySelector("#btn-reset-ml-exam").addEventListener("click", () => {
      if (global.confirm(`确定清空「${exam.shortTitle}模拟卷」的所有作答与自评记录吗？`)) {
        Storage.resetMlExamProgress(exam.id);
        reviewState.examRevealed[exam.id] = {};
        delete reviewState.examChoicePerms[exam.id];
        UI.showToast("已重置本套模拟卷");
        rerender();
      }
    });

    // Section 1: Choices
    container.querySelectorAll("[data-pick-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-pick-choice"));
        const opt = btn.getAttribute("data-opt");
        const prog = Storage.getMlExamProgress(exam.id);
        prog.choices[idx] = opt;
        persistExamState(exam, prog, false);
        rerender();
      });
    });

    container.querySelectorAll("[data-reveal-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-reveal-choice"));
        rev[`choice_${idx}`] = !rev[`choice_${idx}`];
        rerender();
      });
    });

    // Section 2: Fill-ins (save smoothly without re-rendering on keystroke)
    container.querySelectorAll("[data-fill-input]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.getAttribute("data-fill-input"));
        const prog = Storage.getMlExamProgress(exam.id);
        prog.fills[idx] = inp.value;
        persistExamState(exam, prog, false);
      });
    });

    container.querySelectorAll("[data-reveal-fill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-reveal-fill"));
        const nextOpen = !rev[`fill_${idx}`];
        rev[`fill_${idx}`] = nextOpen;
        if (nextOpen) {
          const prog = Storage.getMlExamProgress(exam.id);
          if (prog.fillGrades[idx] === undefined || prog.fillGrades[idx] === null) {
            if (String(prog.fills[idx] || "").trim().length > 0) {
              prog.fillGrades[idx] = checkFillAutoMatch(prog.fills[idx], exam.fillIns[idx]);
              persistExamState(exam, prog, false);
            }
          }
        }
        rerender();
      });
    });

    container.querySelectorAll("[data-grade-fill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-grade-fill"));
        const isRight = btn.getAttribute("data-val") === "1";
        const prog = Storage.getMlExamProgress(exam.id);
        prog.fillGrades[idx] = isRight;
        persistExamState(exam, prog, false);
        rerender();
      });
    });

    // Section 3: Code question
    const codeDraft = container.querySelector("#ml-code-draft");
    if (codeDraft) {
      codeDraft.addEventListener("input", () => {
        const prog = Storage.getMlExamProgress(exam.id);
        prog.codeDraft = codeDraft.value;
        persistExamState(exam, prog, false);
      });
    }

    const toggleCodeBtn = container.querySelector("#btn-toggle-code-ans");
    if (toggleCodeBtn) {
      toggleCodeBtn.addEventListener("click", () => {
        rev.code = !rev.code;
        rerender();
      });
    }

    container.querySelectorAll("[data-code-rubric]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const rIdx = Number(cb.getAttribute("data-code-rubric"));
        const prog = Storage.getMlExamProgress(exam.id);
        const set = new Set(prog.codeChecked || []);
        if (cb.checked) set.add(rIdx);
        else set.delete(rIdx);
        prog.codeChecked = Array.from(set).sort((a, b) => a - b);
        persistExamState(exam, prog, false);
        rerender();
      });
    });

    const codeCheckAll = container.querySelector("#btn-code-check-all");
    if (codeCheckAll) {
      codeCheckAll.addEventListener("click", () => {
        const prog = Storage.getMlExamProgress(exam.id);
        prog.codeChecked = exam.codeQuestion.rubric.map((_, i) => i);
        persistExamState(exam, prog, false);
        rerender();
      });
    }

    const codeUncheckAll = container.querySelector("#btn-code-uncheck-all");
    if (codeUncheckAll) {
      codeUncheckAll.addEventListener("click", () => {
        const prog = Storage.getMlExamProgress(exam.id);
        prog.codeChecked = [];
        persistExamState(exam, prog, false);
        rerender();
      });
    }

    // Section 4: Calc questions
    container.querySelectorAll("[data-calc-draft]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const qIdx = Number(ta.getAttribute("data-calc-draft"));
        const prog = Storage.getMlExamProgress(exam.id);
        prog.calcDrafts[qIdx] = ta.value;
        persistExamState(exam, prog, false);
      });
    });

    container.querySelectorAll("[data-toggle-calc-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.getAttribute("data-toggle-calc-ans"));
        rev[`calc_${qIdx}`] = !rev[`calc_${qIdx}`];
        rerender();
      });
    });

    container.querySelectorAll("[data-calc-rubric-q]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const qIdx = Number(cb.getAttribute("data-calc-rubric-q"));
        const rIdx = Number(cb.getAttribute("data-calc-rubric-r"));
        const prog = Storage.getMlExamProgress(exam.id);
        const set = new Set((prog.calcChecked && prog.calcChecked[qIdx]) || []);
        if (cb.checked) set.add(rIdx);
        else set.delete(rIdx);
        prog.calcChecked[qIdx] = Array.from(set).sort((a, b) => a - b);
        persistExamState(exam, prog, false);
        rerender();
      });
    });

    container.querySelectorAll("[data-calc-check-all]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.getAttribute("data-calc-check-all"));
        const prog = Storage.getMlExamProgress(exam.id);
        prog.calcChecked[qIdx] = exam.calcQuestions[qIdx].rubric.map((_, i) => i);
        persistExamState(exam, prog, false);
        rerender();
      });
    });

    container.querySelectorAll("[data-calc-uncheck-all]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.getAttribute("data-calc-uncheck-all"));
        const prog = Storage.getMlExamProgress(exam.id);
        prog.calcChecked[qIdx] = [];
        persistExamState(exam, prog, false);
        rerender();
      });
    });
  }

  global.MLReviewModule = {
    getNotes,
    getExams,
    renderNotes,
    renderExam,
    setActiveChapter: (ch) => {
      if (ch >= 1 && ch <= 10) reviewState.activeChapter = ch;
    }
  };
})(window);
