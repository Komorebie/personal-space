(function (global) {
  const Bank = global.QuizBank;
  const Storage = global.QuizStorage;
  const UI = global.UI;

  const PRESET_COUNTS = [20, 50];

  const dashboardState = {
    course: "all", // "all" | "ml" | "dl" | "em"
    mlSubModule: "objective", // "objective" | "notes" | "exam" (sub-modules inside 机器学习)
    dlSubModule: "objective", // "objective" | "essay" | "glossary" (sub-modules inside 深度学习与AI)
    emSubModule: "papers", // "papers" | "topics" | "syllabus" | "objective" (sub-modules inside 工程数学)
    testCount: 20,
    testStrategy: "random", // "random" | "unanswered" | "wrongFirst"
    testMode: "practice", // "practice" | "exam"
    kpView: "chapters", // "chapters" | "flat"
    searchQuery: ""
  };

  function renderDashboard(container, app) {
    const course = dashboardState.course;
    const courseQs = Bank.getAll(course);
    const stats = Bank.computeStats(courseQs, Storage);
    const allCount = Bank.allQuestions.length;
    const mlCount = Bank.getAll("ml").length;
    const dlCount = Bank.getAll("dl").length;
    const emCount = Bank.getAll("em").length;
    const lastSeqIdx = Math.min(Storage.getLastSeqIndex(course), Math.max(0, courseQs.length - 1));
    const allEssays = global.DL_SHORT_ANSWERS || [];
    const allGlossary = global.DL_GLOSSARY || [];
    const mlNotesCount = global.MLReviewModule ? global.MLReviewModule.getNotes().length : 0;
    const mlExamsCount = global.MLReviewModule ? global.MLReviewModule.getExams().length : 0;
    const emPapersCount = global.EMModule ? global.EMModule.getPapers().length : 0;
    const emFormulasCount = global.EMModule && global.EMModule.getFormulas ? global.EMModule.getFormulas().length : 0;
    const emTopicsCount = global.EMModule ? global.EMModule.getTopics().length : 0;

    const poolSize = courseQs.length;
    const effectiveCount = poolSize > 0 ? Math.min(Math.max(1, dashboardState.testCount), poolSize) : 0;

    const historyList = Storage.getState().examHistory.slice(0, 5);
    const isDlEssaySub = course === "dl" && dashboardState.dlSubModule === "essay";
    const isDlGlossarySub = course === "dl" && dashboardState.dlSubModule === "glossary";
    const isMlNotesSub = course === "ml" && dashboardState.mlSubModule === "notes";
    const isMlExamSub = course === "ml" && dashboardState.mlSubModule === "exam";
    const isEmPapersSub = course === "em" && dashboardState.emSubModule === "papers";
    const isEmFormulasSub = course === "em" && dashboardState.emSubModule === "formulas";
    const isEmTopicsSub = course === "em" && dashboardState.emSubModule === "topics";
    const isEmSyllabusSub = course === "em" && dashboardState.emSubModule === "syllabus";

    const mlSubBarHtml =
      course === "ml"
        ? `
          <div class="ml-subnav" role="tablist" aria-label="机器学习子模块切换">
            <button class="ml-subtab ${dashboardState.mlSubModule === "objective" ? "active" : ""}" data-ml-sub="objective">
              <span>客观题库</span>
              <span class="ml-subtab-meta tabular-nums">${mlCount}</span>
            </button>
            <button class="ml-subtab ${dashboardState.mlSubModule === "notes" ? "active" : ""}" data-ml-sub="notes">
              <span>知识点与例题</span>
              <span class="ml-subtab-meta tabular-nums">${mlNotesCount}章</span>
            </button>
            <button class="ml-subtab ${dashboardState.mlSubModule === "exam" ? "active" : ""}" data-ml-sub="exam">
              <span>分章模拟卷</span>
              <span class="ml-subtab-meta tabular-nums">${mlExamsCount}套</span>
            </button>
          </div>
        `
        : "";

    const dlSubBarHtml =
      course === "dl"
        ? `
          <div class="dl-subnav" role="tablist" aria-label="深度学习与AI子模块切换">
            <button class="dl-subtab ${dashboardState.dlSubModule === "objective" ? "active" : ""}" data-dl-sub="objective">
              <span>客观题库</span>
              <span class="dl-subtab-meta tabular-nums">${dlCount}</span>
            </button>
            <button class="dl-subtab ${dashboardState.dlSubModule === "essay" ? "active" : ""}" data-dl-sub="essay">
              <span>简答题专项</span>
              <span class="dl-subtab-meta tabular-nums">${allEssays.length}</span>
            </button>
            <button class="dl-subtab ${dashboardState.dlSubModule === "glossary" ? "active" : ""}" data-dl-sub="glossary">
              <span>名词解释专项</span>
              <span class="dl-subtab-meta tabular-nums">${allGlossary.length}</span>
            </button>
          </div>
        `
        : "";

    const emSubBarHtml =
      course === "em"
        ? `
          <div class="em-subnav" role="tablist" aria-label="工程数学子模块切换">
            <button class="em-subtab ${dashboardState.emSubModule === "papers" ? "active" : ""}" data-em-sub="papers">
              <span>真题卷精练</span>
              <span class="em-subtab-meta tabular-nums">${emPapersCount}套</span>
            </button>
            <button class="em-subtab ${dashboardState.emSubModule === "formulas" ? "active" : ""}" data-em-sub="formulas">
              <span>必背公式</span>
              <span class="em-subtab-meta tabular-nums">${emFormulasCount}条</span>
            </button>
            <button class="em-subtab ${dashboardState.emSubModule === "topics" ? "active" : ""}" data-em-sub="topics">
              <span>题型专项与视频</span>
              <span class="em-subtab-meta tabular-nums">${emTopicsCount}专题</span>
            </button>
            <button class="em-subtab ${dashboardState.emSubModule === "syllabus" ? "active" : ""}" data-em-sub="syllabus">
              <span>考纲核心速记</span>
              <span class="em-subtab-meta tabular-nums">3板块</span>
            </button>
            <button class="em-subtab ${dashboardState.emSubModule === "objective" ? "active" : ""}" data-em-sub="objective">
              <span>客观题刷题</span>
              <span class="em-subtab-meta tabular-nums">${emCount}</span>
            </button>
          </div>
        `
        : "";

    const headerHtml = `
      <div class="quiz-top-bar">
        <div>
          <h1 class="quiz-page-title">期末复习刷题中心</h1>
        </div>

        <div class="course-switcher" role="tablist" aria-label="切换学科题库">
          <button class="course-tab ${course === "all" ? "active" : ""}" data-course="all">
            <span>全部题库</span>
            <span class="tab-count">${allCount}</span>
          </button>
          <button class="course-tab ${course === "ml" ? "active" : ""}" data-course="ml">
            <span>机器学习</span>
            <span class="tab-count">${mlCount}+${mlExamsCount}卷</span>
          </button>
          <button class="course-tab ${course === "dl" ? "active" : ""}" data-course="dl">
            <span>深度学习与AI</span>
            <span class="tab-count">${dlCount}+${allEssays.length}</span>
          </button>
          <button class="course-tab ${course === "em" ? "active" : ""}" data-course="em">
            <span>工程数学</span>
            <span class="tab-count">${emPapersCount}卷+${emCount}</span>
          </button>
        </div>
      </div>
      ${mlSubBarHtml}
      ${dlSubBarHtml}
      ${emSubBarHtml}
    `;

    if (isDlEssaySub) {
      container.innerHTML = `${headerHtml}<div id="dl-essay-subcontainer"></div>`;
      bindTopSwitchers(container, app);
      global.EssayModule.render(container.querySelector("#dl-essay-subcontainer"), app, { embedded: true });
      return;
    }

    if (isDlGlossarySub && global.DLGlossaryModule) {
      container.innerHTML = `${headerHtml}<div id="dl-glossary-subcontainer"></div>`;
      bindTopSwitchers(container, app);
      global.DLGlossaryModule.render(container.querySelector("#dl-glossary-subcontainer"), app);
      return;
    }

    if (isMlNotesSub && global.MLReviewModule) {
      container.innerHTML = `${headerHtml}<div id="ml-review-subcontainer"></div>`;
      bindTopSwitchers(container, app);
      global.MLReviewModule.renderNotes(container.querySelector("#ml-review-subcontainer"), app, {
        onSwitchToExam: (chNum) => {
          dashboardState.mlSubModule = "exam";
          global.MLReviewModule.setActiveChapter(chNum);
          renderDashboard(container, app);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
      return;
    }

    if (isMlExamSub && global.MLReviewModule) {
      container.innerHTML = `${headerHtml}<div id="ml-review-subcontainer"></div>`;
      bindTopSwitchers(container, app);
      global.MLReviewModule.renderExam(container.querySelector("#ml-review-subcontainer"), app, {
        fresh: true,
        onSwitchToNotes: (chNum) => {
          dashboardState.mlSubModule = "notes";
          global.MLReviewModule.setActiveChapter(chNum);
          renderDashboard(container, app);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
      return;
    }

    if (isEmPapersSub && global.EMModule) {
      container.innerHTML = `${headerHtml}<div id="em-subcontainer"></div>`;
      bindTopSwitchers(container, app);
      global.EMModule.renderPapers(container.querySelector("#em-subcontainer"), app, { fresh: true });
      return;
    }

    if (isEmFormulasSub && global.EMModule) {
      container.innerHTML = `${headerHtml}<div id="em-subcontainer"></div>`;
      bindTopSwitchers(container, app);
      global.EMModule.renderFormulas(container.querySelector("#em-subcontainer"), app);
      return;
    }

    if (isEmTopicsSub && global.EMModule) {
      container.innerHTML = `${headerHtml}<div id="em-subcontainer"></div>`;
      bindTopSwitchers(container, app);
      global.EMModule.renderTopics(container.querySelector("#em-subcontainer"), app);
      return;
    }

    if (isEmSyllabusSub && global.EMModule) {
      container.innerHTML = `${headerHtml}<div id="em-subcontainer"></div>`;
      bindTopSwitchers(container, app);
      global.EMModule.renderSyllabus(container.querySelector("#em-subcontainer"), app);
      return;
    }

    container.innerHTML = `
      ${headerHtml}

      <!-- Mastery Stats Strip (with compact 1-click entries) -->
      <div class="stats-strip">
        <div class="stat-card clickable" id="stat-start-sequential" title="点击开始或继续顺序练习">
          <div class="stat-label">
            <span>刷题进度 · ${stats.progress}%</span>
            <span style="color:var(--primary);font-weight:600">${lastSeqIdx > 0 ? `续第 ${lastSeqIdx + 1} 题 →` : "顺序练习 →"}</span>
          </div>
          <div class="stat-value-row tabular-nums">
            <span class="stat-value">${stats.answered}</span>
            <span class="stat-unit">/ ${stats.total} 题</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${course === "dl" ? "dl" : ""}" style="width:${stats.progress}%"></div>
          </div>
        </div>

        <div class="stat-card clickable" id="stat-open-orig-mistakes" title="专刷两份复习指南标红的原卷高频错题">
          <div class="stat-label">
            <span>历史正确率</span>
            <span style="color:var(--amber);font-weight:600">原卷错题 (${stats.originalMistakeCount}) →</span>
          </div>
          <div class="stat-value-row tabular-nums">
            <span class="stat-value" style="color:var(--success)">${stats.answered ? stats.accuracy + "%" : "--"}</span>
            <span class="stat-unit">${stats.answered ? `对 ${stats.correct} · 错 ${stats.wrong}` : "开始首题"}</span>
          </div>
        </div>

        <div class="stat-card clickable" id="stat-open-wrong" title="进入错题本强化练习">
          <div class="stat-label">
            <span>我的错题本</span>
            <span style="color:var(--primary);font-weight:600">去消灭 →</span>
          </div>
          <div class="stat-value-row tabular-nums">
            <span class="stat-value" style="color:${stats.wrongInBook ? "var(--danger)" : "var(--text)"}">${stats.wrongInBook}</span>
            <span class="stat-unit">题</span>
          </div>
        </div>

        <div class="stat-card clickable" id="stat-open-fav" title="查看收藏题目">
          <div class="stat-label">
            <span>我的收藏夹</span>
            <span style="color:var(--primary);font-weight:600">去复习 →</span>
          </div>
          <div class="stat-value-row tabular-nums">
            <span class="stat-value" style="color:${stats.favCount ? "var(--amber)" : "var(--text)"}">${stats.favCount}</span>
            <span class="stat-unit">题</span>
          </div>
        </div>
      </div>

      <!-- Section 1: Custom Question-Count Test -->
      <section class="section-block">
        <div class="section-head">
          <div class="section-title-wrap">
            <div class="section-icon">${UI.icon("sliders")}</div>
            <h2 class="section-title">按题量进行测试</h2>
          </div>
        </div>

        <div class="card test-builder-card">
          <div class="builder-horizontal">
            <div class="builder-col">
              <span class="builder-col-label">题量</span>
              <div class="chip-row">
                ${PRESET_COUNTS.map((n) => `
                  <button class="chip-btn ${dashboardState.testCount === n ? "active" : ""}" data-preset-count="${n}">${n} 题</button>
                `).join("")}
                <label class="custom-count-input-wrap" title="输入自定义题量">
                  <span>自定义</span>
                  <input
                    type="number"
                    id="custom-count-input"
                    class="custom-count-input tabular-nums"
                    min="1"
                    max="${Math.max(1, poolSize)}"
                    value="${dashboardState.testCount}"
                  />
                  <span>题</span>
                </label>
              </div>
            </div>

            <div class="builder-divider" aria-hidden="true"></div>

            <div class="builder-col">
              <span class="builder-col-label">策略</span>
              <div class="chip-row">
                <button class="chip-btn ${dashboardState.testStrategy === "random" ? "active" : ""}" data-strategy="random">随机抽题</button>
                <button class="chip-btn ${dashboardState.testStrategy === "unanswered" ? "active" : ""}" data-strategy="unanswered">未做优先</button>
                <button class="chip-btn ${dashboardState.testStrategy === "wrongFirst" ? "active" : ""}" data-strategy="wrongFirst">错题优先</button>
              </div>
            </div>

            <div class="builder-divider" aria-hidden="true"></div>

            <div class="builder-col">
              <span class="builder-col-label">模式</span>
              <div class="chip-row">
                <button class="chip-btn ${dashboardState.testMode === "practice" ? "active" : ""}" data-test-mode="practice">练题模式</button>
                <button class="chip-btn ${dashboardState.testMode === "exam" ? "active" : ""}" data-test-mode="exam">模拟考试</button>
              </div>
            </div>

            <div class="builder-launch-col">
              <button class="btn btn-primary" id="btn-launch-custom-test" ${poolSize === 0 ? "disabled" : ""}>
                ${UI.icon("play")}
                <span>${dashboardState.testMode === "exam" ? `开始 ${effectiveCount} 题模拟考试` : `开始 ${effectiveCount} 题测试`}</span>
              </button>
            </div>
          </div>

          ${
            historyList.length > 0
              ? `
                <div class="history-strip">
                  <span class="history-strip-label">最近测验：</span>
                  ${historyList
                    .map((h) => {
                      const cls = h.score >= 85 ? "high" : h.score < 60 ? "low" : "";
                      return `<span class="history-pill tabular-nums"><span>${UI.escapeHtml(h.title)}</span><span class="history-score ${cls}">${h.score}分</span><span>(${h.correct}/${h.total})</span></span>`;
                    })
                    .join("")}
                </div>
              `
              : ""
          }
        </div>
      </section>

      <!-- Section 2: Knowledge Point Categorized Question Bank -->
      <section class="section-block">
        <div class="section-head">
          <div class="section-title-wrap">
            <div class="section-icon">${UI.icon("tag")}</div>
            <h2 class="section-title">按知识点分类题库</h2>
          </div>

          <div class="kp-toolbar">
            <div class="segmented-sm" role="tablist">
              <button class="${dashboardState.kpView === "chapters" ? "active" : ""}" data-kp-view="chapters">按章节</button>
              <button class="${dashboardState.kpView === "flat" ? "active" : ""}" data-kp-view="flat">按知识点</button>
            </div>
            <label class="search-box">
              ${UI.icon("search")}
              <input type="text" id="kp-search-input" placeholder="搜索知识点/考点" value="${UI.escapeHtml(dashboardState.searchQuery)}" />
            </label>
          </div>
        </div>

        <div id="kp-browser-content"></div>
      </section>

      <!-- Utility Backup & Reset Row -->
      <div style="display:flex;justify-content:flex-end;align-items:center;gap:8px;flex-wrap:wrap;padding-top:8px;">
        <button class="btn btn-ghost btn-sm" id="btn-export-backup">导出进度备份</button>
        <button class="btn btn-ghost btn-sm" id="btn-import-backup">导入恢复进度</button>
        <input type="file" id="input-import-backup" accept="application/json,.json" style="display:none;" />
        <button class="btn btn-ghost btn-sm" id="btn-reset-progress">清空当前科目做题记录</button>
      </div>
    `;

    renderKnowledgeBrowser(container.querySelector("#kp-browser-content"), app);
    bindDashboardEvents(container, app, { course, courseQs, lastSeqIdx, stats, effectiveCount });
  }

  function renderKnowledgeBrowser(targetEl, app) {
    const course = dashboardState.course;
    const query = dashboardState.searchQuery.trim().toLowerCase();

    // If user typed a search query, also compute directly matching questions
    let searchBannerHtml = "";
    if (query) {
      const matchedQs = Bank.getAll(course).filter(
        (q) =>
          q.knowledgeGroup.toLowerCase().includes(query) ||
          q.topic.toLowerCase().includes(query) ||
          q.chapterTitle.toLowerCase().includes(query) ||
          q.stem.toLowerCase().includes(query)
      );
      if (matchedQs.length > 0) {
        searchBannerHtml = `
          <div class="card" style="padding:14px 18px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:var(--primary-soft);border-color:var(--primary-border);">
            <div style="font-size:13.5px;color:var(--text);">
              关键词「<strong>${UI.escapeHtml(dashboardState.searchQuery.trim())}</strong>」共检索到 <strong class="tabular-nums" style="color:var(--primary)">${matchedQs.length}</strong> 道相关试题
            </div>
            <button class="btn btn-primary btn-sm" id="btn-practice-search-match">立即刷这 ${matchedQs.length} 道相关题</button>
          </div>
        `;
      }
    }

    if (dashboardState.kpView === "chapters") {
      let chapters = Bank.getChapters(course);
      if (query) {
        chapters = chapters.filter(
          (ch) =>
            ch.chapterTitle.toLowerCase().includes(query) ||
            ch.weekLabel.toLowerCase().includes(query) ||
            ch.groups.some(
              (g) =>
                g.name.toLowerCase().includes(query) ||
                g.topics.some((t) => t.toLowerCase().includes(query))
            )
        );
      }

      if (chapters.length === 0) {
        targetEl.innerHTML = `${searchBannerHtml}<div class="card empty-state"><h4>未找到匹配的章节或知识点</h4><p>试试更换关键词，例如：KNN、正则化、决策树、CNN、微调、RAG</p></div>`;
      } else {
        targetEl.innerHTML = `
          ${searchBannerHtml}
          <div class="chapters-grid">
            ${chapters
              .map((ch) => {
                const st = Bank.computeStats(ch.questions, Storage);
                return `
                  <div class="chapter-card chapter-card-compact" data-practice-chapter="${ch.chapterId}">
                    <div class="chapter-head">
                      <h3 class="chapter-title">${UI.escapeHtml(ch.chapterTitle)}</h3>
                      <span class="btn btn-soft btn-sm">刷题</span>
                    </div>

                    <div class="chapter-progress-row tabular-nums">
                      <span>已刷 ${st.answered}/${st.total}</span>
                      <div class="progress-track">
                        <div class="progress-fill ${ch.course === "dl" ? "dl" : ""}" style="width:${st.progress}%"></div>
                      </div>
                      <span>${st.answered ? `${st.accuracy}%` : "未开始"}</span>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        `;
      }
    } else {
      let groups = Bank.getKnowledgeGroups(course);
      if (query) {
        groups = groups.filter(
          (g) =>
            g.name.toLowerCase().includes(query) ||
            g.chapterTitle.toLowerCase().includes(query) ||
            g.topics.some((t) => t.toLowerCase().includes(query))
        );
      }

      if (groups.length === 0) {
        targetEl.innerHTML = `${searchBannerHtml}<div class="card empty-state"><h4>未找到匹配的知识点分组</h4><p>请清空搜索框或尝试其他关键词</p></div>`;
      } else {
        targetEl.innerHTML = `
          ${searchBannerHtml}
          <div class="kp-flat-grid">
            ${groups
              .map((g) => {
                const gst = Bank.computeStats(g.questions, Storage);
                return `
                  <button class="kp-flat-card" data-practice-group="${UI.escapeHtml(g.id)}">
                    <div class="kp-flat-title">${UI.escapeHtml(g.name)}</div>
                    <div class="progress-track" style="height:4px;margin-top:4px;">
                      <div class="progress-fill ${g.course === "dl" ? "dl" : ""}" style="width:${gst.progress}%"></div>
                    </div>
                    <div class="kp-flat-foot tabular-nums">
                      <span>已刷 ${gst.answered}/${gst.total}</span>
                      <span style="color:${gst.answered && gst.accuracy >= 80 ? "var(--success)" : "var(--text-muted)"};font-weight:600;">
                        ${gst.answered ? `${gst.accuracy}%` : "刷题 →"}
                      </span>
                    </div>
                  </button>
                `;
              })
              .join("")}
          </div>
        `;
      }
    }

    // Bind search quick-practice button
    const searchBtn = targetEl.querySelector("#btn-practice-search-match");
    if (searchBtn) {
      searchBtn.addEventListener("click", () => {
        const matchedQs = Bank.getAll(course).filter(
          (q) =>
            q.knowledgeGroup.toLowerCase().includes(query) ||
            q.topic.toLowerCase().includes(query) ||
            q.chapterTitle.toLowerCase().includes(query) ||
            q.stem.toLowerCase().includes(query)
        );
        app.startQuizSession({
          title: `关键词专项 · ${dashboardState.searchQuery.trim()}`,
          course,
          mode: "practice",
          restoreHistory: true,
          questions: matchedQs
        });
      });
    }

    // Bind chapter & group launch buttons
    const chaptersMap = new Map(Bank.getChapters(course).map((c) => [c.chapterId, c]));
    const groupsMap = new Map(Bank.getKnowledgeGroups(course).map((g) => [g.id, g]));

    targetEl.querySelectorAll("[data-practice-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = chaptersMap.get(btn.getAttribute("data-practice-chapter"));
        if (!ch) return;
        app.startQuizSession({
          title: `章节专项 · ${ch.chapterTitle}`,
          course: ch.course,
          mode: "practice",
          restoreHistory: true,
          questions: ch.questions
        });
      });
    });

    targetEl.querySelectorAll("[data-practice-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const grp = groupsMap.get(btn.getAttribute("data-practice-group"));
        if (!grp) return;
        app.startQuizSession({
          title: `知识点专项 · ${grp.name}`,
          course: grp.course,
          mode: "practice",
          restoreHistory: true,
          questions: grp.questions
        });
      });
    });
  }

  function bindTopSwitchers(container, app) {
    container.querySelectorAll(".course-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-course");
        dashboardState.course = target;
        if (target !== "dl") {
          dashboardState.dlSubModule = "objective";
        }
        if (target !== "ml") {
          dashboardState.mlSubModule = "objective";
        }
        renderDashboard(container, app);
      });
    });

    container.querySelectorAll("[data-ml-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dashboardState.mlSubModule = btn.getAttribute("data-ml-sub");
        renderDashboard(container, app);
      });
    });

    container.querySelectorAll("[data-dl-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dashboardState.dlSubModule = btn.getAttribute("data-dl-sub");
        renderDashboard(container, app);
      });
    });

    container.querySelectorAll("[data-em-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dashboardState.emSubModule = btn.getAttribute("data-em-sub");
        renderDashboard(container, app);
      });
    });
  }

  function bindDashboardEvents(container, app, ctx) {
    bindTopSwitchers(container, app);

    // Compact stat-card shortcuts (Sequential, Original Mistakes, Wrong Book, Favorites)
    container.querySelector("#stat-start-sequential").addEventListener("click", () => {
      app.startQuizSession({
        title: `顺序练习 · ${Bank.COURSES[ctx.course].name}`,
        course: ctx.course,
        mode: "practice",
        isSequential: true,
        restoreHistory: true,
        startIndex: ctx.lastSeqIdx,
        questions: ctx.courseQs
      });
    });

    container.querySelector("#stat-open-orig-mistakes").addEventListener("click", () => {
      const origQs = Bank.getOriginalMistakes(ctx.course);
      if (origQs.length === 0) {
        UI.showToast("当前科目暂无历史错题记录");
        return;
      }
      app.startQuizSession({
        title: `原卷高频错题突击（${Bank.COURSES[ctx.course].shortName}）`,
        course: ctx.course,
        mode: "practice",
        restoreHistory: true,
        questions: origQs
      });
    });

    container.querySelector("#stat-open-wrong").addEventListener("click", () => {
      const wrongSet = new Set(Storage.getState().wrongBook);
      const qs = ctx.courseQs.filter((q) => wrongSet.has(q.id));
      if (qs.length === 0) {
        UI.showToast("当前科目错题本为空，继续保持！");
        return;
      }
      app.startQuizSession({
        title: `我的错题本（${Bank.COURSES[ctx.course].shortName}）`,
        course: ctx.course,
        mode: "practice",
        isWrongBook: true,
        questions: qs
      });
    });

    container.querySelector("#stat-open-fav").addEventListener("click", () => {
      const favSet = new Set(Storage.getState().favorites);
      const qs = ctx.courseQs.filter((q) => favSet.has(q.id));
      if (qs.length === 0) {
        UI.showToast("还没有收藏的题目，刷题时点击右上角星标即可收藏");
        return;
      }
      app.startQuizSession({
        title: `我的收藏夹（${Bank.COURSES[ctx.course].shortName}）`,
        course: ctx.course,
        mode: "practice",
        restoreHistory: true,
        questions: qs
      });
    });

    // Custom test preset count chips
    container.querySelectorAll("[data-preset-count]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dashboardState.testCount = Number(btn.getAttribute("data-preset-count"));
        renderDashboard(container, app);
      });
    });

    const countInput = container.querySelector("#custom-count-input");
    if (countInput) {
      countInput.addEventListener("change", () => {
        const val = parseInt(countInput.value, 10);
        if (!isNaN(val) && val >= 1) {
          dashboardState.testCount = Math.min(val, Bank.allQuestions.length);
        }
        renderDashboard(container, app);
      });
    }

    container.querySelectorAll("[data-strategy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dashboardState.testStrategy = btn.getAttribute("data-strategy");
        renderDashboard(container, app);
      });
    });

    container.querySelectorAll("[data-test-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dashboardState.testMode = btn.getAttribute("data-test-mode");
        renderDashboard(container, app);
      });
    });

    // Launch Custom Test
    const launchBtn = container.querySelector("#btn-launch-custom-test");
    if (launchBtn) {
      launchBtn.addEventListener("click", () => {
        const testConfig = {
          course: dashboardState.course,
          count: dashboardState.testCount,
          typeFilter: "all",
          strategy: dashboardState.testStrategy
        };
        const built = Bank.buildCustomTest(testConfig, Storage);
        if (built.questions.length === 0) return;

        const modeLabel = dashboardState.testMode === "exam" ? "模拟考试" : "随堂测试";
        app.startQuizSession({
          title: `${modeLabel} · ${built.questions.length} 题（${Bank.COURSES[ctx.course].shortName}）`,
          course: ctx.course,
          mode: dashboardState.testMode,
          isCustomTest: true,
          testConfig,
          questions: built.questions
        });
      });
    }

    // Knowledge Point view toggle & search
    container.querySelectorAll("[data-kp-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dashboardState.kpView = btn.getAttribute("data-kp-view");
        renderDashboard(container, app);
      });
    });

    const searchInput = container.querySelector("#kp-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        dashboardState.searchQuery = searchInput.value;
        renderKnowledgeBrowser(container.querySelector("#kp-browser-content"), app);
      });
    }

    // Export & Import Backup JSON
    container.querySelector("#btn-export-backup").addEventListener("click", () => {
      const json = Storage.exportBackupJson();
      const blob = new Blob([json], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `exam-progress-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      UI.showToast("已导出刷题进度备份文件");
    });

    const importInput = container.querySelector("#input-import-backup");
    container.querySelector("#btn-import-backup").addEventListener("click", () => {
      importInput.value = "";
      importInput.click();
    });
    importInput.addEventListener("change", () => {
      const file = importInput.files && importInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          Storage.importBackupJson(String(reader.result || ""));
          UI.showToast("刷题历史记录已成功恢复！");
          renderDashboard(container, app);
        } catch (err) {
          UI.showToast("导入失败：请选择有效的 JSON 备份文件");
        }
      };
      reader.readAsText(file, "utf-8");
    });

    // Reset progress
    container.querySelector("#btn-reset-progress").addEventListener("click", () => {
      const label = Bank.COURSES[ctx.course].name;
      if (global.confirm(`确定要清空「${label}」的做题进度与错题本吗？（收藏夹将保留）`)) {
        Storage.resetProgress(ctx.course, Bank.allQuestions);
        UI.showToast(`已清空「${label}」做题记录`);
        renderDashboard(container, app);
      }
    });
  }

  global.QuizHomeModule = {
    render: renderDashboard,
    getCourse: () => dashboardState.course,
    setCourse: (c) => {
      dashboardState.course = c;
    },
    setDlSubModule: (sub) => {
      dashboardState.course = "dl";
      dashboardState.dlSubModule = sub || "objective";
    },
    setMlSubModule: (sub, chapterNum) => {
      dashboardState.course = "ml";
      dashboardState.mlSubModule = sub || "objective";
      if (chapterNum && global.MLReviewModule) {
        global.MLReviewModule.setActiveChapter(chapterNum);
      }
    }
  };
})(window);
