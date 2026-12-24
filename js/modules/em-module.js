(function (global) {
  const Storage = global.QuizStorage;
  const UI = global.UI;

  const emState = {
    activePaperId: "em-paper-2025a",
    paperMode: "selfTest", // "selfTest" | "answerKey"
    paperRevealed: {}, // { [paperId]: { choice_0: true, fill_0: true, calc_0: true } }
    paperChoicePerms: {}, // { [paperId]: Array<{ displayKeys, dispToOrig, origToDisp }> }
    topicPillar: "全部", // "全部" | "矩阵论" | "数值分析" | "数理统计"
    topicOnlyUnmastered: false,
    formulaFilter: "全部", // "全部" | "考纲必背" | "矩阵论" | "数值分析" | "数理统计" | "未背"
    formulaMaskMode: false,
    formulaRevealed: {}, // { [id]: true }
    syllabusPillar: "全部" // "全部" | "矩阵论" | "数值分析" | "数理统计"
  };

  function getFormulas() {
    return (global.EM_MUST_FORMULAS || []).slice();
  }

  function getPaperChoicePerms(paper, forceRefresh) {
    if (forceRefresh || !emState.paperChoicePerms[paper.id]) {
      const Bank = global.QuizBank;
      emState.paperChoicePerms[paper.id] = (paper.choices || []).map(() =>
        Bank && typeof Bank.createChoicePermutation === "function"
          ? Bank.createChoicePermutation(["A", "B", "C", "D"])
          : {
              displayKeys: ["A", "B", "C", "D"],
              dispToOrig: { A: "A", B: "B", C: "C", D: "D" },
              origToDisp: { A: "A", B: "B", C: "C", D: "D" }
            }
      );
    }
    return emState.paperChoicePerms[paper.id];
  }

  function getPapers() {
    return (global.EM_EXAM_PAPERS || []).slice();
  }

  function getTopics() {
    return (global.EM_CALC_TOPICS || []).slice();
  }

  function getSyllabus() {
    return (global.EM_SYLLABUS || []).slice();
  }

  function normalizeText(text) {
    return String(text || "")
      .replace(/\$/g, "")
      .replace(/\\(?:mathrm|text|operatorname|mathbf|left|right)\{?([^}]*)\}?/g, "$1")
      .trim()
      .toLowerCase()
      .replace(/[\s，,；;。．·*（）()「」""''""'`]/g, "");
  }

  function checkFillMatch(userVal, item) {
    const nu = normalizeText(userVal);
    if (!nu) return false;
    const cands = [item.displayAnswer].concat(item.accepted || []);
    return cands.some((c) => {
      const nc = normalizeText(c);
      return nc && nc === nu;
    });
  }

  function renderVideoChipsHtml(videos) {
    if (!Array.isArray(videos) || videos.length === 0) return "";
    return `
      <div class="em-video-links">
        ${videos
          .map((v) => {
            const isBili = String(v.platform || "").toLowerCase().includes("bili");
            return `
              <a
                class="em-video-chip ${isBili ? "bili" : "yt"}"
                href="${UI.escapeHtml(v.url)}"
                target="_blank"
                rel="noopener noreferrer"
                title="在新标签页打开 ${UI.escapeHtml(v.platform)} 讲解视频"
              >
                <span class="em-video-plat">${isBili ? "B站" : "YouTube"}</span>
                <span class="em-video-title">${UI.formatMathText(v.title, { plainVars: true })}</span>
                <span class="em-video-ext">↗</span>
              </a>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function computePaperScores(paper, prog) {
    const maxChoice = paper.choices.reduce((s, q) => s + (q.score || 3), 0);
    const maxFill = paper.fillIns.reduce((s, q) => s + (q.score || 3), 0);
    const maxCalc = paper.calcQuestions.reduce((s, q) => s + (q.score || 12), 0);

    let choiceScore = 0;
    paper.choices.forEach((q, idx) => {
      if (prog.choices[idx] && prog.choices[idx] === q.answer) {
        choiceScore += q.score || 3;
      }
    });

    let fillScore = 0;
    paper.fillIns.forEach((q, idx) => {
      const manual = prog.fillGrades[idx];
      if (manual === true) fillScore += q.score || 3;
      else if (manual !== false && prog.submitted && checkFillMatch(prog.fills[idx], q)) {
        fillScore += q.score || 3;
      }
    });

    let calcScore = 0;
    paper.calcQuestions.forEach((q, idx) => {
      const val = Number(prog.calcScores && prog.calcScores[idx]);
      if (!isNaN(val) && val > 0) {
        calcScore += Math.min(q.score || 12, Math.max(0, val));
      }
    });

    return {
      choiceScore,
      maxChoice,
      fillScore,
      maxFill,
      calcScore,
      maxCalc,
      total: choiceScore + fillScore + calcScore,
      maxTotal: maxChoice + maxFill + maxCalc
    };
  }

  function hasPaperActivity(prog) {
    if (!prog) return false;
    return (
      prog.submitted ||
      Object.keys(prog.choices || {}).length > 0 ||
      Object.values(prog.fills || {}).some((v) => String(v || "").trim().length > 0) ||
      Object.values(prog.calcScores || {}).some((v) => Number(v) > 0) ||
      Object.values(prog.calcDrafts || {}).some((v) => String(v || "").trim().length > 0)
    );
  }

  function getRevMap(paperId) {
    if (!emState.paperRevealed[paperId]) emState.paperRevealed[paperId] = {};
    return emState.paperRevealed[paperId];
  }

  function persistPaper(paper, prog, immediate) {
    const sc = computePaperScores(paper, prog);
    prog.totalScore = sc.total;
    Storage.saveEmExamProgress(paper.id, prog, immediate);
  }

  /* ==================== 1. 真题卷与全真模拟视图 ==================== */
  function renderPapers(container, app, options) {
    const papers = getPapers();
    if (papers.length === 0) {
      container.innerHTML = `<div class="card empty-state"><h4>暂无工程数学试卷数据</h4></div>`;
      return;
    }

    const paper = papers.find((p) => p.id === emState.activePaperId) || papers[0];
    emState.activePaperId = paper.id;

    const prog = Storage.getEmExamProgress(paper.id);
    const rev = getRevMap(paper.id);
    const isKey = emState.paperMode === "answerKey";
    const sc = computePaperScores(paper, prog);
    const choicePerms = getPaperChoicePerms(paper, !!(options && options.fresh));

    const selectorHtml = `
      <div class="em-paper-strip card">
        <div class="em-paper-pills" role="tablist" aria-label="选择工程数学试卷">
          ${papers
            .map((p) => {
              const active = p.id === paper.id;
              const pp = Storage.getEmExamProgress(p.id);
              const psc = computePaperScores(p, pp);
              const started = hasPaperActivity(pp);
              return `
                <button class="em-paper-pill ${active ? "active" : ""}" data-em-paper="${p.id}">
                  <div class="em-paper-pill-top">
                    <span class="em-paper-pill-title">${UI.escapeHtml(p.shortTitle)}</span>
                    <span class="ml-ch-score tabular-nums ${psc.total >= psc.maxTotal * 0.6 ? "pass" : ""}">
                      ${started ? `${psc.total}分` : "未测"}
                    </span>
                  </div>
                  <span class="em-paper-pill-sub">${UI.escapeHtml(p.badge)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    const scoreParts = [];
    if (sc.maxChoice > 0) scoreParts.push(`<span>选择 <strong>${sc.choiceScore}</strong>/${sc.maxChoice}</span>`);
    if (sc.maxFill > 0) scoreParts.push(`<span>填空 <strong>${sc.fillScore}</strong>/${sc.maxFill}</span>`);
    if (sc.maxCalc > 0) scoreParts.push(`<span>计算 <strong>${sc.calcScore}</strong>/${sc.maxCalc}</span>`);
    scoreParts.push(`<span class="ml-total-score">总分 <strong style="color:var(--purple)">${sc.total}</strong> / ${sc.maxTotal}</span>`);

    const anchors = [];
    if (paper.choices.length > 0) anchors.push(`<button class="chip-btn" data-em-jump="em-sec-choice">一、选择题 (${sc.maxChoice}分)</button>`);
    if (paper.fillIns.length > 0) anchors.push(`<button class="chip-btn" data-em-jump="em-sec-fill">二、填空题 (${sc.maxFill}分)</button>`);
    if (paper.calcQuestions.length > 0) {
      const prefix =
        paper.choices.length > 0 && paper.fillIns.length > 0
          ? "三、"
          : paper.choices.length > 0 || paper.fillIns.length > 0
          ? "二、"
          : "";
      anchors.push(`<button class="chip-btn" data-em-jump="em-sec-calc">${prefix}计算题 (${sc.maxCalc}分)</button>`);
    }

    const toolbarHtml = `
      <div class="ml-exam-toolbar card">
        <div class="ml-exam-toolbar-top">
          <div class="ml-exam-title-block">
            <h2 class="ml-panel-title">${UI.escapeHtml(paper.title)}</h2>
            <div class="ml-score-breakdown tabular-nums">
              ${scoreParts.join('<span class="ml-sep">·</span>')}
            </div>
          </div>

          <div class="ml-exam-actions">
            <div class="mode-pill-toggle" role="tablist">
              <button class="${!isKey ? "active" : ""}" data-em-mode="selfTest">做卷自测</button>
              <button class="${isKey ? "active" : ""}" data-em-mode="answerKey">速览答案</button>
            </div>
            ${
              !isKey
                ? `<button class="btn btn-primary btn-sm" id="btn-em-submit">
                     ${UI.icon("check")}
                     <span>${prog.submitted ? "刷新交卷评分" : "交卷评分"}</span>
                   </button>`
                : ""
            }
            <button class="btn btn-ghost btn-sm" id="btn-em-reset">重置本卷</button>
          </div>
        </div>

        <div class="ml-section-anchors">
          ${anchors.join("")}
        </div>
      </div>
    `;

    /* Section 1: Choices */
    const choicesHtml =
      paper.choices.length > 0
        ? `
          <section class="card ml-exam-section" id="em-sec-choice">
            <div class="ml-sec-head">
              <h3 class="ml-card-heading" style="margin:0;">一、选择题（共 ${paper.choices.length} 题，共 ${sc.maxChoice} 分）</h3>
              <span class="badge badge-multiple tabular-nums">${sc.choiceScore} / ${sc.maxChoice} 分</span>
            </div>
            <div class="ml-choice-list">
              ${paper.choices
                .map((q, idx) => {
                  const perm = choicePerms[idx];
                  const picked = prog.choices[idx] || "";
                  const revealed = isKey || prog.submitted || !!rev[`choice_${idx}`];
                  const ok = picked && picked === q.answer;
                  const dispCorrect = perm.origToDisp[q.answer] || q.answer;
                  const dispPicked = picked ? perm.origToDisp[picked] || picked : "";
                  const mappedExplanation =
                    global.QuizBank && typeof global.QuizBank.remapOptionRefs === "function"
                      ? global.QuizBank.remapOptionRefs(q.explanation, perm.origToDisp, { isMath: true })
                      : q.explanation;
                  return `
                    <div class="ml-q-item">
                      <div class="ml-q-head">
                        <div class="ml-q-stem">
                          <span class="ml-q-num tabular-nums" style="color:var(--purple)">${idx + 1}.</span>
                          <span>${UI.formatMathText(q.stem)}</span>
                        </div>
                        ${
                          !isKey && !prog.submitted
                            ? `<button class="btn btn-ghost btn-sm ml-check-single" data-em-rev-choice="${idx}">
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
                              <button class="${cls}" data-em-pick-choice="${idx}" data-opt="${origKey}" ${isKey ? "disabled" : ""}>
                                <span class="ml-opt-key">${dispKey}</span>
                                <span class="ml-opt-text">${UI.formatMathText(q.options[origKey])}</span>
                              </button>
                            `;
                          })
                          .join("")}
                      </div>
                      ${
                        revealed
                          ? `<div class="ml-explain-box ${picked ? (ok ? "ok" : "err") : ""}">
                               <div class="ml-explain-line">
                                 <strong>正确答案：${dispCorrect}</strong>
                                 ${picked ? (ok ? `<span class="ml-tag-ok">答对 +${q.score || 3} 分</span>` : `<span class="ml-tag-err">你选了 ${dispPicked}（0 分）</span>`) : ""}
                               </div>
                               <p>${UI.formatMathText(mappedExplanation)}</p>
                             </div>`
                          : ""
                      }
                    </div>
                  `;
                })
                .join("")}
            </div>
          </section>
        `
        : "";

    /* Section 2: Fill-ins */
    const fillHtml =
      paper.fillIns.length > 0
        ? `
          <section class="card ml-exam-section" id="em-sec-fill">
            <div class="ml-sec-head">
              <h3 class="ml-card-heading" style="margin:0;">二、填空题（共 ${paper.fillIns.length} 题，共 ${sc.maxFill} 分）</h3>
              <span class="badge badge-multiple tabular-nums">${sc.fillScore} / ${sc.maxFill} 分</span>
            </div>
            <div class="ml-fill-list">
              ${paper.fillIns
                .map((q, idx) => {
                  const userVal = prog.fills[idx] || "";
                  const revealed = isKey || prog.submitted || !!rev[`fill_${idx}`];
                  const manual = prog.fillGrades[idx];
                  const effOk = manual === true ? true : manual === false ? false : prog.submitted ? checkFillMatch(userVal, q) : null;
                  return `
                    <div class="ml-q-item">
                      <div class="ml-q-head">
                        <div class="ml-q-stem" style="white-space:pre-line;">
                          <span class="ml-q-num tabular-nums" style="color:var(--purple)">${idx + 1}.</span>
                          <span>${UI.formatMathText(q.stem)}</span>
                        </div>
                        ${
                          !isKey && !prog.submitted
                            ? `<button class="btn btn-ghost btn-sm ml-check-single" data-em-rev-fill="${idx}">
                                 ${rev[`fill_${idx}`] ? "隐藏答案" : "核对"}
                               </button>`
                            : ""
                        }
                      </div>
                      ${
                        !isKey
                          ? `<div class="ml-fill-input-row">
                               <input
                                 type="text"
                                 class="ml-fill-input"
                                 data-em-fill-inp="${idx}"
                                 placeholder="输入你的计算结果"
                                 value="${UI.escapeHtml(userVal)}"
                               />
                             </div>`
                          : ""
                      }
                      ${
                        revealed
                          ? `<div class="ml-explain-box ${effOk === true ? "ok" : effOk === false ? "err" : ""}">
                               <div class="ml-explain-line">
                                 <span><strong>参考答案：</strong>${UI.formatMathText(q.displayAnswer)}</span>
                                 ${
                                   !isKey
                                     ? `<div class="ml-self-grade-btns">
                                          <button class="btn btn-sm ${effOk === true ? "btn-primary" : "btn-secondary"}" data-em-grade-fill="${idx}" data-val="1">判对 +${q.score || 3}</button>
                                          <button class="btn btn-sm ${effOk === false ? "btn-danger-soft" : "btn-secondary"}" data-em-grade-fill="${idx}" data-val="0">判错 0</button>
                                        </div>`
                                     : ""
                                 }
                               </div>
                               <p>${UI.formatMathText(q.explanation)}</p>
                             </div>`
                          : ""
                      }
                    </div>
                  `;
                })
                .join("")}
            </div>
          </section>
        `
        : "";

    /* Section 3: Calculations (with direct video links!) */
    const calcTitlePrefix =
      paper.choices.length > 0 && paper.fillIns.length > 0
        ? "三、"
        : paper.choices.length > 0 || paper.fillIns.length > 0
        ? "二、"
        : "";
    const calcHtml = `
      <section class="card ml-exam-section" id="em-sec-calc">
        <div class="ml-sec-head">
          <h3 class="ml-card-heading" style="margin:0;">${calcTitlePrefix}计算题（共 ${paper.calcQuestions.length} 题，合计 ${sc.maxCalc} 分）</h3>
          <span class="badge badge-amber tabular-nums">${sc.calcScore} / ${sc.maxCalc} 分</span>
        </div>

        <div class="ml-calc-list">
          ${paper.calcQuestions
            .map((cq, qIdx) => {
              const revealed = isKey || prog.submitted || !!rev[`calc_${qIdx}`];
              const curScore = Number((prog.calcScores && prog.calcScores[qIdx]) || 0);
              const halfScore = Math.round(cq.score / 2);
              return `
                <article class="ml-big-q ml-calc-item">
                  <div class="ml-calc-head">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span class="badge badge-multiple">${UI.escapeHtml(cq.pillar)}</span>
                      <h4 class="ml-big-q-title">${qIdx + 1}. ${UI.formatMathText(cq.title, { plainVars: true })}（${cq.score} 分）</h4>
                    </div>
                    <span class="badge ${curScore >= cq.score * 0.8 ? "badge-dl" : "badge-neutral"} tabular-nums">
                      自评 ${curScore} / ${cq.score} 分
                    </span>
                  </div>

                  <div class="ml-example-problem">${UI.formatMathText(cq.prompt)}</div>

                  ${renderVideoChipsHtml(cq.videos)}

                  ${
                    !isKey
                      ? `<div class="ml-draft-block">
                           <textarea
                             class="essay-draft-input"
                             rows="3"
                             data-em-calc-draft="${qIdx}"
                             placeholder="草稿区：写下解题关键步骤或结果（自动保存）"
                           >${UI.escapeHtml((prog.calcDrafts && prog.calcDrafts[qIdx]) || "")}</textarea>
                           <div class="essay-controls">
                             <button class="btn btn-primary btn-sm" data-em-toggle-calc="${qIdx}">
                               ${revealed ? "收起完整解答" : "展开完整解答"}
                             </button>
                           </div>
                         </div>`
                      : ""
                  }

                  ${
                    revealed
                      ? `<div class="ml-big-ans-panel">
                           <div class="explanation-heading">完整手算推导与标准答案</div>
                           <pre class="ml-solution-pre">${UI.formatMathText(cq.fullSolution, { preservePre: true })}</pre>

                           <div class="em-calc-score-bar">
                             <span class="em-calc-score-label">本题自评给分：</span>
                             <button class="chip-btn ${curScore === 0 ? "active" : ""}" data-em-calc-score="${qIdx}" data-val="0">0 分</button>
                             <button class="chip-btn ${curScore === halfScore ? "active" : ""}" data-em-calc-score="${qIdx}" data-val="${halfScore}">${halfScore} 分</button>
                             <button class="chip-btn ${curScore === cq.score ? "active" : ""}" data-em-calc-score="${qIdx}" data-val="${cq.score}">满分 ${cq.score} 分</button>
                             <label class="custom-count-input-wrap" style="padding:3px 8px;">
                               <span>自定义</span>
                               <input
                                 type="number"
                                 class="custom-count-input tabular-nums"
                                 min="0"
                                 max="${cq.score}"
                                 value="${curScore}"
                                 data-em-calc-custom="${qIdx}"
                               />
                               <span>分</span>
                             </label>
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
        ${selectorHtml}
        ${toolbarHtml}
        ${choicesHtml}
        ${fillHtml}
        ${calcHtml}
      </div>
    `;

    bindPaperEvents(container, app, paper, options);
  }

  function bindPaperEvents(container, app, paper, options) {
    const stableOpts = Object.assign({}, options || {}, { fresh: false });
    const rerender = () => renderPapers(container, app, stableOpts);
    const rev = getRevMap(paper.id);

    container.querySelectorAll("[data-em-paper]").forEach((btn) => {
      btn.addEventListener("click", () => {
        emState.activePaperId = btn.getAttribute("data-em-paper");
        renderPapers(container, app, Object.assign({}, stableOpts, { fresh: true }));
      });
    });

    container.querySelectorAll("[data-em-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        emState.paperMode = btn.getAttribute("data-em-mode");
        rerender();
      });
    });

    container.querySelectorAll("[data-em-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = container.querySelector("#" + btn.getAttribute("data-em-jump"));
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const submitBtn = container.querySelector("#btn-em-submit");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        const prog = Storage.getEmExamProgress(paper.id);
        prog.submitted = true;
        paper.fillIns.forEach((q, idx) => {
          if (prog.fillGrades[idx] === undefined || prog.fillGrades[idx] === null) {
            prog.fillGrades[idx] = checkFillMatch(prog.fills[idx], q);
          }
        });
        persistPaper(paper, prog, true);
        const sc = computePaperScores(paper, prog);
        UI.showToast(`已交卷！客观题 ${sc.choiceScore + sc.fillScore}/${sc.maxChoice + sc.maxFill} 分，计算题请对照解答自评`);
        rerender();
      });
    }

    container.querySelector("#btn-em-reset").addEventListener("click", () => {
      if (global.confirm(`确定清空「${paper.shortTitle}」的所有作答与自评记录吗？`)) {
        Storage.resetEmExamProgress(paper.id);
        emState.paperRevealed[paper.id] = {};
        delete emState.paperChoicePerms[paper.id];
        UI.showToast("已重置本套试卷");
        rerender();
      }
    });

    container.querySelectorAll("[data-em-pick-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-em-pick-choice"));
        const opt = btn.getAttribute("data-opt");
        const prog = Storage.getEmExamProgress(paper.id);
        prog.choices[idx] = opt;
        persistPaper(paper, prog, false);
        rerender();
      });
    });

    container.querySelectorAll("[data-em-rev-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-em-rev-choice"));
        rev[`choice_${idx}`] = !rev[`choice_${idx}`];
        rerender();
      });
    });

    container.querySelectorAll("[data-em-fill-inp]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.getAttribute("data-em-fill-inp"));
        const prog = Storage.getEmExamProgress(paper.id);
        prog.fills[idx] = inp.value;
        persistPaper(paper, prog, false);
      });
    });

    container.querySelectorAll("[data-em-rev-fill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-em-rev-fill"));
        const open = !rev[`fill_${idx}`];
        rev[`fill_${idx}`] = open;
        if (open) {
          const prog = Storage.getEmExamProgress(paper.id);
          if ((prog.fillGrades[idx] === undefined || prog.fillGrades[idx] === null) && String(prog.fills[idx] || "").trim()) {
            prog.fillGrades[idx] = checkFillMatch(prog.fills[idx], paper.fillIns[idx]);
            persistPaper(paper, prog, false);
          }
        }
        rerender();
      });
    });

    container.querySelectorAll("[data-em-grade-fill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-em-grade-fill"));
        const isOk = btn.getAttribute("data-val") === "1";
        const prog = Storage.getEmExamProgress(paper.id);
        prog.fillGrades[idx] = isOk;
        persistPaper(paper, prog, false);
        rerender();
      });
    });

    container.querySelectorAll("[data-em-calc-draft]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const qIdx = Number(ta.getAttribute("data-em-calc-draft"));
        const prog = Storage.getEmExamProgress(paper.id);
        prog.calcDrafts[qIdx] = ta.value;
        persistPaper(paper, prog, false);
      });
    });

    container.querySelectorAll("[data-em-toggle-calc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.getAttribute("data-em-toggle-calc"));
        rev[`calc_${qIdx}`] = !rev[`calc_${qIdx}`];
        rerender();
      });
    });

    container.querySelectorAll("[data-em-calc-score]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.getAttribute("data-em-calc-score"));
        const val = Number(btn.getAttribute("data-val"));
        const prog = Storage.getEmExamProgress(paper.id);
        prog.calcScores[qIdx] = val;
        persistPaper(paper, prog, false);
        rerender();
      });
    });

    container.querySelectorAll("[data-em-calc-custom]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const qIdx = Number(inp.getAttribute("data-em-calc-custom"));
        const maxS = paper.calcQuestions[qIdx].score;
        const val = Math.min(maxS, Math.max(0, parseInt(inp.value, 10) || 0));
        const prog = Storage.getEmExamProgress(paper.id);
        prog.calcScores[qIdx] = val;
        persistPaper(paper, prog, false);
        rerender();
      });
    });
  }

  /* ==================== 2. 题型专项与视频教程视图 ==================== */
  function renderTopics(container, app) {
    const all = getTopics();
    const pillars = ["全部", "矩阵论", "数值分析", "数理统计"];
    const masteredCnt = all.filter((t) => Storage.isEmMastered(t.id)).length;

    const visible = all.filter((t) => {
      if (emState.topicPillar !== "全部" && t.pillar !== emState.topicPillar) return false;
      if (emState.topicOnlyUnmastered && Storage.isEmMastered(t.id)) return false;
      return true;
    });

    const barHtml = `
      <div class="card dl-glossary-bar">
        <div class="dl-glossary-bar-top">
          <div class="dl-glossary-cats">
            ${pillars
              .map((p) => {
                const cnt = p === "全部" ? all.length : all.filter((t) => t.pillar === p).length;
                const active = emState.topicPillar === p && !emState.topicOnlyUnmastered;
                return `<button class="chip-btn ${active ? "active" : ""}" data-em-tp="${p}">${p} (${cnt})</button>`;
              })
              .join("")}
            <button class="chip-btn ${emState.topicOnlyUnmastered ? "active" : ""}" id="btn-em-tp-unmastered">
              未攻克 (${all.length - masteredCnt})
            </button>
          </div>
          <span class="dl-glossary-progress tabular-nums">
            已攻克 <strong style="color:var(--purple)">${masteredCnt}</strong> / ${all.length} 题型
          </span>
        </div>
      </div>
    `;

    const cardsHtml =
      visible.length === 0
        ? `<div class="card empty-state"><h4>当前筛选下已全部攻克</h4></div>`
        : visible
            .map((t, idx) => {
              const done = Storage.isEmMastered(t.id);
              return `
                <article class="card em-topic-card ${done ? "mastered" : ""}">
                  <div class="em-topic-head">
                    <div class="em-topic-badges">
                      <span class="q-counter tabular-nums" style="color:var(--purple)">${String(idx + 1).padStart(2, "0")}</span>
                      <span class="badge badge-multiple">${UI.escapeHtml(t.pillar)}</span>
                      <span class="badge badge-amber">${UI.escapeHtml(t.examTag)}</span>
                    </div>
                    <button class="dl-master-btn ${done ? "active" : ""}" data-em-master="${t.id}">
                      ${UI.icon("check")}
                      <span>${done ? "已攻克" : "标记已掌握"}</span>
                    </button>
                  </div>

                  <h3 class="em-topic-title">${UI.formatMathText(t.title, { plainVars: true })}</h3>
                  <div class="em-topic-ref">对应考纲：${UI.escapeHtml(t.syllabusRef)}</div>

                  <pre class="em-formula-pre">${UI.formatMathText(t.mustFormula, { preservePre: true })}</pre>

                  <ol class="em-steps-list">
                    ${t.steps.map((st) => `<li>${UI.formatMathText(st)}</li>`).join("")}
                  </ol>

                  <div class="em-pitfall-box">
                    <strong>避坑提醒：</strong>${UI.formatMathText(t.pitfall)}
                  </div>

                  ${renderVideoChipsHtml(t.videos)}
                </article>
              `;
            })
            .join("");

    container.innerHTML = `
      <div class="ml-review-wrap">
        ${barHtml}
        <div class="em-topics-list">${cardsHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-em-tp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        emState.topicPillar = btn.getAttribute("data-em-tp");
        emState.topicOnlyUnmastered = false;
        renderTopics(container, app);
      });
    });

    container.querySelector("#btn-em-tp-unmastered").addEventListener("click", () => {
      emState.topicOnlyUnmastered = !emState.topicOnlyUnmastered;
      renderTopics(container, app);
    });

    container.querySelectorAll("[data-em-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Storage.toggleEmMastered(btn.getAttribute("data-em-master"));
        renderTopics(container, app);
      });
    });
  }

  /* ==================== 3. 2026-2027 考纲核心速记视图 ==================== */
  function renderSyllabus(container, app) {
    const groups = getSyllabus();
    const pillars = ["全部", "矩阵论", "数值分析", "数理统计"];
    const allItems = groups.reduce((acc, g) => acc.concat(g.items), []);
    const doneCnt = allItems.filter((it) => Storage.isEmMastered(it.id)).length;

    const visibleGroups =
      emState.syllabusPillar === "全部" ? groups : groups.filter((g) => g.pillar === emState.syllabusPillar);

    const barHtml = `
      <div class="card dl-glossary-bar">
        <div class="dl-glossary-bar-top">
          <div class="dl-glossary-cats">
            ${pillars
              .map(
                (p) =>
                  `<button class="chip-btn ${emState.syllabusPillar === p ? "active" : ""}" data-em-sp="${p}">${p}</button>`
              )
              .join("")}
          </div>
          <span class="dl-glossary-progress tabular-nums">
            考纲进度 <strong style="color:var(--purple)">${doneCnt}</strong> / ${allItems.length} 章 · 笔试请带计算器
          </span>
        </div>
      </div>
    `;

    const sectionsHtml = visibleGroups
      .map(
        (g) => `
          <section class="card ml-note-card">
            <div class="ml-sec-head">
              <h3 class="ml-card-heading" style="margin:0;">${UI.escapeHtml(g.pillar)}考试提纲</h3>
              <span class="em-topic-ref">${UI.escapeHtml(g.subtitle)}</span>
            </div>
            <div class="ml-master-grid">
              ${g.items
                .map((it) => {
                  const done = Storage.isEmMastered(it.id);
                  return `
                    <div class="ml-master-box ${done ? "em-syl-done" : ""}">
                      <div class="em-syl-head">
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                          <h4 class="ml-master-box-title">${UI.escapeHtml(it.chapter)}</h4>
                          ${it.mustFormula ? `<span class="badge badge-amber">含必背公式 ★</span>` : ""}
                        </div>
                        <button class="dl-master-btn ${done ? "active" : ""}" data-em-syl="${it.id}">
                          ${UI.icon("check")}
                          <span>${done ? "已过" : "打卡"}</span>
                        </button>
                      </div>
                      <ul class="ml-master-list">
                        ${it.points.map((pt) => `<li>${UI.formatMathText(pt)}</li>`).join("")}
                      </ul>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </section>
        `
      )
      .join("");

    container.innerHTML = `
      <div class="ml-review-wrap">
        ${barHtml}
        ${sectionsHtml}
      </div>
    `;

    container.querySelectorAll("[data-em-sp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        emState.syllabusPillar = btn.getAttribute("data-em-sp");
        renderSyllabus(container, app);
      });
    });

    container.querySelectorAll("[data-em-syl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Storage.toggleEmMastered(btn.getAttribute("data-em-syl"));
        renderSyllabus(container, app);
      });
    });
  }

  /* ==================== 4. 必背数学公式视图（手写/卷面排版） ==================== */
  function renderFormulas(container, app) {
    const all = getFormulas();
    const masteredCnt = all.filter((f) => Storage.isEmMastered(f.id)).length;
    const filters = [
      { id: "全部", label: `全部 (${all.length})` },
      { id: "考纲必背", label: `考纲打★必背 (${all.filter((f) => f.starred).length})` },
      { id: "数值分析", label: `数值分析 (${all.filter((f) => f.pillar === "数值分析").length})` },
      { id: "矩阵论", label: `矩阵论 (${all.filter((f) => f.pillar === "矩阵论").length})` },
      { id: "数理统计", label: `数理统计 (${all.filter((f) => f.pillar === "数理统计").length})` },
      { id: "未背", label: `未背 (${all.length - masteredCnt})` }
    ];

    const visible = all.filter((f) => {
      if (emState.formulaFilter === "考纲必背") return !!f.starred;
      if (emState.formulaFilter === "未背") return !Storage.isEmMastered(f.id);
      if (emState.formulaFilter !== "全部") return f.pillar === emState.formulaFilter;
      return true;
    });

    const barHtml = `
      <div class="card dl-glossary-bar">
        <div class="dl-glossary-bar-top">
          <div class="dl-glossary-cats">
            ${filters
              .map(
                (ft) =>
                  `<button class="chip-btn ${emState.formulaFilter === ft.id ? "active" : ""}" data-em-ff="${ft.id}">${ft.label}</button>`
              )
              .join("")}
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="mode-pill-toggle" role="tablist">
              <button class="${!emState.formulaMaskMode ? "active" : ""}" data-em-fmask="0">速览背诵</button>
              <button class="${emState.formulaMaskMode ? "active" : ""}" data-em-fmask="1">遮罩自测</button>
            </div>
            <span class="dl-glossary-progress tabular-nums">
              已背 <strong style="color:var(--purple)">${masteredCnt}</strong> / ${all.length}
            </span>
          </div>
        </div>
      </div>
    `;

    const cardsHtml =
      visible.length === 0
        ? `<div class="card empty-state"><h4>当前筛选下已全部掌握</h4></div>`
        : visible
            .map((f, idx) => {
              const done = Storage.isEmMastered(f.id);
              const masked = emState.formulaMaskMode && !emState.formulaRevealed[f.id];
              const rowsHtml = (f.lines || [])
                .map(
                  (ln) => `
                    <div class="em-formula-row">
                      ${ln.label ? `<span class="em-formula-row-label">${UI.escapeHtml(ln.label)}</span>` : ""}
                      <div class="m-display">${UI.renderMathBlock(ln.tex)}</div>
                    </div>
                  `
                )
                .join("");

              return `
                <article class="card em-formula-card ${f.wide ? "is-full-span" : ""} ${done ? "mastered" : ""}">
                  <div class="em-formula-card-head">
                    <div class="em-topic-badges">
                      <span class="q-counter tabular-nums" style="color:var(--purple)">${String(idx + 1).padStart(2, "0")}</span>
                      <span class="badge badge-multiple">${UI.escapeHtml(f.pillar)}</span>
                      ${f.starred ? `<span class="badge badge-amber">考纲必背 ★</span>` : ""}
                    </div>
                    <button class="dl-master-btn ${done ? "active" : ""}" data-em-fmaster="${f.id}">
                      ${UI.icon("check")}
                      <span>${done ? "已背" : "打卡"}</span>
                    </button>
                  </div>

                  <h3 class="em-formula-card-title">${UI.escapeHtml(f.title)}</h3>

                  <div class="em-formula-sheet ${masked ? "is-masked" : ""}" data-em-freveal="${f.id}">
                    ${rowsHtml}
                    ${masked ? `<div class="em-formula-mask-btn">点击核对公式</div>` : ""}
                  </div>
                </article>
              `;
            })
            .join("");

    container.innerHTML = `
      <div class="ml-review-wrap">
        ${barHtml}
        <div class="em-formula-grid">${cardsHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-em-ff]").forEach((btn) => {
      btn.addEventListener("click", () => {
        emState.formulaFilter = btn.getAttribute("data-em-ff");
        renderFormulas(container, app);
      });
    });

    container.querySelectorAll("[data-em-fmask]").forEach((btn) => {
      btn.addEventListener("click", () => {
        emState.formulaMaskMode = btn.getAttribute("data-em-fmask") === "1";
        emState.formulaRevealed = {};
        renderFormulas(container, app);
      });
    });

    container.querySelectorAll("[data-em-freveal]").forEach((box) => {
      box.addEventListener("click", () => {
        if (!emState.formulaMaskMode) return;
        const id = box.getAttribute("data-em-freveal");
        emState.formulaRevealed[id] = !emState.formulaRevealed[id];
        renderFormulas(container, app);
      });
    });

    container.querySelectorAll("[data-em-fmaster]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Storage.toggleEmMastered(btn.getAttribute("data-em-fmaster"));
        renderFormulas(container, app);
      });
    });
  }

  global.EMModule = {
    getPapers,
    getTopics,
    getSyllabus,
    getFormulas,
    renderPapers,
    renderTopics,
    renderSyllabus,
    renderFormulas
  };
})(window);
