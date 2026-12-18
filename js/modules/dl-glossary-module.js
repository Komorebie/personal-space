(function (global) {
  const Storage = global.QuizStorage;
  const UI = global.UI;

  const CATEGORIES = ["全部", "基础与优化", "视觉与CNN", "序列与NLP", "大模型与微调", "生成与多模态"];

  const glossaryState = {
    category: "全部",
    onlyUnmastered: false,
    searchQuery: "",
    mode: "browse", // "browse" | "mask" | "flashcard"
    unmaskedIds: {}, // { [id]: true } for mask mode
    deckIds: [], // shuffled term IDs for flashcard mode
    deckIdx: 0,
    flashRevealed: false,
    flashDraft: ""
  };

  function getAllTerms() {
    return (global.DL_GLOSSARY || []).slice();
  }

  function getFilteredTerms() {
    const query = glossaryState.searchQuery.trim().toLowerCase();
    return getAllTerms().filter((t) => {
      if (glossaryState.category !== "全部" && t.category !== glossaryState.category) return false;
      if (glossaryState.onlyUnmastered && Storage.isDlTermMastered(t.id)) return false;
      if (query) {
        const hay = `${t.term} ${t.fullEn} ${t.cnName} ${t.definition} ${t.examPoint}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }

  function buildFlashDeck(list) {
    const source = list.length > 0 ? list : getAllTerms();
    const unmastered = source.filter((t) => !Storage.isDlTermMastered(t.id));
    const pool = unmastered.length > 0 ? unmastered : source;
    const shuffled = global.QuizBank ? global.QuizBank.shuffleArray(pool) : pool.slice();
    glossaryState.deckIds = shuffled.map((t) => t.id);
    glossaryState.deckIdx = 0;
    glossaryState.flashRevealed = false;
    glossaryState.flashDraft = "";
  }

  function renderGlossaryModule(container, app) {
    const all = getAllTerms();
    const filtered = getFilteredTerms();
    const masteredTotal = all.filter((t) => Storage.isDlTermMastered(t.id)).length;

    const toolbarHtml = `
      <div class="card dl-glossary-bar">
        <div class="dl-glossary-bar-top">
          <div class="dl-glossary-cats">
            ${CATEGORIES.map((cat) => {
              const cnt = cat === "全部" ? all.length : all.filter((t) => t.category === cat).length;
              const active = glossaryState.category === cat && !glossaryState.onlyUnmastered;
              return `<button class="chip-btn ${active ? "active" : ""}" data-gl-cat="${UI.escapeHtml(cat)}">${UI.escapeHtml(cat)} (${cnt})</button>`;
            }).join("")}
            <button class="chip-btn ${glossaryState.onlyUnmastered ? "active" : ""}" id="btn-gl-unmastered">
              未掌握 (${all.length - masteredTotal})
            </button>
          </div>

          <div class="dl-glossary-controls">
            <div class="mode-pill-toggle" role="tablist" aria-label="切换名词学习模式">
              <button class="${glossaryState.mode === "browse" ? "active" : ""}" data-gl-mode="browse">速览背诵</button>
              <button class="${glossaryState.mode === "mask" ? "active" : ""}" data-gl-mode="mask">遮罩自测</button>
              <button class="${glossaryState.mode === "flashcard" ? "active" : ""}" data-gl-mode="flashcard">随机抽查</button>
            </div>
          </div>
        </div>

        <div class="dl-glossary-bar-foot">
          <div class="dl-glossary-progress tabular-nums">
            <span>已掌握 <strong style="color:var(--dl-accent)">${masteredTotal}</strong> / ${all.length}</span>
            ${
              glossaryState.mode !== "flashcard"
                ? `<span>·</span><span>当前显示 ${filtered.length} 项</span>`
                : ""
            }
          </div>

          ${
            glossaryState.mode !== "flashcard"
              ? `
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  ${
                    glossaryState.mode === "mask"
                      ? `<button class="btn btn-ghost btn-sm" id="btn-gl-reset-mask">全部重新遮罩</button>`
                      : ""
                  }
                  <label class="search-box">
                    ${UI.icon("search")}
                    <input type="text" id="gl-search-input" placeholder="搜索术语（如 RNN、LoRA、RAG）" value="${UI.escapeHtml(glossaryState.searchQuery)}" />
                  </label>
                </div>
              `
              : `
                <button class="btn btn-soft btn-sm" id="btn-gl-reshuffle">
                  ${UI.icon("refresh")}
                  <span>重新洗牌抽查</span>
                </button>
              `
          }
        </div>
      </div>
    `;

    let bodyHtml = "";
    if (glossaryState.mode === "flashcard") {
      bodyHtml = renderFlashcardHtml(all, filtered);
    } else {
      bodyHtml = renderCardsGridHtml(filtered);
    }

    container.innerHTML = `
      <div class="dl-glossary-wrap">
        ${toolbarHtml}
        <div id="dl-glossary-body">${bodyHtml}</div>
      </div>
    `;

    bindGlossaryEvents(container, app, all, filtered);
  }

  function renderCardsGridHtml(list) {
    if (list.length === 0) {
      return `<div class="card empty-state"><h4>没有匹配的名词条目</h4><p>试试清空搜索词或切换分类</p></div>`;
    }

    const isMask = glossaryState.mode === "mask";
    return `
      <div class="dl-glossary-grid">
        ${list
          .map((item) => {
            const mastered = Storage.isDlTermMastered(item.id);
            const revealed = !isMask || !!glossaryState.unmaskedIds[item.id];
            return `
              <article class="card dl-term-card ${mastered ? "mastered" : ""} ${isMask ? "is-maskable" : ""}" data-term-card="${item.id}">
                <div class="dl-term-head">
                  <div class="dl-term-title-group">
                    <span class="dl-term-abbr">${UI.escapeHtml(item.term)}</span>
                    <span class="badge badge-neutral">${UI.escapeHtml(item.category)}</span>
                  </div>
                  <button
                    class="dl-master-btn ${mastered ? "active" : ""}"
                    data-toggle-master="${item.id}"
                    title="${mastered ? "取消已掌握标记" : "标记已掌握"}"
                  >
                    ${UI.icon("check")}
                    <span>${mastered ? "已掌握" : "记住了"}</span>
                  </button>
                </div>

                ${
                  revealed
                    ? `
                      <div class="dl-term-names">
                        <span class="dl-term-cn">${UI.escapeHtml(item.cnName)}</span>
                        <span class="dl-term-en">${UI.escapeHtml(item.fullEn)}</span>
                      </div>
                      <p class="dl-term-def">${UI.formatRichText(item.definition)}</p>
                      <div class="dl-term-point">
                        <strong>考点：</strong>${UI.formatRichText(item.examPoint)}
                      </div>
                    `
                    : `
                      <div class="dl-term-mask-prompt" data-reveal-term="${item.id}">
                        <span>点击揭晓中英文全称与考点解析</span>
                      </div>
                    `
                }
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderFlashcardHtml(all, filtered) {
    const idMap = new Map(all.map((t) => [t.id, t]));
    if (glossaryState.deckIds.length === 0) {
      buildFlashDeck(filtered);
    }
    const deck = glossaryState.deckIds.map((id) => idMap.get(id)).filter(Boolean);
    if (deck.length === 0) {
      return `<div class="card empty-state"><h4>当前筛选条件下暂无可抽查的名词</h4></div>`;
    }

    const idx = Math.min(glossaryState.deckIdx, deck.length - 1);
    glossaryState.deckIdx = idx;
    const item = deck[idx];
    const mastered = Storage.isDlTermMastered(item.id);

    return `
      <div class="card dl-flash-card">
        <div class="dl-flash-meta">
          <span class="q-counter tabular-nums">${String(idx + 1).padStart(2, "0")} <span>/ ${deck.length}</span></span>
          <span class="badge badge-neutral">${UI.escapeHtml(item.category)}</span>
          ${mastered ? `<span class="badge badge-dl">已掌握</span>` : ""}
        </div>

        <div class="dl-flash-term">${UI.escapeHtml(item.term)}</div>

        <div class="dl-flash-input-wrap">
          <input
            type="text"
            id="dl-flash-draft"
            class="ml-fill-input"
            placeholder="先默想或输入它的中文名/核心含义，再点击揭晓核对"
            value="${UI.escapeHtml(glossaryState.flashDraft)}"
          />
        </div>

        ${
          !glossaryState.flashRevealed
            ? `
              <div class="dl-flash-actions">
                <button class="btn btn-primary" id="btn-flash-reveal">查看全称与解释</button>
              </div>
            `
            : `
              <div class="dl-flash-answer">
                <div class="dl-term-names">
                  <span class="dl-term-cn">${UI.escapeHtml(item.cnName)}</span>
                  <span class="dl-term-en">${UI.escapeHtml(item.fullEn)}</span>
                </div>
                <p class="dl-term-def">${UI.formatRichText(item.definition)}</p>
                <div class="dl-term-point">
                  <strong>考点：</strong>${UI.formatRichText(item.examPoint)}
                </div>
              </div>

              <div class="dl-flash-actions">
                <button class="btn btn-secondary" id="btn-flash-fuzzy">还不熟 · 下一张</button>
                <button class="btn btn-primary" id="btn-flash-know">
                  ${UI.icon("check")}
                  <span>记住了 · 下一张</span>
                </button>
              </div>
            `
        }

        <div class="dl-flash-nav">
          <button class="btn btn-ghost btn-sm" id="btn-flash-prev" ${idx === 0 ? "disabled" : ""}>← 上一张</button>
          <button class="btn btn-ghost btn-sm" id="btn-flash-next" ${idx >= deck.length - 1 ? "disabled" : ""}>下一张 →</button>
        </div>
      </div>
    `;
  }

  function bindGlossaryEvents(container, app, all, filtered) {
    const rerender = () => renderGlossaryModule(container, app);

    container.querySelectorAll("[data-gl-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        glossaryState.category = btn.getAttribute("data-gl-cat");
        glossaryState.onlyUnmastered = false;
        if (glossaryState.mode === "flashcard") {
          buildFlashDeck(getFilteredTerms());
        }
        rerender();
      });
    });

    const unmasteredBtn = container.querySelector("#btn-gl-unmastered");
    if (unmasteredBtn) {
      unmasteredBtn.addEventListener("click", () => {
        glossaryState.onlyUnmastered = !glossaryState.onlyUnmastered;
        if (glossaryState.mode === "flashcard") {
          buildFlashDeck(getFilteredTerms());
        }
        rerender();
      });
    }

    container.querySelectorAll("[data-gl-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-gl-mode");
        glossaryState.mode = nextMode;
        if (nextMode === "mask") {
          glossaryState.unmaskedIds = {};
        } else if (nextMode === "flashcard") {
          buildFlashDeck(getFilteredTerms());
        }
        rerender();
      });
    });

    const resetMaskBtn = container.querySelector("#btn-gl-reset-mask");
    if (resetMaskBtn) {
      resetMaskBtn.addEventListener("click", () => {
        glossaryState.unmaskedIds = {};
        rerender();
      });
    }

    const searchInput = container.querySelector("#gl-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        glossaryState.searchQuery = searchInput.value;
        const bodyEl = container.querySelector("#dl-glossary-body");
        if (bodyEl) {
          bodyEl.innerHTML = renderCardsGridHtml(getFilteredTerms());
          bindGridItemEvents(container, app);
        }
      });
    }

    const reshuffleBtn = container.querySelector("#btn-gl-reshuffle");
    if (reshuffleBtn) {
      reshuffleBtn.addEventListener("click", () => {
        buildFlashDeck(getFilteredTerms());
        UI.showToast("已重新随机洗牌（优先未掌握术语）");
        rerender();
      });
    }

    bindGridItemEvents(container, app);
    bindFlashcardEvents(container, app, all);
  }

  function bindGridItemEvents(container, app) {
    const rerender = () => renderGlossaryModule(container, app);

    container.querySelectorAll("[data-toggle-master]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-toggle-master");
        Storage.toggleDlTermMastered(id);
        rerender();
      });
    });

    if (glossaryState.mode === "mask") {
      container.querySelectorAll("[data-term-card]").forEach((card) => {
        card.addEventListener("click", () => {
          const id = card.getAttribute("data-term-card");
          glossaryState.unmaskedIds[id] = !glossaryState.unmaskedIds[id];
          rerender();
        });
      });
    }
  }

  function bindFlashcardEvents(container, app, all) {
    if (glossaryState.mode !== "flashcard") return;
    const rerender = () => renderGlossaryModule(container, app);

    const draftInput = container.querySelector("#dl-flash-draft");
    if (draftInput) {
      draftInput.addEventListener("input", () => {
        glossaryState.flashDraft = draftInput.value;
      });
      draftInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !glossaryState.flashRevealed) {
          e.preventDefault();
          glossaryState.flashRevealed = true;
          rerender();
        }
      });
    }

    const revealBtn = container.querySelector("#btn-flash-reveal");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        glossaryState.flashRevealed = true;
        rerender();
      });
    }

    const advanceCard = (markMastered) => {
      const currentId = glossaryState.deckIds[glossaryState.deckIdx];
      if (currentId && markMastered !== null) {
        Storage.setDlTermMastered(currentId, markMastered);
      }
      if (glossaryState.deckIdx < glossaryState.deckIds.length - 1) {
        glossaryState.deckIdx += 1;
        glossaryState.flashRevealed = false;
        glossaryState.flashDraft = "";
      } else {
        UI.showToast("本轮名词抽查已完成！已为你重新洗牌");
        buildFlashDeck(getFilteredTerms());
      }
      rerender();
    };

    const knowBtn = container.querySelector("#btn-flash-know");
    if (knowBtn) knowBtn.addEventListener("click", () => advanceCard(true));

    const fuzzyBtn = container.querySelector("#btn-flash-fuzzy");
    if (fuzzyBtn) fuzzyBtn.addEventListener("click", () => advanceCard(false));

    const prevBtn = container.querySelector("#btn-flash-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (glossaryState.deckIdx > 0) {
          glossaryState.deckIdx -= 1;
          glossaryState.flashRevealed = false;
          glossaryState.flashDraft = "";
          rerender();
        }
      });
    }

    const nextBtn = container.querySelector("#btn-flash-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (glossaryState.deckIdx < glossaryState.deckIds.length - 1) {
          glossaryState.deckIdx += 1;
          glossaryState.flashRevealed = false;
          glossaryState.flashDraft = "";
          rerender();
        }
      });
    }
  }

  global.DLGlossaryModule = {
    getAllTerms,
    render: renderGlossaryModule
  };
})(window);
