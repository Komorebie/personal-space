(function (global) {
  const COURSE_ORDER = { ml: 0, dl: 1, em: 2 };
  const allQuestions = (global.QUIZ_BANK_PARTS || []).slice().sort((a, b) => {
    const ca = COURSE_ORDER[a.course] ?? 99;
    const cb = COURSE_ORDER[b.course] ?? 99;
    if (ca !== cb) return ca - cb;
    if (a.chapterNum !== b.chapterNum) return a.chapterNum - b.chapterNum;
    return a.num - b.num;
  });
  const byId = new Map();
  allQuestions.forEach((q, idx) => {
    q.globalIndex = idx;
    byId.set(q.id, q);
  });

  const COURSES = {
    all: {
      id: "all",
      name: "全部题库",
      shortName: "全部",
      subtitle: "机器学习 + 深度学习与AI + 工程数学三科综合",
      accent: "#2451C6"
    },
    ml: {
      id: "ml",
      name: "机器学习",
      shortName: "机器学习",
      subtitle: "第 2~12 周 10 套单元测试（191 单选 + 9 多选）",
      accent: "#2451C6"
    },
    dl: {
      id: "dl",
      name: "深度学习与人工智能",
      shortName: "深度学习与AI",
      subtitle: "7 套专题 + 补充题库（72 单选 + 53 多选 + 42 判断，共 167 题 · 另含 12 道简答与 52 名词解释）",
      accent: "#0D7C66"
    },
    em: {
      id: "em",
      name: "工程数学",
      shortName: "工程数学",
      subtitle: "矩阵论 + 数值分析 + 数理统计（真题卷 + 题型视频 + 考纲速记 + 36 客观题）",
      accent: "#6D28D9"
    }
  };

  const TYPE_LABELS = {
    single: "单选题",
    multiple: "多选题",
    judge: "判断题"
  };

  function filterByCourse(course) {
    if (!course || course === "all") return allQuestions.slice();
    return allQuestions.filter((q) => q.course === course);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function createChoicePermutation(keys) {
    const displayKeys = (Array.isArray(keys) && keys.length ? keys : ["A", "B", "C", "D"]).slice();
    const shuffledOrig = shuffleArray(displayKeys);
    const dispToOrig = {};
    const origToDisp = {};
    displayKeys.forEach((dk, idx) => {
      const ok = shuffledOrig[idx];
      dispToOrig[dk] = ok;
      origToDisp[ok] = dk;
    });
    return { displayKeys, dispToOrig, origToDisp };
  }

  function remapOptionRefs(text, origToDisp, options) {
    if (!text || !origToDisp) return text;
    const isMath = !!(options && options.isMath);
    let s = String(text);

    const tokens = [];
    const stash = (val) => {
      const id = tokens.length;
      tokens.push(val);
      return `\u0001R${id}\u0001`;
    };

    const mapGroup = (group) => {
      if (/^[A-D]{2,4}$/.test(group)) {
        return group
          .split("")
          .map((ch) => origToDisp[ch] || ch)
          .sort()
          .join("");
      }
      return group.replace(/[A-D]/g, (ch) => origToDisp[ch] || ch);
    };

    // 0. Protect LaTeX math spans ($$...$$ and $...$) from option-letter remapping
    s = s.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, (m) => stash(m));

    // 1. Explicit selection verbs: 故选 C, 严选 D, 选 ABCD, 只选 AB, 排除 A、B
    s = s.replace(
      /(故选|严选|应选|只选|全选|单选|多选|选|排除)(\s*)([A-D]{2,4}(?![A-Za-z0-9_])|[A-D](?:[、,，/和与][A-D])*(?![A-Za-z0-9_]))/g,
      (_, verb, sp, grp) => stash(verb + sp + mapGroup(grp))
    );

    // 2. Option letter followed by option-verdict words: D 正确, A 错, B 对, 仅 D 项, C 说的是, A 属于
    s = s.replace(
      /(?<![A-Za-z0-9_\u0001])([A-D](?:[、,，/和与][A-D])*)(\s*)(选项|项|正确|错误|错在|错|对|最正确|均正确|都正确|不对|是对|说法|描述|说的是|属于|对应|均错|都错|明显错)/g,
      (_, grp, sp, tail) => stash(mapGroup(grp) + sp + tail)
    );

    // 3. Explicit prefix 选项 / 注意 + option letter(s) (guard against math symbols)
    s = s.replace(
      /(选项|注意)(\s*)([A-D](?:[、,，/和与][A-D])*)(?![A-Za-z0-9_^²³*=·×+\-/(])/g,
      (_, pref, sp, grp) => stash(pref + sp + mapGroup(grp))
    );

    // 4. Parenthetical option tags in non-math (ML/DL) explanations: （B、C）, （D）, ，A）, B（信用审批）
    if (!isMath) {
      s = s.replace(
        /(（)([A-D](?:[、,，/][A-D])*)(）)/g,
        (_, l, grp, r) => stash(l + mapGroup(grp) + r)
      );
      s = s.replace(
        /(，)(\s*)([A-D](?:[、,，/][A-D])*)(）)/g,
        (_, comma, sp, grp, r) => stash(comma + sp + mapGroup(grp) + r)
      );
      s = s.replace(
        /(^|[。；！？、，：\s])([A-D])(（[^）\u0001]{2,}）)/g,
        (_, lead, ch, desc) => lead + stash((origToDisp[ch] || ch) + desc)
      );
    }

    let guard = 0;
    while (s.includes("\u0001R") && guard < 6) {
      s = s.replace(/\u0001R(\d+)\u0001/g, (_, idx) => tokens[Number(idx)]);
      guard++;
    }
    return s;
  }

  function shuffleChoiceQuestion(q) {
    if (!q) return q;
    const orig = byId.get(q.id) || q;
    if (orig.type === "judge" || !Array.isArray(orig.options) || orig.options.length <= 2) {
      const idMap = {};
      (orig.options || []).forEach((o) => {
        idMap[o.key] = o.key;
      });
      return Object.assign({}, orig, {
        options: (orig.options || []).map((o) => Object.assign({}, o)),
        answer: (orig.answer || []).slice(),
        _origToDisp: idMap,
        _dispToOrig: idMap
      });
    }

    const displayKeys = orig.options.map((o) => o.key);
    const shuffled = shuffleArray(orig.options);
    const origToDisp = {};
    const dispToOrig = {};
    const newOptions = shuffled.map((opt, idx) => {
      const dk = displayKeys[idx];
      origToDisp[opt.key] = dk;
      dispToOrig[dk] = opt.key;
      return { key: dk, text: opt.text, origKey: opt.key };
    });

    const newAnswer = (orig.answer || []).map((k) => origToDisp[k] || k).sort();
    const isMath = orig.course === "em";

    return Object.assign({}, orig, {
      options: newOptions,
      answer: newAnswer,
      explanation: remapOptionRefs(orig.explanation, origToDisp, { isMath }),
      mistakeTip: orig.mistakeTip ? remapOptionRefs(orig.mistakeTip, origToDisp, { isMath }) : orig.mistakeTip,
      _origToDisp: origToDisp,
      _dispToOrig: dispToOrig
    });
  }

  function computeStats(questions, storage) {
    const state = storage.getState();
    const total = questions.length;
    let answered = 0;
    let correct = 0;
    let wrongInBook = 0;
    let favCount = 0;
    let originalMistakeCount = 0;

    const wrongSet = new Set(state.wrongBook);
    const favSet = new Set(state.favorites);

    questions.forEach((q) => {
      const att = state.attempts[q.id];
      if (att) {
        answered++;
        if (att.isCorrect) correct++;
      }
      if (wrongSet.has(q.id)) wrongInBook++;
      if (favSet.has(q.id)) favCount++;
      if (q.originalMistake) originalMistakeCount++;
    });

    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const progress = total > 0 ? Math.round((answered / total) * 100) : 0;

    return {
      total,
      answered,
      unanswered: total - answered,
      correct,
      wrong: answered - correct,
      accuracy,
      progress,
      wrongInBook,
      favCount,
      originalMistakeCount
    };
  }

  function getChapters(course) {
    const qs = filterByCourse(course);
    const map = new Map();
    qs.forEach((q) => {
      if (!map.has(q.chapterId)) {
        map.set(q.chapterId, {
          chapterId: q.chapterId,
          course: q.course,
          courseName: COURSES[q.course].shortName,
          chapterNum: q.chapterNum,
          chapterTitle: q.chapterTitle,
          weekLabel: q.weekLabel,
          questions: [],
          groupsMap: new Map()
        });
      }
      const ch = map.get(q.chapterId);
      ch.questions.push(q);
      if (!ch.groupsMap.has(q.knowledgeGroup)) {
        ch.groupsMap.set(q.knowledgeGroup, {
          id: `${q.chapterId}::${q.knowledgeGroup}`,
          name: q.knowledgeGroup,
          course: q.course,
          courseName: COURSES[q.course].shortName,
          chapterId: q.chapterId,
          chapterTitle: q.chapterTitle,
          weekLabel: q.weekLabel,
          questions: [],
          topics: new Set()
        });
      }
      const grp = ch.groupsMap.get(q.knowledgeGroup);
      grp.questions.push(q);
      grp.topics.add(q.topic);
    });

    return Array.from(map.values()).map((ch) => {
      const typeCount = { single: 0, multiple: 0, judge: 0 };
      ch.questions.forEach((q) => {
        typeCount[q.type] = (typeCount[q.type] || 0) + 1;
      });
      return {
        chapterId: ch.chapterId,
        course: ch.course,
        courseName: ch.courseName,
        chapterNum: ch.chapterNum,
        chapterTitle: ch.chapterTitle,
        weekLabel: ch.weekLabel,
        questions: ch.questions,
        typeCount,
        groups: Array.from(ch.groupsMap.values()).map((g) => ({
          ...g,
          topics: Array.from(g.topics)
        }))
      };
    });
  }

  function getKnowledgeGroups(course) {
    const chapters = getChapters(course);
    const result = [];
    chapters.forEach((ch) => {
      ch.groups.forEach((g) => result.push(g));
    });
    return result;
  }

  function getOriginalMistakes(course) {
    return filterByCourse(course).filter((q) => q.originalMistake);
  }

  function getSupplementQuestions(course) {
    return filterByCourse(course).filter((q) => q.sourceTag === "补充题库");
  }

  function buildCustomTest(options, storage) {
    const {
      course = "all",
      count = 20,
      typeFilter = "all",
      strategy = "random"
    } = options;

    let pool = filterByCourse(course);
    if (typeFilter && typeFilter !== "all") {
      pool = pool.filter((q) => q.type === typeFilter);
    }

    const state = storage.getState();
    const wrongSet = new Set(state.wrongBook);
    const targetCount = Math.min(Math.max(1, Number(count) || 20), pool.length);

    let selected = [];
    if (strategy === "unanswered") {
      const unanswered = shuffleArray(pool.filter((q) => !state.attempts[q.id]));
      const answered = shuffleArray(pool.filter((q) => !!state.attempts[q.id]));
      selected = unanswered.concat(answered).slice(0, targetCount);
    } else if (strategy === "wrongFirst") {
      const wrong = shuffleArray(pool.filter((q) => wrongSet.has(q.id) || q.originalMistake));
      const rest = shuffleArray(pool.filter((q) => !wrongSet.has(q.id) && !q.originalMistake));
      selected = wrong.concat(rest).slice(0, targetCount);
    } else if (strategy === "originalMistake") {
      const orig = shuffleArray(pool.filter((q) => q.originalMistake));
      const rest = shuffleArray(pool.filter((q) => !q.originalMistake));
      selected = orig.concat(rest).slice(0, targetCount);
    } else if (strategy === "supplementFirst") {
      const supp = shuffleArray(pool.filter((q) => q.sourceTag === "补充题库"));
      const rest = shuffleArray(pool.filter((q) => q.sourceTag !== "补充题库"));
      selected = supp.concat(rest).slice(0, targetCount);
    } else {
      selected = shuffleArray(pool).slice(0, targetCount);
    }

    return {
      questions: selected,
      poolSize: pool.length
    };
  }

  global.QuizBank = {
    COURSES,
    TYPE_LABELS,
    allQuestions,
    getAll: filterByCourse,
    getById: (id) => byId.get(id) || null,
    getChapters,
    getKnowledgeGroups,
    getOriginalMistakes,
    getSupplementQuestions,
    computeStats,
    buildCustomTest,
    shuffleArray,
    createChoicePermutation,
    remapOptionRefs,
    shuffleChoiceQuestion
  };
})(window);
