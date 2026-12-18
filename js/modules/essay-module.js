(function (global) {
  const Storage = global.QuizStorage;
  const UI = global.UI;

  const essayState = {
    filter: "all", // "all" | "prototype" | "bank" | "mock" | "exam3"
    studyMode: "selfTest", // "selfTest" | "recite"
    examSetIds: [],
    revealedTips: {}, // { [id]: true }
    revealedAnswers: {} // { [id]: true }
  };

  function getAllEssays() {
    return (global.DL_SHORT_ANSWERS || []).slice();
  }

  function pickMockExam3() {
    const all = getAllEssays();
    const prototypes = all.filter((e) => e.category === "prototype");
    const others = all.filter((e) => e.category !== "prototype");
    // Draw 1 prototype + 2 from distinct chapters among others (or pure random balanced 3)
    const shuffledProto = global.QuizBank.shuffleArray(prototypes);
    const shuffledOthers = global.QuizBank.shuffleArray(others);
    const picked = [];
    if (shuffledProto.length) picked.push(shuffledProto[0]);
    const usedChapters = new Set(picked.map((x) => x.chapterNum));
    for (const item of shuffledOthers) {
      if (picked.length >= 3) break;
      if (!usedChapters.has(item.chapterNum)) {
        picked.push(item);
        usedChapters.add(item.chapterNum);
      }
    }
    for (const item of shuffledOthers) {
      if (picked.length >= 3) break;
      if (!picked.includes(item)) picked.push(item);
    }
    return picked.map((x) => x.id);
  }

  function getVisibleEssays() {
    const all = getAllEssays();
    if (essayState.filter === "exam3") {
      if (essayState.examSetIds.length !== 3) {
        essayState.examSetIds = pickMockExam3();
      }
      const idMap = new Map(all.map((e) => [e.id, e]));
      return essayState.examSetIds.map((id) => idMap.get(id)).filter(Boolean);
    }
    if (essayState.filter === "all") return all;
    return all.filter((e) => e.category === essayState.filter);
  }

  function renderEssayModule(container, app, options) {
    const embedded = !!(options && options.embedded);
    if (options && options.filter) {
      essayState.filter = options.filter;
      if (options.filter === "exam3" && options.fresh) {
        essayState.examSetIds = pickMockExam3();
        essayState.studyMode = "selfTest";
        essayState.revealedTips = {};
        essayState.revealedAnswers = {};
      }
    }

    const all = getAllEssays();
    const list = getVisibleEssays();
    const counts = {
      all: all.length,
      prototype: all.filter((e) => e.category === "prototype").length,
      bank: all.filter((e) => e.category === "bank").length,
      mock: all.filter((e) => e.category === "mock").length
    };

    const cardsHtml = list
      .map((item, idx) => {
        const prog = Storage.getEssayProgress(item.id);
        const isRecite = essayState.studyMode === "recite";
        const tipVisible = isRecite || !!essayState.revealedTips[item.id] || !!essayState.revealedAnswers[item.id];
        const ansVisible = isRecite || !!essayState.revealedAnswers[item.id];
        const catBadgeCls =
          item.category === "prototype"
            ? "badge-amber"
            : item.category === "bank"
            ? "badge-ml"
            : "badge-multiple";

        return `
          <article class="card essay-card" data-essay-id="${item.id}">
            <div class="essay-card-head">
              <div class="essay-badges">
                <span class="q-counter tabular-nums">${String(idx + 1).padStart(2, "0")}</span>
                <span class="badge ${catBadgeCls}">${UI.escapeHtml(item.categoryLabel)}</span>
                <span class="badge badge-neutral">${UI.escapeHtml(item.chapterTitle)}</span>
                <span class="badge badge-neutral tabular-nums">${item.scorePoints} 分</span>
              </div>
            </div>

            <h3 class="essay-title">${UI.escapeHtml(item.title)}</h3>
            <p class="essay-question">${UI.formatRichText(item.question)}</p>

            ${
              !isRecite
                ? `
                  <div class="essay-draft-wrap">
                    <textarea
                      class="essay-draft-input"
                      rows="3"
                      data-draft-for="${item.id}"
                      placeholder="先试着在这里列出你的答题要点 / 关键词框架（自动保存），再展开参考答案核对……"
                    >${UI.escapeHtml(prog.draft || "")}</textarea>
                  </div>
                `
                : ""
            }

            ${
              !isRecite
                ? `
                  <div class="essay-controls">
                    <button class="btn btn-soft btn-sm" data-toggle-tip="${item.id}">
                      <span>${tipVisible && !ansVisible ? "隐藏背诵口诀" : "提示：先看背诵口诀"}</span>
                    </button>
                    <button class="btn btn-primary btn-sm" data-toggle-ans="${item.id}">
                      <span>${ansVisible ? "收起参考答案" : "展开参考答案"}</span>
                    </button>
                  </div>
                `
                : ""
            }

            ${
              tipVisible
                ? `
                  <div class="essay-hook-box">
                    <div class="essay-hook-label">记忆口诀 / 答题骨架</div>
                    <div class="essay-hook-text">${UI.formatRichText(item.memoryHook)}</div>
                  </div>
                `
                : ""
            }

            ${
              ansVisible
                ? `
                  <div class="essay-answer-panel">
                    ${
                      item.flowDiagram
                        ? `
                          <div class="essay-flow-wrap">
                            <div class="explanation-heading">核心流程图（考场可画图拿高分）</div>
                            <pre class="essay-flow-pre">${UI.escapeHtml(item.flowDiagram)}</pre>
                          </div>
                        `
                        : ""
                    }

                    <div class="essay-full-details">
                      <div class="explanation-heading" style="padding:11px 15px;margin:0;background:var(--primary-soft);color:var(--primary);">参考答案</div>
                      <div class="essay-full-prose">${UI.formatRichText(item.standardAnswer)}</div>
                    </div>
                  </div>
                `
                : ""
            }
          </article>
        `;
      })
      .join("");

    const topBarHtml = embedded
      ? ""
      : `
      <div class="session-topbar">
        <div class="session-topbar-left">
          <button class="btn btn-secondary btn-sm" id="btn-essay-back">
            ${UI.icon("arrowLeft")}
            <span>返回题库大厅</span>
          </button>
          <span class="session-title-text">深度学习实践 · 简答题专项冲刺（每题 10 分）</span>
        </div>
      </div>
    `;

    container.innerHTML = `
      ${topBarHtml}

      <div class="essay-summary-bar card">
        <div class="essay-bar-top">
          <div class="essay-filter-tabs">
            <button class="chip-btn ${essayState.filter === "all" ? "active" : ""}" data-essay-filter="all">全部简答 (${counts.all})</button>
            <button class="chip-btn ${essayState.filter === "prototype" ? "active" : ""}" data-essay-filter="prototype">考纲真题原型 (${counts.prototype})</button>
            <button class="chip-btn ${essayState.filter === "bank" ? "active" : ""}" data-essay-filter="bank">原题库简答 (${counts.bank})</button>
            <button class="chip-btn ${essayState.filter === "mock" ? "active" : ""}" data-essay-filter="mock">各章押题模拟 (${counts.mock})</button>
            ${
              essayState.filter === "exam3"
                ? `<button class="chip-btn active" data-essay-filter="exam3">当前模拟卷（3 题 · 30 分）</button>`
                : ""
            }
          </div>

          <div class="essay-bar-actions">
            <div class="mode-pill-toggle" role="tablist" aria-label="切换自测或速背模式">
              <button class="${essayState.studyMode === "selfTest" ? "active" : ""}" data-essay-mode="selfTest">自测模式</button>
              <button class="${essayState.studyMode === "recite" ? "active" : ""}" data-essay-mode="recite">考前速背</button>
            </div>
            <button class="btn btn-primary btn-sm" id="btn-essay-draw3">
              ${UI.icon("refresh")}
              <span>抽 3 题模拟考 (30分)</span>
            </button>
          </div>
        </div>
      </div>

      <div class="essay-list">
        ${cardsHtml}
      </div>
    `;

    bindEssayEvents(container, app, all, embedded);
  }

  function bindEssayEvents(container, app, allEssays, embedded) {
    const rerender = () => renderEssayModule(container, app, { embedded });

    const backBtn = container.querySelector("#btn-essay-back");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        app.exitQuizSession();
      });
    }

    container.querySelectorAll("[data-essay-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        essayState.studyMode = btn.getAttribute("data-essay-mode");
        rerender();
      });
    });

    container.querySelectorAll("[data-essay-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        essayState.filter = btn.getAttribute("data-essay-filter");
        rerender();
      });
    });

    container.querySelector("#btn-essay-draw3").addEventListener("click", () => {
      essayState.filter = "exam3";
      essayState.examSetIds = pickMockExam3();
      essayState.studyMode = "selfTest";
      essayState.revealedTips = {};
      essayState.revealedAnswers = {};
      UI.showToast("已按考纲结构随机抽取 3 道简答题（共 30 分）");
      rerender();
    });

    container.querySelectorAll("[data-draft-for]").forEach((ta) => {
      ta.addEventListener("input", () => {
        Storage.saveEssayProgress(ta.getAttribute("data-draft-for"), { draft: ta.value });
      });
    });

    container.querySelectorAll("[data-toggle-tip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-tip");
        essayState.revealedTips[id] = !essayState.revealedTips[id];
        rerender();
      });
    });

    container.querySelectorAll("[data-toggle-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-ans");
        essayState.revealedAnswers[id] = !essayState.revealedAnswers[id];
        if (essayState.revealedAnswers[id]) essayState.revealedTips[id] = true;
        rerender();
      });
    });
  }

  global.EssayModule = {
    render: renderEssayModule
  };
})(window);
