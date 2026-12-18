(function (global) {
  const Config = global.SITE_CONFIG;
  const UI = global.UI;
  const PASSCODE_HASH = "338e0b85-8bea39c5";

  function computePasscodeHash(str) {
    let h1 = 2166136261 >>> 0;
    let h2 = 5381 >>> 0;
    const s = "agy_lock_v1:" + String(str || "") + ":dhu_personal";
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
      h2 = (Math.imul(h2, 33) ^ c) >>> 0;
    }
    return h1.toString(16) + "-" + h2.toString(16);
  }

  const App = {
    currentModule: "home",
    inQuizSession: false,
    isLocked: true,
    userRole: null, // null (未选身份/锁屏中) | "guest" | "owner"
    _pendingHashModule: null,
    _activeKeyGuard: null,

    isOwner() {
      return this.userRole === "owner";
    },

    getUserRole() {
      return this.userRole;
    },

    canAccessModule(moduleId) {
      const meta = Config.modules.find((m) => m.id === moduleId);
      if (!meta) return false;
      if (meta.access === "owner") {
        return this.userRole === "owner";
      }
      return true;
    },

    init() {
      const hashMod = (window.location.hash || "").replace(/^#\/?/, "");
      const valid = Config.modules.some((m) => m.id === hashMod);
      this._pendingHashModule = valid ? hashMod : null;

      // 锁屏时背景只渲染公开主页（绝不泄露仅本人模块的内容）
      this.currentModule = "home";
      this.renderShell();
      this.renderCurrentView();
      this.openLockGate({ step: "role", dismissible: false });

      if (global.QuizStorage && typeof global.QuizStorage.initRemoteSync === "function") {
        global.QuizStorage.initRemoteSync().then((changed) => {
          if (changed && !this.inQuizSession && !this.isLocked) {
            this.renderCurrentView();
          }
        });
      }

      document.addEventListener("visibilitychange", () => {
        if (
          document.visibilityState === "visible" &&
          this.isOwner() &&
          !this.isLocked &&
          global.QuizStorage &&
          typeof global.QuizStorage.pullFromCloud === "function"
        ) {
          global.QuizStorage.pullFromCloud().then((changed) => {
            if (changed && !this.inQuizSession && !this.isLocked) {
              this.renderCurrentView();
            }
          });
        }
      });

      window.addEventListener("hashchange", () => {
        if (this.isLocked) return;
        const target = (window.location.hash || "").replace(/^#\/?/, "");
        if (target && Config.modules.some((m) => m.id === target) && target !== this.currentModule) {
          this.navigate(target, false);
        }
      });
    },

    renderShell() {
      const header = document.getElementById("site-header");
      if (!header) return;

      const isOwner = this.isOwner();
      const navHtml = Config.modules
        .map((m) => {
          const isPlanned = m.status === "planned";
          const restricted = !this.canAccessModule(m.id);
          return `
            <button
              class="nav-item ${isPlanned ? "planned" : ""} ${restricted ? "is-restricted" : ""}"
              data-nav-module="${m.id}"
              title="${UI.escapeHtml(restricted ? `${m.name}（仅本人开放）` : m.description)}"
            >
              ${UI.icon(restricted ? "lock" : m.icon)}
              <span>${UI.escapeHtml(m.shortName)}</span>
              ${
                restricted
                  ? `<span class="nav-pill">仅本人</span>`
                  : m.badge
                  ? `<span class="nav-pill">${UI.escapeHtml(m.badge)}</span>`
                  : ""
              }
            </button>
          `;
        })
        .join("");

      const roleBtnHtml = isOwner
        ? `<button class="nav-role-btn is-owner" id="btn-nav-role" title="当前为本人身份，点击可重新锁定">${UI.icon("user")}<span>本人 · 锁定</span></button>`
        : `<button class="nav-role-btn" id="btn-nav-role" title="当前为游客身份，点击验证本人密码解锁全部模块">${UI.icon("lock")}<span>游客 · 切换本人</span></button>`;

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
            ${roleBtnHtml}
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

      header.querySelector("#btn-nav-role").addEventListener("click", () => {
        if (this.isOwner()) {
          this.lockSite();
        } else {
          this.requestOwnerAuth(Config.defaultModule || "exam");
        }
      });

      this.initAutoHideHeader(header);
      this.updateNavActive();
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
        if (this.isLocked) return;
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
        if (this.isLocked) return;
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

      document.addEventListener(
        "mousemove",
        (e) => {
          if (this.isLocked) return;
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
        if (this.isLocked) return;
        if (isPointerInZone) leaveZone();
      });

      window.addEventListener(
        "scroll",
        () => {
          if (this.isLocked) return;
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

    lockSite() {
      if (this.inQuizSession) {
        global.QuizSessionModule.cleanup();
        this.inQuizSession = false;
      }
      if (document.body) {
        document.body.classList.remove("in-quiz-session", "header-visible");
      }
      const header = document.getElementById("site-header");
      if (header) header.classList.remove("is-visible");

      this.userRole = null;
      if (global.QuizStorage && typeof global.QuizStorage.lockCloud === "function") {
        global.QuizStorage.lockCloud();
      }
      this.currentModule = "home";
      this.renderShell();
      this.renderCurrentView();
      this.openLockGate({ step: "role", dismissible: false });
    },

    requestOwnerAuth(targetModule) {
      this.openLockGate({
        step: "passcode",
        dismissible: true,
        targetModule: targetModule || Config.defaultModule || "exam"
      });
    },

    openLockGate(options) {
      const opts = options || {};
      let currentStep = opts.step || "role"; // "role" | "passcode"
      const dismissible = !!opts.dismissible;
      const targetModule = opts.targetModule || null;

      this.isLocked = true;
      document.documentElement.classList.add("site-locked");
      document.body.classList.add("site-locked");

      const mainEl = document.getElementById("site-main");
      const headerEl = document.getElementById("site-header");
      if (mainEl) mainEl.inert = true;
      if (headerEl) headerEl.inert = true;

      if (this._activeKeyGuard) {
        document.removeEventListener("keydown", this._activeKeyGuard, true);
        this._activeKeyGuard = null;
      }

      let overlay = document.getElementById("site-lock-overlay");
      if (overlay) overlay.remove();

      overlay = document.createElement("div");
      overlay.id = "site-lock-overlay";
      overlay.className = "site-lock-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "身份选择与密码验证");
      overlay.innerHTML = `<div class="lock-card" id="lock-card-box"></div>`;
      document.body.appendChild(overlay);

      const cardBox = overlay.querySelector("#lock-card-box");

      // 平滑淡入与弹起过渡动画
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.classList.add("is-open");
        });
      });

      const closeOverlay = (afterClose) => {
        this.isLocked = false;
        if (this._activeKeyGuard) {
          document.removeEventListener("keydown", this._activeKeyGuard, true);
          this._activeKeyGuard = null;
        }
        if (mainEl) mainEl.inert = false;
        if (headerEl) headerEl.inert = false;
        document.documentElement.classList.remove("site-locked");
        document.body.classList.remove("site-locked");
        overlay.classList.remove("is-open");
        overlay.classList.add("unlocking");
        if (typeof afterClose === "function") afterClose();
        setTimeout(() => {
          if (overlay && overlay.parentNode) overlay.remove();
        }, 420);
      };

      const enterAsGuest = () => {
        this.userRole = "guest";
        const desired = this._pendingHashModule;
        const landing = desired && this.canAccessModule(desired) ? desired : "home";
        closeOverlay(() => {
          this.renderShell();
          this.navigate(landing, true);
        });
      };

      const enterAsOwner = (toastMsg) => {
        this.userRole = "owner";
        const landing = targetModule || this._pendingHashModule || Config.defaultModule || "exam";
        closeOverlay(() => {
          this.renderShell();
          this.navigate(landing, true);
          UI.showToast(toastMsg || "本人身份验证通过，已解锁全部模块");
        });
      };

      const renderStep = () => {
        if (this._activeKeyGuard) {
          document.removeEventListener("keydown", this._activeKeyGuard, true);
          this._activeKeyGuard = null;
        }

        if (currentStep === "role") {
          cardBox.innerHTML = `
            <div class="lock-step-view">
              <div class="lock-icon-circle">${UI.icon("lock")}</div>
              <h2 class="lock-title">选择身份</h2>
              <div class="lock-role-grid">
                <button type="button" class="lock-role-btn" id="btn-role-guest">
                  <span class="lock-role-icon">${UI.icon("user")}</span>
                  <span class="lock-role-name">游客</span>
                </button>
                <button type="button" class="lock-role-btn primary" id="btn-role-owner">
                  <span class="lock-role-icon">${UI.icon("lock")}</span>
                  <span class="lock-role-name">本人</span>
                </button>
              </div>
            </div>
          `;

          cardBox.querySelector("#btn-role-guest").addEventListener("click", enterAsGuest);
          cardBox.querySelector("#btn-role-owner").addEventListener("click", () => {
            currentStep = "passcode";
            renderStep();
          });

          const roleKeyGuard = (e) => {
            if (!this.isLocked) return;
            if (e.key === "Escape" && dismissible) {
              e.preventDefault();
              closeOverlay();
            }
          };
          this._activeKeyGuard = roleKeyGuard;
          document.addEventListener("keydown", roleKeyGuard, true);
          return;
        }

        // Step: passcode (本人 6 位密码验证)
        cardBox.innerHTML = `
          <form class="lock-step-view" id="lock-card-form" autocomplete="off">
            <div class="lock-icon-circle">${UI.icon("lock")}</div>
            <h2 class="lock-title">请输入密码</h2>
            <label class="lock-pin-wrap" for="lock-pin-input">
              <input
                type="password"
                id="lock-pin-input"
                class="lock-pin-input"
                inputmode="numeric"
                pattern="[0-9]*"
                maxlength="6"
                autocomplete="one-time-code"
                aria-label="6位数字密码"
              />
              <div class="lock-pin-boxes" id="lock-pin-boxes" aria-hidden="true">
                ${Array.from({ length: 6 })
                  .map(() => `<div class="lock-pin-box"><span class="lock-pin-dot"></span></div>`)
                  .join("")}
              </div>
            </label>
            <div class="lock-error-msg" id="lock-error-msg"></div>
            <button type="submit" class="btn btn-primary lock-submit-btn">解锁</button>
            <button type="button" class="lock-back-btn" id="btn-lock-back">
              ${dismissible ? "取消" : "← 返回"}
            </button>
          </form>
        `;

        const form = cardBox.querySelector("#lock-card-form");
        const input = cardBox.querySelector("#lock-pin-input");
        const boxes = Array.from(cardBox.querySelectorAll(".lock-pin-box"));
        const errEl = cardBox.querySelector("#lock-error-msg");
        const submitBtn = cardBox.querySelector(".lock-submit-btn");
        const backBtn = cardBox.querySelector("#btn-lock-back");
        let isError = false;
        let isVerifying = false;
        let clearTimer = null;

        const setVerifying = (busy) => {
          isVerifying = busy;
          if (submitBtn) {
            submitBtn.disabled = busy;
            submitBtn.textContent = busy ? "验证中..." : "解锁";
          }
          input.readOnly = busy;
        };

        const syncBoxes = () => {
          const val = input.value;
          boxes.forEach((box, i) => {
            box.classList.toggle("filled", i < val.length);
            box.classList.toggle("active", !isError && i === Math.min(val.length, 5) && val.length < 6);
            box.classList.toggle("error", isError);
          });
        };

        const triggerError = (msg) => {
          isError = true;
          errEl.textContent = msg || "密码错误，请重试";
          syncBoxes();
          cardBox.classList.remove("shake");
          void cardBox.offsetWidth;
          cardBox.classList.add("shake");
          if (clearTimer) clearTimeout(clearTimer);
          clearTimer = setTimeout(() => {
            input.value = "";
            isError = false;
            syncBoxes();
            input.focus();
          }, 380);
        };

        const attemptUnlock = async () => {
          if (isVerifying) return;
          const code = input.value.replace(/\D/g, "");
          if (code.length < 6) {
            triggerError("请输入完整的 6 位密码");
            return;
          }

          if (global.QuizStorage && typeof global.QuizStorage.unlockCloud === "function") {
            setVerifying(true);
            errEl.textContent = "";
            try {
              const res = await global.QuizStorage.unlockCloud(code);
              if (!this.isLocked || currentStep !== "passcode") return;
              if (res && res.ok) {
                setVerifying(false);
                enterAsOwner("已解锁 · 云端进度已同步");
                return;
              }
              if (res && res.error === "wrong_passcode") {
                setVerifying(false);
                triggerError("密码错误，请重新输入");
                return;
              }
              if (res && res.error === "rate_limited") {
                setVerifying(false);
                triggerError("尝试次数过多，请稍后再试");
                return;
              }
            } catch (e) {}
            setVerifying(false);
          }

          // 云端不可达时降级本地校验，确保离线仍可使用
          if (computePasscodeHash(code) === PASSCODE_HASH) {
            errEl.textContent = "";
            enterAsOwner("已离线解锁（当前仅本地保存）");
          } else {
            triggerError("密码错误，请重新输入");
          }
        };

        input.addEventListener("input", () => {
          const cleaned = input.value.replace(/\D/g, "").slice(0, 6);
          if (input.value !== cleaned) input.value = cleaned;
          if (isError) {
            isError = false;
            errEl.textContent = "";
          }
          syncBoxes();
          if (cleaned.length === 6) {
            setTimeout(attemptUnlock, 60);
          }
        });

        form.addEventListener("submit", (e) => {
          e.preventDefault();
          attemptUnlock();
        });

        backBtn.addEventListener("click", () => {
          if (dismissible) {
            closeOverlay();
          } else {
            currentStep = "role";
            renderStep();
          }
        });

        const pinKeyGuard = (e) => {
          if (!this.isLocked) return;
          if (e.key === "Escape") {
            e.preventDefault();
            if (dismissible) {
              closeOverlay();
            } else {
              currentStep = "role";
              renderStep();
            }
            return;
          }
          if (e.target !== input) {
            if (/^[0-9]$/.test(e.key) || e.key === "Backspace" || e.key === "Enter") {
              input.focus();
            } else if (e.key === "Tab") {
              e.preventDefault();
              input.focus();
            }
          }
        };
        this._activeKeyGuard = pinKeyGuard;
        document.addEventListener("keydown", pinKeyGuard, true);

        syncBoxes();
        setTimeout(() => input.focus(), 60);
      };

      overlay.addEventListener("click", (e) => {
        if (e.target === overlay && dismissible) {
          closeOverlay();
          return;
        }
        if (this.isLocked && currentStep === "passcode") {
          const inp = cardBox.querySelector("#lock-pin-input");
          if (inp && e.target.id !== "btn-lock-back") inp.focus();
        }
      });

      renderStep();
    },

    updateNavActive() {
      document.querySelectorAll("[data-nav-module]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-nav-module") === this.currentModule);
      });
    },

    navigate(moduleId, pushHash = true) {
      if (!this.canAccessModule(moduleId)) {
        const meta = Config.modules.find((m) => m.id === moduleId);
        UI.showToast(`「${meta ? meta.name : "该模块"}」仅对本人开放，请验证密码`);
        this.requestOwnerAuth(moduleId);
        return;
      }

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
      if (!main) return;
      const meta = Config.modules.find((m) => m.id === this.currentModule);

      if (meta && !this.canAccessModule(meta.id)) {
        global.HomeModule.renderRestricted(main, meta, this);
        return;
      }

      if (this.currentModule === "exam") {
        global.QuizHomeModule.render(main, this);
      } else if (this.currentModule === "home") {
        global.HomeModule.render(main, this);
      } else if (meta) {
        global.HomeModule.renderPlanned(main, meta, this);
      } else {
        global.HomeModule.render(main, this);
      }
    },

    startQuizSession(sessionConfig) {
      if (!this.canAccessModule("exam")) {
        this.requestOwnerAuth("exam");
        return;
      }
      this.currentModule = "exam";
      this.inQuizSession = true;
      if (document.body) document.body.classList.add("in-quiz-session");
      this.updateNavActive();
      const main = document.getElementById("site-main");
      global.QuizSessionModule.start(main, sessionConfig, this);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    openEssayPractice(options) {
      if (!this.canAccessModule("exam")) {
        this.requestOwnerAuth("exam");
        return;
      }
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
      this.currentModule = this.canAccessModule("exam") ? "exam" : "home";
      this.renderCurrentView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  document.addEventListener("DOMContentLoaded", () => App.init());
  global.PersonalApp = App;
})(window);
