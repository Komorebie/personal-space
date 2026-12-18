(function (global) {
  function renderHomeModule(container, app) {
    const config = global.SITE_CONFIG;
    const stats = global.QuizBank.computeStats(global.QuizBank.allQuestions, global.QuizStorage);

    const cardsHtml = config.modules
      .filter((m) => m.id !== "home")
      .map((m) => {
        const isActive = m.status === "active";
        return `
          <div class="module-card ${isActive ? "is-active" : "is-planned"}" data-go-module="${m.id}">
            <div class="module-card-head">
              <div class="module-icon-box">${global.UI.icon(m.icon)}</div>
              <span class="badge ${isActive ? "badge-ml" : "badge-neutral"}">${global.UI.escapeHtml(m.badge)}</span>
            </div>
            <div>
              <h3>${global.UI.escapeHtml(m.name)}</h3>
              <p>${global.UI.escapeHtml(m.description)}</p>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:700;color:${isActive ? "var(--primary)" : "var(--text-muted)"};padding-top:4px;">
              <span>${isActive ? "立即进入模块" : "后续迭代扩展"}</span>
              ${isActive ? global.UI.icon("arrowRight") : ""}
            </div>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <section class="home-hero">
        <div>
          <div class="home-hero-eyebrow">${global.UI.escapeHtml(config.semester)} · 模块化个人网站</div>
          <h1>欢迎来到我的个人空间</h1>
          <p>当前已上线第一期核心模块「期末复习答题」，完整收录机器学习、深度学习与人工智能、以及工程数学（东华往年真题卷、2026考纲、计算题 B站/YouTube 视频精讲与题库）。后续将陆续拓展学习笔记、项目作品与个人简介模块。</p>
        </div>
        <button class="home-hero-cta" id="home-enter-exam">
          <span>进入期末复习刷题</span>
          ${global.UI.icon("arrowRight")}
        </button>
      </section>

      <div class="stats-strip" style="margin-bottom:24px;">
        <div class="stat-card">
          <div class="stat-label"><span>双科总复习进度</span><span class="tabular-nums">${stats.progress}%</span></div>
          <div class="stat-value-row tabular-nums">
            <span class="stat-value">${stats.answered}</span>
            <span class="stat-unit">/ ${stats.total} 题已刷</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${stats.progress}%"></div></div>
        </div>
        <div class="stat-card">
          <div class="stat-label"><span>历史综合正确率</span></div>
          <div class="stat-value-row tabular-nums">
            <span class="stat-value" style="color:var(--success)">${stats.answered ? stats.accuracy + "%" : "--"}</span>
            <span class="stat-unit">${stats.answered ? `对 ${stats.correct} 题` : "尚未作答"}</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-label"><span>待攻克错题本</span></div>
          <div class="stat-value-row tabular-nums">
            <span class="stat-value" style="color:var(--danger)">${stats.wrongInBook}</span>
            <span class="stat-unit">题</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-label"><span>已上线 / 规划模块</span></div>
          <div class="stat-value-row tabular-nums">
            <span class="stat-value">1</span>
            <span class="stat-unit">/ ${config.modules.length - 1} 个模块</span>
          </div>
        </div>
      </div>

      <div class="section-block">
        <div class="section-head">
          <div class="section-title-wrap">
            <div class="section-icon">${global.UI.icon("grid")}</div>
            <div>
              <h2 class="section-title">网站功能模块</h2>
              <div class="section-desc">采用模块化架构，后续可随时独立接入新板块</div>
            </div>
          </div>
        </div>
        <div class="modules-grid">
          ${cardsHtml}
        </div>
      </div>
    `;

    container.querySelector("#home-enter-exam").addEventListener("click", () => {
      app.navigate("exam");
    });

    container.querySelectorAll("[data-go-module]").forEach((el) => {
      el.addEventListener("click", () => {
        app.navigate(el.getAttribute("data-go-module"));
      });
    });
  }

  function renderPlannedModule(container, moduleMeta, app) {
    container.innerHTML = `
      <div class="card planned-page">
        <div class="planned-icon">${global.UI.icon(moduleMeta.icon)}</div>
        <h2>「${global.UI.escapeHtml(moduleMeta.name)}」模块规划中</h2>
        <p>${global.UI.escapeHtml(moduleMeta.description)}<br/>当前优先完善「期末复习答题」模块，待审核定稿后即可按相同架构快速扩展此板块。</p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" id="planned-go-exam">返回期末复习模块</button>
          <button class="btn btn-secondary" id="planned-go-home">查看网站总览</button>
        </div>
      </div>
    `;
    container.querySelector("#planned-go-exam").addEventListener("click", () => app.navigate("exam"));
    container.querySelector("#planned-go-home").addEventListener("click", () => app.navigate("home"));
  }

  global.HomeModule = {
    render: renderHomeModule,
    renderPlanned: renderPlannedModule
  };
})(window);
