(function (global) {
  const Config = global.SITE_CONFIG;
  const UI = global.UI;

  const App = {
    currentModule: Config.defaultModule || "exam",
    inQuizSession: false,

    init() {
      this.renderShell();
      const hashMod = (window.location.hash || "").replace(/^#\/?/, "");
      const valid = Config.modules.some((m) => m.id === hashMod);
      this.currentModule = valid ? hashMod : Config.defaultModule;
      this.renderCurrentView();

      if (global.QuizStorage && typeof global.QuizStorage.initRemoteSync === "function") {
        global.QuizStorage.initRemoteSync().then((changed) => {
          if (changed && !this.inQuizSession) {
            this.renderCurrentView();
          }
        });
      }

      window.addEventListener("hashchange", () => {
        const target = (window.location.hash || "").replace(/^#\/?/, "");
        if (target && Config.modules.some((m) => m.id === target) && target !== this.currentModule) {
          this.navigate(target, false);
        }
      });
    },

    renderShell() {
      const header = document.getElementById("site-header");
      const navHtml = Config.modules
        .map((m) => {
          const isPlanned = m.status === "planned";
          return `
            <button
              class="nav-item ${isPlanned ? "planned" : ""}"
              data-nav-module="${m.id}"
              title="${UI.escapeHtml(m.description)}"
            >
              ${UI.icon(m.icon)}
              <span>${UI.escapeHtml(m.shortName)}</span>
              ${m.badge ? `<span class="nav-pill">${UI.escapeHtml(m.badge)}</span>` : ""}
            </button>
          `;
        })
        .join("");

      header.innerHTML = `
        <div class="site-header-inner">
          <a href="#home" class="site-brand" id="brand-link">
            <div class="brand-mark">P</div>
            <div class="brand-text">
              <span class="brand-title">${UI.escapeHtml(Config.brandCn)}</span>
              <span class="brand-sub">${UI.escapeHtml(Config.owner)}</span>
            </div>
          </a>
          <nav class="site-nav" aria-label="网站主导航">
            ${navHtml}
          </nav>
        </div>
      `;

      header.querySelector("#brand-link").addEventListener("click", (e) => {
        e.preventDefault();
        this.navigate("home");
      });

      header.querySelectorAll("[data-nav-module]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.navigate(btn.getAttribute("data-nav-module"));
        });
      });

      this.initAutoHideHeader(header);
    },

    initAutoHideHeader(header) {
      if (!header || this._headerAutoHideBound) return;
      this._headerAutoHideBound = true;

      let hoverZone = document.getElementById("header-hover-zone");
      if (!hoverZone) {
        hoverZone = document.createElement("div");
        hoverZone.id = "header-hover-zone";
        hoverZone.className = "header-hover-zone";
        hoverZone.setAttribute("aria-hidden", "true");
        hoverZone.innerHTML = '<div class="header-hover-pill"></div>';
        document.body.insertBefore(hoverZone, header);
      }

      let isVisible = false;
      let isPointerInZone = false;
      let isFocusedInHeader = false;
      let hideTimer = null;
      let lastScrollY = window.scrollY || 0;

      const clearHideTimer = () => {
        if (hideTimer) {
          clearTimeout(hideTimer);
          hideTimer = null;
        }
      };

      const setHeaderVisible = (visible) => {
        if (isVisible === visible) return;
        isVisible = visible;
        header.classList.toggle("is-visible", visible);
        if (document.body) {
          document.body.classList.toggle("header-visible", visible);
        }
      };

      const scheduleHide = (delayMs) => {
        clearHideTimer();
        hideTimer = setTimeout(() => {
          if (!isPointerInZone && !isFocusedInHeader) {
            setHeaderVisible(false);
          }
        }, delayMs);
      };

      const enterZone = () => {
        isPointerInZone = true;
        clearHideTimer();
        setHeaderVisible(true);
      };

      const leaveZone = () => {
        isPointerInZone = false;
        scheduleHide(220);
      };

      hoverZone.addEventListener("mouseenter", enterZone);
      hoverZone.addEventListener("click", enterZone);
      header.addEventListener("mouseenter", enterZone);
      header.addEventListener("mouseleave", leaveZone);

      header.addEventListener("focusin", () => {
        isFocusedInHeader = true;
        clearHideTimer();
        setHeaderVisible(true);
      });

      header.addEventListener("focusout", (e) => {
        if (!header.contains(e.relatedTarget)) {
          isFocusedInHeader = false;
          if (!isPointerInZone) scheduleHide(220);
        }
      });

      // Track vertical cursor position near top edge for smooth & reliable enter/exit
      document.addEventListener(
        "mousemove",
        (e) => {
          const y = e.clientY;
          if (y <= 18) {
            if (!isPointerInZone) enterZone();
          } else if (isVisible && y <= 70) {
            if (!isPointerInZone) {
              isPointerInZone = true;
              clearHideTimer();
            }
          } else if (isPointerInZone && y > 74) {
            leaveZone();
          }
        },
        { passive: true }
      );

      document.addEventListener("mouseleave", () => {
        if (isPointerInZone) leaveZone();
      });

      // Scroll up to reveal smoothly; auto-hide when pointer is not in header area
      window.addEventListener(
        "scroll",
        () => {
          const currentY = window.scrollY || 0;
          const delta = currentY - lastScrollY;
          lastScrollY = currentY;

          if (delta < -6) {
            setHeaderVisible(true);
            if (!isPointerInZone && !isFocusedInHeader) {
              scheduleHide(1600);
            }
          } else if (delta > 6) {
            if (!isPointerInZone && !isFocusedInHeader) {
              clearHideTimer();
              setHeaderVisible(false);
            }
          }
        },
        { passive: true }
      );
    },

    updateNavActive() {
      document.querySelectorAll("[data-nav-module]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-nav-module") === this.currentModule);
      });
    },

    navigate(moduleId, pushHash = true) {
      if (this.inQuizSession) {
        global.QuizSessionModule.cleanup();
        this.inQuizSession = false;
      }
      if (document.body) document.body.classList.remove("in-quiz-session");
      this.currentModule = moduleId;
      if (pushHash && window.location.hash !== "#" + moduleId) {
        window.location.hash = moduleId;
      }
      this.renderCurrentView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    renderCurrentView() {
      this.updateNavActive();
      const main = document.getElementById("site-main");
      const meta = Config.modules.find((m) => m.id === this.currentModule);

      if (this.currentModule === "exam") {
        global.QuizHomeModule.render(main, this);
      } else if (this.currentModule === "home") {
        global.HomeModule.render(main, this);
      } else if (meta) {
        global.HomeModule.renderPlanned(main, meta, this);
      } else {
        global.QuizHomeModule.render(main, this);
      }
    },

    startQuizSession(sessionConfig) {
      this.currentModule = "exam";
      this.inQuizSession = true;
      if (document.body) document.body.classList.add("in-quiz-session");
      this.updateNavActive();
      const main = document.getElementById("site-main");
      global.QuizSessionModule.start(main, sessionConfig, this);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    openEssayPractice(options) {
      if (this.inQuizSession) {
        global.QuizSessionModule.cleanup();
        this.inQuizSession = false;
      }
      if (document.body) document.body.classList.remove("in-quiz-session");
      this.currentModule = "exam";
      this.updateNavActive();
      global.QuizHomeModule.setDlSubModule("essay");
      const main = document.getElementById("site-main");
      global.QuizHomeModule.render(main, this);
      if (options && options.filter) {
        const sub = main.querySelector("#dl-essay-subcontainer");
        if (sub) {
          global.EssayModule.render(sub, this, Object.assign({ embedded: true }, options));
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    exitQuizSession() {
      this.inQuizSession = false;
      if (document.body) document.body.classList.remove("in-quiz-session");
      this.currentModule = "exam";
      this.renderCurrentView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  document.addEventListener("DOMContentLoaded", () => App.init());
  global.PersonalApp = App;
})(window);
