(function (global) {
  const ICONS = {
    book: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    grid: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
    file: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    layers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    user: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    play: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    sliders: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
    tag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
    search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    star: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    starFill: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    clock: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    x: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    settings: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    list: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>`,
    flame: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    refresh: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
    award: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
    lock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`
  };

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRichText(str) {
    let safe = escapeHtml(str);
    // Lightly highlight inline sklearn/Keras code identifiers safely
    safe = safe.replace(
      /\b((?:sklearn|linear_model|scipy|keras)\.[A-Za-z0-9_.]+|(?:weights|init|loss|penalty|monitor|padding)=&#39;[A-Za-z0-9_+-]+&#39;|return_sequences=(?:True|False)|restore_best_weights=True|(?:KNeighborsClassifier|GaussianNB|MultinomialNB|BernoulliNB|CategoricalNB|LinearRegression|SGDRegressor|StackingClassifier|StackingRegressor|MLPClassifier|ImageDataGenerator|EarlyStopping|TensorBoard|MaxPooling2D|Conv2D|Conv1D|Dot|Add|Concatenate|Multiply)\b(?:\(\))?|(?:predict_proba|predict|fit|evaluate|flow_from_directory)\([^)]*\)|binary_crossentropy|categorical_crossentropy|sparse_categorical_crossentropy|leaf_size|max_iter|n_init|class_weight|log_dir|loss_weights)\b/g,
      '<code class="inline-code">$1</code>'
    );
    return safe;
  }

  function formatMathText(str, options) {
    const opts = options || {};
    const preservePre = !!opts.preservePre;
    const plainVars = !!opts.plainVars;
    let s = escapeHtml(str);

    const tokens = [];
    const stash = (html) => {
      const idx = tokens.length;
      tokens.push(html);
      return `\u0000M${idx}\u0000`;
    };

    const UPRIGHT_BASES = /^(?:SS|MS|df|max|min|sin|cos|tan|ln|log|exp|tr|det|rank|arctan|arcsin|arccos|R|\d+|∑|∏|∫|\]|\))$/;

    const formatScriptInner = (raw) => {
      let inner = String(raw || "");
      // Handle nested simple subscript inside a script, e.g. e^{-(x_i - α)}
      inner = inner.replace(
        /([A-Za-zα-ωΑ-Ω])_([0-9]+|[A-Za-z])/g,
        (_, b, sub) => `${/[A-Za-z]/.test(b) ? `<i>${b}</i>` : b}<sub class="math-sub-nested">${/[a-z]/.test(sub) ? `<i>${sub}</i>` : sub}</sub>`
      );
      // Use true mathematical minus sign
      inner = inner.replace(/-/g, "−");
      // Italicize standalone lowercase math letters inside scripts, keeping T/F/A/B/C/L/max/min/∞/digits upright
      inner = inner.replace(
        /(<[^>]+>)|(?<![A-Za-z])(max|min|df|SS|MS|sin|cos|ln|exp)|(?<![A-Za-z])([a-df-z])(?![A-Za-z])/g,
        (m, tag, kw, ch) => {
          if (tag) return tag;
          if (kw) return kw;
          return `<i>${ch}</i>`;
        }
      );
      return inner;
    };

    const renderBase = (base) => {
      if (!base) return "";
      // Norm base like ‖A‖, ‖G‖, ‖x‖
      const normM = base.match(/^‖([A-Za-z])‖$/);
      if (normM) {
        return `‖<var class="math-var">${normM[1]}</var>‖`;
      }
      if (UPRIGHT_BASES.test(base)) {
        return `<span class="math-var is-upright">${base}</span>`;
      }
      return `<var class="math-var">${base}</var>`;
    };

    const normalizeUniSup = (ch) => (ch === "²" ? "2" : ch === "³" ? "3" : ch);

    const formatParenSup = (base, inner) => {
      const trimmed = String(inner || "").trim();
      const keepParens =
        /^(?:f|g|x)$/.test(base) &&
        /^(?:0|k|k\s*\+\s*1|n\s*\+\s*1|p|p\s*-\s*1)$/.test(trimmed);
      return keepParens ? `(${formatScriptInner(trimmed)})` : formatScriptInner(trimmed);
    };

    // 1. Big operators / evaluation bracket with both lower and upper limits: ∑_{i=3}^{10}, ∫_0^1, ]_0^1
    s = s.replace(
      /(∑|∏|∫|\])_(?:\{([^}]+)\}|([A-Za-z0-9α-ω∞]+))\^(?:\{([^}]+)\}|([A-Za-z0-9α-ω∞]+))/g,
      (_, op, subB, subS, supB, supS) => {
        const subHtml = formatScriptInner(subB != null ? subB : subS);
        const supHtml = formatScriptInner(supB != null ? supB : supS);
        const opCls = op === "]" ? "math-delim" : "math-op";
        return stash(
          `<span class="math-expr math-op-wrap"><span class="${opCls}">${op}</span><span class="math-subsup"><sup class="math-sup">${supHtml}</sup><sub class="math-sub">${subHtml}</sub></span></span>`
        );
      }
    );

    // 2. Superscript FIRST then subscript: V^T_{n×n}, χ²_{0.05}, χ²_α
    s = s.replace(
      /(?<!_)([A-Za-zα-ωΑ-Ω])(?:\^([T23])|([²³]))_(?:\{([^}]+)\}|([A-Za-z0-9α-ω]+))/g,
      (_, base, supCaret, supUni, subB, subS) => {
        const supTxt = supCaret || normalizeUniSup(supUni);
        const subHtml = formatScriptInner(subB != null ? subB : subS);
        const supHtml = formatScriptInner(supTxt);
        return stash(
          `<span class="math-expr">${renderBase(base)}<span class="math-subsup"><sup class="math-sup">${supHtml}</sup><sub class="math-sub">${subHtml}</sub></span></span>`
        );
      }
    );

    // 3. Base + Subscript + Superscript: x_1², ax_2², x_1^(k+1), u_1^T, s_1*², a_ij², x_k³, σ_0²
    s = s.replace(
      /(?<!_)(‖[A-Za-z]‖|SS|MS|df|[A-Za-z\u00c0-\u024fα-ωΑ-ΩΣΦ][\u0300-\u036f]?)_(?:\{([^}]+)\}|\(([0-9a-zA-Z]+)\)|([0-9]+|max|因子|[A-Za-z]{1,2}|[α-ω∞]))(?:\*([²³])|([²³])|\^\{([^}]+)\}|\^\(([^)]+)\)|\^([A-Za-z0-9+\-]+))/g,
      (_, base, subB, subP, subS, starUni, uniSup, supB, supP, supS) => {
        const subRaw = subB != null ? subB : subP != null ? `(${subP})` : subS;
        const subHtml = formatScriptInner(subRaw);
        let supHtml = "";
        if (starUni) supHtml = `*${normalizeUniSup(starUni)}`;
        else if (uniSup) supHtml = normalizeUniSup(uniSup);
        else if (supB != null) supHtml = formatScriptInner(supB);
        else if (supP != null) supHtml = formatParenSup(base, supP);
        else supHtml = formatScriptInner(supS);
        return stash(
          `<span class="math-expr">${renderBase(base)}<span class="math-subsup"><sup class="math-sup">${supHtml}</sup><sub class="math-sub">${subHtml}</sub></span></span>`
        );
      }
    );

    // 4. Pure Subscript: x_1, X_10, λ_1, ŷ_0, ‖A‖_∞, t_{0.025}, F_A', S_1'', ξ_(1), X_(n), ∑_i, max_i, MS_因子
    s = s.replace(
      /(?<!_)(‖[A-Za-z]‖|SS|MS|df|max|min|∑|∏|∫|[A-Za-z\u00c0-\u024fα-ωΑ-ΩΣΦ][\u0300-\u036f]?)_(?:\{([^}]+)\}|\(([0-9a-zA-Z]+)\)|([0-9]+|max|因子|[A-Za-z]{1,2}|[α-ω∞]))((?:&#39;){1,2})?/g,
      (_, base, subB, subP, subS, primes) => {
        const subRaw = subB != null ? subB : subP != null ? `(${subP})` : subS;
        const subHtml = formatScriptInner(subRaw);
        const primeHtml = primes ? `<sup class="math-sup math-prime">${primes.replace(/&#39;/g, "′")}</sup>` : "";
        if (primeHtml) {
          return stash(
            `<span class="math-expr">${renderBase(base)}<span class="math-subsup">${primeHtml}<sub class="math-sub">${subHtml}</sub></span></span>`
          );
        }
        return stash(
          `<span class="math-expr">${renderBase(base)}<sub class="math-sub">${subHtml}</sub></span>`
        );
      }
    );

    // 5. Superscript with -(...) shorthand like e^-(x-α)
    s = s.replace(
      /(?<![A-Za-z_])([A-Za-z0-9α-ωΑ-Ω\)\]])\^-\(([^)]+)\)/g,
      (_, base, inner) => {
        const baseHtml = base === ")" || base === "]" ? base : renderBase(base);
        return stash(
          `<span class="math-expr">${baseHtml}<sup class="math-sup">−(${formatScriptInner(inner)})</sup></span>`
        );
      }
    );

    // 6. Pure Superscript: e^{-(x-α)}, B^(-1), |B|^(-1), 10^(-4), 2^(k+1), x^(k+1), f^(n+1), A^T, LDL^T, R^n, 3^4, 10^-3
    s = s.replace(
      /(\d+|[A-Za-z\u00c0-\u024fα-ωΑ-Ω][\u0300-\u036f]?|\)|\]|\|)\^(?:\{([^}]+)\}|\(([^)]+)\)|(-?[0-9]+|[A-Za-z]))/g,
      (_, base, supB, supP, supS) => {
        const baseHtml = base === ")" || base === "]" || base === "|" ? base : renderBase(base);
        let supHtml = "";
        if (supB != null) supHtml = formatScriptInner(supB);
        else if (supP != null) supHtml = formatParenSup(base, supP);
        else supHtml = formatScriptInner(supS);
        return stash(`<span class="math-expr">${baseHtml}<sup class="math-sup">${supHtml}</sup></span>`);
      }
    );

    // 7. Standalone Unicode superscripts ² / ³ on variables/delimiters/numbers: x², x³, σ², χ², |A|², 3³, R³
    s = s.replace(
      /((?<![A-Za-z_])[A-Za-zα-ωΑ-Ω][\u0300-\u036f]?|\d+|\)|\||\]|\u0000M\d+\u0000)([²³])/g,
      (_, base, uni) => {
        const supTxt = normalizeUniSup(uni);
        const baseHtml =
          base.startsWith("\u0000") || base === ")" || base === "|" || base === "]"
            ? base
            : renderBase(base);
        return stash(`<span class="math-expr">${baseHtml}<sup class="math-sup">${supTxt}</sup></span>`);
      }
    );

    // 8. Exam-paper italic math variables in prose (skipped in <pre> alignment blocks and plain titles)
    if (!preservePre && !plainVars) {
      // Two-letter matrix/variable products like Py, Ax, Cy, Bx, Ay, Px, dx, dt (excluding normal words)
      s = s.replace(
        /(?<![A-Za-z0-9_\u0000])(Py|Ax|Cy|Bx|Px|Ay|dx|dt|dy)(?![A-Za-z0-9_])/g,
        (m, pair) => {
          if (pair === "dx" || pair === "dt" || pair === "dy") {
            return stash(
              `<span class="math-expr"><span class="math-var is-upright">d</span><var class="math-var">${pair[1]}</var></span>`
            );
          }
          return stash(
            `<span class="math-expr"><var class="math-var">${pair[0]}</var><var class="math-var">${pair[1]}</var></span>`
          );
        }
      );

      // Single-letter math variables (skip option references like 选 A/B/C/D, 2025A, A卷, B站)
      s = s.replace(
        /(?<![A-Za-z_\u0000&])([a-zA-Z])(?![A-Za-z0-9_;])/g,
        (m, ch, offset, fullStr) => {
          const prev = fullStr.slice(Math.max(0, offset - 4), offset);
          const next = fullStr.slice(offset + 1, offset + 4);
          if (/\d{4}$/.test(prev)) return m; // e.g., 2025A
          if (/[A-D]/.test(ch)) {
            if (/(?:选|选项|答案|为|项|故|是)\s*$/.test(prev)) return m;
            if (/^\s*(?:卷|站|项|题|错|对|、)/.test(next) && /(?:选|项|考|真题|模拟|202\d)/.test(prev + next)) {
              return m;
            }
          }
          if (ch === "B" && /^\s*站/.test(next)) return m;
          if ((ch === "A" || ch === "B") && /^\s*卷/.test(next)) return m;
          return stash(`<span class="math-expr"><var class="math-var">${ch}</var></span>`);
        }
      );

      // Standalone Greek & accented math variables (x̄, ȳ, ŷ, â, μ̂, α, λ, σ, ξ, ρ, etc.)
      s = s.replace(
        /([A-Za-z\u00c0-\u024fα-ω][\u0300-\u036f]|[\u00e2\u0177\u0233αβγδεζηθλμνξρστφχψω])/g,
        (_, sym) => stash(`<span class="math-expr"><var class="math-var">${sym}</var></span>`)
      );
    }

    // Restore placeholders (handle nested placeholders if any)
    let guard = 0;
    while (s.includes("\u0000M") && guard < 6) {
      s = s.replace(/\u0000M(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
      guard++;
    }

    return s;
  }

  /* ==================== Display Math Typesetter (Handwritten / Textbook Style) ==================== */
  function renderMathBlock(tex) {
    const src = String(tex || "");
    const len = src.length;
    let pos = 0;

    const GREEK = {
      alpha: "α",
      beta: "β",
      gamma: "γ",
      delta: "δ",
      varepsilon: "ε",
      epsilon: "ε",
      eta: "η",
      theta: "θ",
      lambda: "λ",
      mu: "μ",
      xi: "ξ",
      pi: "π",
      rho: "ρ",
      sigma: "σ",
      chi: "χ",
      Sigma: "Σ",
      Phi: "Φ",
      Omega: "Ω"
    };

    const SYMBOLS = {
      times: '<span class="m-op-bin">×</span>',
      cdot: '<span class="m-op-bin">·</span>',
      pm: '<span class="m-op-bin">±</span>',
      le: '<span class="m-op-rel">≤</span>',
      ge: '<span class="m-op-rel">≥</span>',
      ne: '<span class="m-op-rel">≠</span>',
      approx: '<span class="m-op-rel">≈</span>',
      sim: '<span class="m-op-rel">∼</span>',
      iff: '<span class="m-op-rel">⇔</span>',
      implies: '<span class="m-op-rel">⇒</span>',
      to: '<span class="m-op-rel">→</span>',
      subseteq: '<span class="m-op-rel">⊆</span>',
      in: '<span class="m-op-rel">∈</span>',
      infty: '<span class="m-rm">∞</span>',
      partial: '<span class="m-rm">∂</span>',
      ldots: '<span class="m-rm">…</span>',
      cdots: '<span class="m-rm">⋯</span>',
      quad: '<span class="m-quad"></span>',
      qquad: '<span class="m-qquad"></span>'
    };

    const BIG_OPS = {
      sum: "∑",
      prod: "∏",
      max: "max",
      min: "min"
    };

    function skipSpaces() {
      while (pos < len && (src[pos] === " " || src[pos] === "\t" || src[pos] === "\n")) {
        pos++;
      }
    }

    function readGroupRaw() {
      skipSpaces();
      if (pos >= len) return "";
      if (src[pos] === "{") {
        pos++;
        let depth = 1;
        let out = "";
        while (pos < len && depth > 0) {
          const ch = src[pos++];
          if (ch === "{") {
            depth++;
            out += ch;
          } else if (ch === "}") {
            depth--;
            if (depth > 0) out += ch;
          } else {
            out += ch;
          }
        }
        return out;
      }
      if (src[pos] === "\\") {
        let cmd = "\\";
        pos++;
        if (pos < len && /[A-Za-z]/.test(src[pos])) {
          while (pos < len && /[A-Za-z]/.test(src[pos])) cmd += src[pos++];
        } else if (pos < len) {
          cmd += src[pos++];
        }
        return cmd;
      }
      return src[pos++];
    }

    function readDelimToken() {
      skipSpaces();
      if (pos >= len) return "";
      if (src.startsWith("\\|", pos)) {
        pos += 2;
        return "‖";
      }
      if (src.startsWith("\\{", pos)) {
        pos += 2;
        return "{";
      }
      if (src.startsWith("\\}", pos)) {
        pos += 2;
        return "}";
      }
      const ch = src[pos++];
      return ch === "." ? "" : ch;
    }

    function parseSequence(stopAtRight) {
      let html = "";
      while (pos < len) {
        skipSpaces();
        if (pos >= len) break;
        if (stopAtRight && src.startsWith("\\right", pos)) {
          break;
        }
        if (src[pos] === "}") break;

        let atomHtml = "";
        let isBigOp = false;
        let bigOpSym = "";
        let isInt = false;

        const ch = src[pos];
        if (ch === "\\") {
          pos++;
          if (pos >= len) break;
          const nextCh = src[pos];
          if (nextCh === ",") {
            pos++;
            html += '<span class="m-thin"></span>';
            continue;
          }
          if (nextCh === "!") {
            pos++;
            continue;
          }
          if (nextCh === "|") {
            pos++;
            atomHtml = '<span class="m-rm">‖</span>';
          } else if (nextCh === "{") {
            pos++;
            atomHtml = '<span class="m-rm">{</span>';
          } else if (nextCh === "}") {
            pos++;
            atomHtml = '<span class="m-rm">}</span>';
          } else if (nextCh === "\\") {
            pos++;
            html += "<br/>";
            continue;
          } else if (/[A-Za-z]/.test(nextCh)) {
            let cmd = "";
            while (pos < len && /[A-Za-z]/.test(src[pos])) cmd += src[pos++];

            if (cmd === "frac") {
              const numRaw = readGroupRaw();
              const denRaw = readGroupRaw();
              atomHtml = `<span class="m-frac"><span class="m-num">${renderMathBlock(numRaw)}</span><span class="m-den">${renderMathBlock(denRaw)}</span></span>`;
            } else if (cmd === "sqrt") {
              const bodyRaw = readGroupRaw();
              atomHtml = `<span class="m-sqrt"><svg class="m-sqrt-svg" viewBox="0 0 14 24" preserveAspectRatio="none" aria-hidden="true"><path d="M1 14.5 L4.5 22.8 L13.6 0.8" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg><span class="m-sqrt-body">${renderMathBlock(bodyRaw)}</span></span>`;
            } else if (cmd === "bar") {
              const bodyRaw = readGroupRaw();
              atomHtml = `<span class="m-overbar">${renderMathBlock(bodyRaw)}</span>`;
            } else if (cmd === "hat") {
              const bodyRaw = readGroupRaw();
              atomHtml = `<span class="m-overhat"><svg class="m-hat-svg" viewBox="0 0 12 5" aria-hidden="true"><path d="M1 4.4 L6 1 L11 4.4" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="m-overhat-body">${renderMathBlock(bodyRaw)}</span></span>`;
            } else if (cmd === "mathrm" || cmd === "text") {
              const bodyRaw = readGroupRaw();
              atomHtml = `<span class="m-rm">${escapeHtml(bodyRaw)}</span>`;
            } else if (cmd === "mathscr") {
              const bodyRaw = readGroupRaw();
              atomHtml = `<span class="m-scr">${escapeHtml(bodyRaw)}</span>`;
            } else if (cmd === "substack") {
              const bodyRaw = readGroupRaw();
              const rows = bodyRaw.split("\\\\").map((r) => `<span>${renderMathBlock(r.trim())}</span>`).join("");
              atomHtml = `<span class="m-substack">${rows}</span>`;
            } else if (cmd === "xrightarrow") {
              const lblRaw = readGroupRaw();
              atomHtml = `<span class="m-xarrow"><span class="m-xarrow-lbl">${renderMathBlock(lblRaw)}</span><span class="m-xarrow-bar">━━▶</span></span>`;
            } else if (cmd === "left") {
              const openDelim = readDelimToken();
              const inner = parseSequence(true);
              let closeDelim = "";
              if (src.startsWith("\\right", pos)) {
                pos += 6;
                closeDelim = readDelimToken();
              }
              const renderTallDelim = (d) => {
                if (!d) return "";
                if (d === "(") {
                  return '<svg class="m-delim-svg" viewBox="0 0 9 30" preserveAspectRatio="none" aria-hidden="true"><path d="M7.8 1 C2.2 7, 2.2 23, 7.8 29" fill="none" stroke="currentColor" stroke-width="1.45" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>';
                }
                if (d === ")") {
                  return '<svg class="m-delim-svg" viewBox="0 0 9 30" preserveAspectRatio="none" aria-hidden="true"><path d="M1.2 1 C6.8 7, 6.8 23, 1.2 29" fill="none" stroke="currentColor" stroke-width="1.45" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>';
                }
                if (d === "[") {
                  return '<svg class="m-delim-svg" viewBox="0 0 8 30" preserveAspectRatio="none" aria-hidden="true"><path d="M7 1 L2 1 L2 29 L7 29" fill="none" stroke="currentColor" stroke-width="1.45" vector-effect="non-scaling-stroke"/></svg>';
                }
                if (d === "]") {
                  return '<svg class="m-delim-svg" viewBox="0 0 8 30" preserveAspectRatio="none" aria-hidden="true"><path d="M1 1 L6 1 L6 29 L1 29" fill="none" stroke="currentColor" stroke-width="1.45" vector-effect="non-scaling-stroke"/></svg>';
                }
                if (d === "|") {
                  return '<span class="m-delim-bar"></span>';
                }
                if (d === "‖") {
                  return '<span class="m-delim-dbar"></span>';
                }
                return `<span class="m-delim">${escapeHtml(d)}</span>`;
              };
              atomHtml = `<span class="m-delim-wrap">${renderTallDelim(openDelim)}<span class="m-delim-inner">${inner}</span>${renderTallDelim(closeDelim)}</span>`;
            } else if (cmd === "int") {
              isInt = true;
              atomHtml = '<span class="m-int-sym">∫</span>';
            } else if (BIG_OPS[cmd]) {
              isBigOp = true;
              bigOpSym = BIG_OPS[cmd];
            } else if (GREEK[cmd]) {
              const isUpper = /^[A-Z]/.test(cmd);
              atomHtml = isUpper
                ? `<span class="m-rm">${GREEK[cmd]}</span>`
                : `<var class="m-var">${GREEK[cmd]}</var>`;
            } else if (SYMBOLS[cmd]) {
              html += SYMBOLS[cmd];
              continue;
            } else {
              atomHtml = `<span class="m-rm">${escapeHtml(cmd)}</span>`;
            }
          } else {
            pos++;
            atomHtml = escapeHtml(nextCh);
          }
        } else if (ch === "{") {
          const grpRaw = readGroupRaw();
          atomHtml = renderMathBlock(grpRaw);
        } else if (/[A-Za-z]/.test(ch)) {
          pos++;
          atomHtml = `<var class="m-var">${ch}</var>`;
        } else if (/[0-9.]/.test(ch)) {
          let num = "";
          while (pos < len && /[0-9.]/.test(src[pos])) num += src[pos++];
          atomHtml = `<span class="m-num-lit">${num}</span>`;
        } else if (ch === "'") {
          let primes = "";
          while (pos < len && src[pos] === "'") {
            primes += "′";
            pos++;
          }
          html += `<sup class="m-prime">${primes}</sup>`;
          continue;
        } else if (ch === "+" || ch === "-") {
          pos++;
          const sym = ch === "-" ? "−" : "+";
          const isUnary = html === "" || /(?:m-op-rel|m-op-bin|m-delim|m-open-p|m-comma)">[^<]*<\/span>$/.test(html);
          html += isUnary ? `<span class="m-rm">${sym}</span>` : `<span class="m-op-bin">${sym}</span>`;
          continue;
        } else if (ch === "=" || ch === "<" || ch === ">") {
          pos++;
          html += `<span class="m-op-rel">${escapeHtml(ch)}</span>`;
          continue;
        } else if (ch === ",") {
          pos++;
          html += '<span class="m-comma">,</span>';
          continue;
        } else if (ch === "(" || ch === "[") {
          pos++;
          atomHtml = `<span class="m-open-p">${ch}</span>`;
        } else if (ch === ")" || ch === "]" || ch === "|" || ch === "!" || ch === "/") {
          pos++;
          atomHtml = `<span class="m-rm">${ch}</span>`;
        } else {
          pos++;
          atomHtml = `<span class="m-rm">${escapeHtml(ch)}</span>`;
        }

        // Check trailing subscripts and superscripts in any order (_ then ^ or ^ then _)
        let subHtml = null;
        let supHtml = null;
        while (pos < len) {
          skipSpaces();
          if (pos < len && src[pos] === "_" && subHtml === null) {
            pos++;
            subHtml = renderMathBlock(readGroupRaw());
          } else if (pos < len && src[pos] === "^" && supHtml === null) {
            pos++;
            supHtml = renderMathBlock(readGroupRaw());
          } else {
            break;
          }
        }

        if (isBigOp) {
          const isWord = /^[a-z]+$/.test(bigOpSym);
          html += `<span class="m-bigop-col">${supHtml !== null ? `<span class="m-bigop-sup">${supHtml}</span>` : ""}<span class="m-bigop-sym ${isWord ? "is-word" : ""}">${bigOpSym}</span>${subHtml !== null ? `<span class="m-bigop-sub">${subHtml}</span>` : ""}</span>`;
        } else if (isInt) {
          if (subHtml !== null || supHtml !== null) {
            html += `<span class="m-int-wrap">${atomHtml}<span class="m-int-lim"><span class="m-int-sup">${supHtml || ""}</span><span class="m-int-sub">${subHtml || ""}</span></span></span>`;
          } else {
            html += atomHtml;
          }
        } else if (subHtml !== null && supHtml !== null) {
          html += `<span class="m-atom">${atomHtml}<span class="m-subsup"><span class="m-sup">${supHtml}</span><span class="m-sub">${subHtml}</span></span></span>`;
        } else if (subHtml !== null) {
          html += `<span class="m-atom">${atomHtml}<sub class="m-sub-solo">${subHtml}</sub></span>`;
        } else if (supHtml !== null) {
          html += `<span class="m-atom">${atomHtml}<sup class="m-sup-solo">${supHtml}</sup></span>`;
        } else {
          html += atomHtml;
        }
      }
      return html;
    }

    return parseSequence(false);
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function showToast(message) {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2200);
  }

  global.UI = {
    icon: (name) => ICONS[name] || "",
    escapeHtml,
    formatRichText,
    formatMathText,
    renderMathBlock,
    formatDuration,
    showToast
  };
})(window);
