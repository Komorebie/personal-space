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
    shuffleArray
  };
})(window);
