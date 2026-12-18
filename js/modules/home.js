(function (global) {
  function renderHomeModule(container, app) {
    const config = global.SITE_CONFIG;
    const isOwner = typeof app.isOwner === "function" ? app.isOwner() : false;
    const stats = isOwner
      ? global.QuizBank.computeStats(global.QuizBank.allQuestions, global.QuizStorage)
      : null;

    const cardsHtml = config.modules
      .filter((m) => m.id !== "home")
      .map((m) => {
        const allowed = typeof app.canAccessModule === "function" ? app.canAccessModule(m.id) : true;
        const isActive = m.status === "active";
        const cardCls = !allowed
          ? "is-restricted"
          : isActive
          ? "is-active"
          : "is-planned";
        const badgeText = !allowed ? "仅本人开放" : m.badge;
        const badgeCls = !allowed ? "badge-amber" : isActive ? "badge-ml" : "badge-neutral";
        const footText = !allowed
          ? "需验证本人身份"
          : isActive
          ? "立即进入模块"
          : "后续迭代扩展";
        const footColor = !allowed
          ? "var(--amber)"
          : isActive
          ? "var(--primary)"
          : "var(--text-muted)";

        return `
          <div class="module-card ${cardCls}" data-go-module="${m.id}">
            <div class="module-card-head">
              <div class="module-icon-box">${global.UI.icon(!allowed ? "lock" : m.icon)}</div>
              <span class="badge ${badgeCls}">${global.UI.escapeHtml(badgeText)}</span>
            </div>
            <div>
              <h3>${global.UI.escapeHtml(m.name)}</h3>
              <p>${global.UI.escapeHtml(!allowed ? "该模块当前对游客关闭，请验证本人身份后访问。" : m.description)}</p>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:700;color:${footColor};padding-top:4px;">
              <span>${footText}</span>
              ${!allowed ? global.UI.icon("lock") : isActive ? global.UI.icon("arrowRight") : ""}
            </div>
          </div>
        `;
      })
      .join("");

    const statsHtml = isOwner
      ? `
        <div class="stats-strip" style="margin-bottom:24px;">
          <div class="stat-card">
            <div class="stat-label"><span>三科总复习进度</span><span class="tabular-nums">${stats.progress}%</span></div>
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
      `
      : "";

    container.innerHTML = `
      <section class="home-hero">
        <div>
          <div class="home-hero-eyebrow">${global.UI.escapeHtml(config.semester)} · 模块化个人网站</div>
          <h1>欢迎来到我的个人空间</h1>
          <p>${
            isOwner
              ? "当前已上线第一期核心模块「期末复习答题」，完整收录机器学习、深度学习与人工智能、以及工程数学（东华往年真题卷、2026考纲、计算题 B站/YouTube 视频精讲与题库）。后续将陆续拓展学习笔记、项目作品与个人简介模块。"
              : "这里是我的模块化个人主页，正在陆续建设学习笔记、项目作品与个人简介等公开模块。当前你正以游客身份浏览。"
          }</p>
        </div>
        ${
          isOwner
            ? `
              <button class="home-hero-cta" id="home-enter-exam">
                <span>进入期末复习刷题</span>
                ${global.UI.icon("arrowRight")}
              </button>
            `
            : `
              <button class="home-hero-cta" id="home-owner-login">
                ${global.UI.icon("lock")}
                <span>本人验证解锁</span>
              </button>
            `
        }
      </section>

      ${statsHtml}

      <div class="section-block">
        <div class="section-head">
          <div class="section-title-wrap">
            <div class="section-icon">${global.UI.icon("grid")}</div>
            <div>
              <h2 class="section-title">网站功能模块</h2>
              <div class="section-desc">采用模块化架构与独立权限管理，后续可按需开放或限定模块访问</div>
            </div>
          </div>
        </div>
        <div class="modules-grid">
          ${cardsHtml}
        </div>
      </div>
    `;

    const examBtn = container.querySelector("#home-enter-exam");
    if (examBtn) {
      examBtn.addEventListener("click", () => {
        app.navigate("exam");
      });
    }

    const ownerBtn = container.querySelector("#home-owner-login");
    if (ownerBtn) {
      ownerBtn.addEventListener("click", () => {
        app.requestOwnerAuth("exam");
      });
    }

    container.querySelectorAll("[data-go-module]").forEach((el) => {
      el.addEventListener("click", () => {
        app.navigate(el.getAttribute("data-go-module"));
      });
    });
  }

  function renderPlannedModule(container, moduleMeta, app) {
    const isOwner = typeof app.isOwner === "function" ? app.isOwner() : false;
    container.innerHTML = `
      <div class="card planned-page">
        <div class="planned-icon">${global.UI.icon(moduleMeta.icon)}</div>
        <h2>「${global.UI.escapeHtml(moduleMeta.name)}」模块规划中</h2>
        <p>${global.UI.escapeHtml(moduleMeta.description)}<br/>模块内容正在持续搭建中，敬请期待。</p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          ${isOwner ? `<button class="btn btn-primary" id="planned-go-exam">返回期末复习模块</button>` : ""}
          <button class="btn ${isOwner ? "btn-secondary" : "btn-primary"}" id="planned-go-home">返回主页概览</button>
        </div>
      </div>
    `;
    const examBtn = container.querySelector("#planned-go-exam");
    if (examBtn) examBtn.addEventListener("click", () => app.navigate("exam"));
    container.querySelector("#planned-go-home").addEventListener("click", () => app.navigate("home"));
  }

  function renderRestrictedModule(container, moduleMeta, app) {
    container.innerHTML = `
      <div class="card planned-page">
        <div class="planned-icon">${global.UI.icon("lock")}</div>
        <h2>「${global.UI.escapeHtml(moduleMeta.name)}」仅对本人开放</h2>
        <p>当前你处于游客访问模式，此模块的访问权限已对游客关闭。<br/>如果你是网站本人，请点击下方按钮输入密码解锁全部模块。</p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" id="restricted-unlock">验证本人身份</button>
          <button class="btn btn-secondary" id="restricted-go-home">返回主页概览</button>
        </div>
      </div>
    `;
    container.querySelector("#restricted-unlock").addEventListener("click", () => {
      app.requestOwnerAuth(moduleMeta.id);
    });
    container.querySelector("#restricted-go-home").addEventListener("click", () => {
      app.navigate("home");
    });
  }

  global.HomeModule = {
    render: renderHomeModule,
    renderPlanned: renderPlannedModule,
    renderRestricted: renderRestrictedModule
  };
})(window);
