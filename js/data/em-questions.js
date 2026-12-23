(function (global) {
  global.QUIZ_BANK_PARTS = global.QUIZ_BANK_PARTS || [];

  /**
   * 工程数学 · 选择题高频专项题库（36 题：矩阵论 12 + 数值分析 12 + 数理统计 12）
   * 紧扣 2025-2026 真题(A) 选择题型与 2026-2027 考纲核心概念
   */
  const EM_QUESTIONS = [
    /* ==================== 第1章：矩阵论高频选择题（12题） ==================== */
    {
      id: "em-c1-q1",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 1,
      type: "single",
      knowledgeGroup: "正交矩阵与行列式运算",
      topic: "正交矩阵性质（2025A真题原题）",
      stem: "设 $A$ 是正交矩阵，则 $2A$、$A^*$（伴随矩阵）、$A + A^*$ 中哪些不是正交矩阵？",
      options: [
        { key: "A", text: "$2A$、$A^*$、$A + A^*$" },
        { key: "B", text: "$2A$、$A^*$" },
        { key: "C", text: "$2A$、$A + A^*$" },
        { key: "D", text: "$A^*$" }
      ],
      answer: ["C"],
      explanation: "正交矩阵满足 $A^{\\mathrm{T}} A = I$ 且 $|A| = \\pm 1$。因此伴随矩阵 $A^* = |A| A^{-1} = \\pm A^{\\mathrm{T}}$，验证 $(A^*)^{\\mathrm{T}} A^* = (\\pm A)(\\pm A^{\\mathrm{T}}) = I$，所以 $A^*$ 一定是正交矩阵；$2A$ 的行列模长变为 $2$，$A + A^*$ 可能为 $2I$ 或 $0$，均不是正交矩阵。",
      originalMistake: true
    },
    {
      id: "em-c1-q2",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 2,
      type: "single",
      knowledgeGroup: "正交矩阵与行列式运算",
      topic: "行列式运算（2025A真题原题）",
      stem: "设 $A$、$B$ 均为 $3$ 阶矩阵，$|A| = -2$，$|B| = 3$，则 $|3 A^2 B^{-1}| =$ ？",
      options: [
        { key: "A", text: "$36$" },
        { key: "B", text: "$4$" },
        { key: "C", text: "$12$" },
        { key: "D", text: "$6$" }
      ],
      answer: ["A"],
      explanation: "注意 $n$ 阶方阵数乘提系数要带 $n$ 次方：$|3 A^2 B^{-1}| = 3^3 \\cdot |A|^2 \\cdot |B|^{-1} = \\frac{27 \\times (-2)^2}{3} = 9 \\times 4 = 36$。",
      originalMistake: false
    },
    {
      id: "em-c1-q3",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 3,
      type: "single",
      knowledgeGroup: "实对称矩阵与二次型",
      topic: "实对称矩阵正交对角化",
      stem: "关于 $n$ 阶实对称矩阵 $A$ 的特征值与特征向量，下列结论错误的是？",
      options: [
        { key: "A", text: "实对称矩阵的所有特征值必为实数" },
        { key: "B", text: "属于不同特征值的特征向量必相互正交" },
        { key: "C", text: "任意实对称矩阵都一定能正交相似对角化" },
        { key: "D", text: "属于同一重特征值的任意两个线性无关特征向量必天然正交" }
      ],
      answer: ["D"],
      explanation: "属于同一重特征值解出的线性无关特征向量不一定正交，必须经过施密特正交化才能化为正交向量组，这是 2025A 真题三.1 的核心考点！",
      originalMistake: true
    },
    {
      id: "em-c1-q4",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 4,
      type: "single",
      knowledgeGroup: "实对称矩阵与二次型",
      topic: "实二次型矩阵写出",
      stem: "实二次型 $f(x_1, x_2, x_3) = x_1^2 + 4x_2^2 + x_3^2 - 4x_1 x_2 - 8x_1 x_3 - 4x_2 x_3$ 对应的实对称矩阵 $A$ 中，第 1 行第 3 列元素 $a_{13}$ 等于？",
      options: [
        { key: "A", text: "$-8$" },
        { key: "B", text: "$-4$" },
        { key: "C", text: "$4$" },
        { key: "D", text: "$-2$" }
      ],
      answer: ["B"],
      explanation: "对称矩阵的非对角元素 $a_{ij} = a_{ji}$ 等于二次型中交叉项 $x_i x_j$ 系数的一半，$\\frac{-8}{2} = -4$。",
      originalMistake: false
    },
    {
      id: "em-c1-q5",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 5,
      type: "single",
      knowledgeGroup: "矩阵分解（满秩/LU/QR/SVD）",
      topic: "满秩分解求法",
      stem: "利用行初等变换将 $m \\times n$ 矩阵 $A$ 化为 Hermite 行最简阶梯形 $H$ 来求满秩分解 $A = BC$ 时，矩阵 $B$ 与 $C$ 的正确取法是？",
      options: [
        { key: "A", text: "$B$ 取 $H$ 的主元列，$C$ 取原矩阵 $A$ 的前 $r$ 行" },
        { key: "B", text: "$B$ 取原矩阵 $A$ 中与 $H$ 非零行首非零元所在列对应的列，$C$ 取 $H$ 的前 $r$ 个非零行" },
        { key: "C", text: "$B$ 和 $C$ 都直接从 $H$ 中任意抽取" },
        { key: "D", text: "可同时使用初等行变换和列变换化简" }
      ],
      answer: ["B"],
      explanation: "矩阵论第 1 章 PPT（p.32）明确要求：仅用初等行变换化 $A$ 为 Hermite 阶梯形 $H$，$B$ 取原矩阵 $A$ 对应主元列，$C$ 取 $H$ 的前 $r$ 个非零行。",
      originalMistake: true
    },
    {
      id: "em-c1-q6",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 6,
      type: "single",
      knowledgeGroup: "方阵相似化简（Jordan/Householder）",
      topic: "Jordan 标准形块数",
      stem: "方阵 $A$ 的 Jordan 标准形中，对应特征值 $\\lambda_0$ 的 Jordan 块的总个数等于？",
      options: [
        { key: "A", text: "$\\lambda_0$ 的代数重数" },
        { key: "B", text: "$A$ 的不同特征值个数" },
        { key: "C", text: "$\\lambda_0$ 的几何重数（即属于 $\\lambda_0$ 的线性无关特征向量个数 $n - \\mathrm{rank}(\\lambda_0 I - A)$）" },
        { key: "D", text: "$\\mathrm{rank}(\\lambda_0 I - A)$" }
      ],
      answer: ["C"],
      explanation: "矩阵论第 2 章 PPT：子 Jordan 矩阵个数 $=$ 不同特征值个数；对应 $\\lambda_0$ 的 Jordan 块个数 $=$ 属于 $\\lambda_0$ 的线性无关特征向量个数（几何重数），且几何重数 $\\le$ 代数重数。",
      originalMistake: false
    },
    {
      id: "em-c1-q7",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 7,
      type: "single",
      knowledgeGroup: "方阵相似化简（Jordan/Householder）",
      topic: "Householder 反射阵性质",
      stem: "设 $u \\in \\mathbb{R}^n$ 为非零列向量，Householder 变换矩阵 $H = I - 2\\frac{u u^{\\mathrm{T}}}{u^{\\mathrm{T}} u}$ 不具备以下哪项性质？",
      options: [
        { key: "A", text: "对称性：$H^{\\mathrm{T}} = H$" },
        { key: "B", text: "正交性：$H^{\\mathrm{T}} H = I$" },
        { key: "C", text: "对合性：$H^2 = I$（即 $H^{-1} = H$）" },
        { key: "D", text: "正定性：$H$ 的所有特征值均为 $+1$" }
      ],
      answer: ["D"],
      explanation: "$Hu = u - 2u = -u$，故 $H$ 有特征值 $-1$（对应反射方向 $u$）和 $n - 1$ 重特征值 $+1$，因此 $|H| = -1$，不是正定矩阵。",
      originalMistake: false
    },
    {
      id: "em-c1-q8",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 8,
      type: "single",
      knowledgeGroup: "向量范数与矩阵范数",
      topic: "1-范数与∞-范数计算",
      stem: "设矩阵 $A = \\begin{bmatrix} 0 & -2 & 2 \\\\ 0 & 2 & -3 \\\\ 0 & 0 & 2 \\end{bmatrix}$，则 $\\|A\\|_1$（$1$-范数）和 $\\|A\\|_\\infty$（$\\infty$-范数）分别是？",
      options: [
        { key: "A", text: "$5$ 和 $7$" },
        { key: "B", text: "$7$ 和 $5$" },
        { key: "C", text: "$4$ 和 $5$" },
        { key: "D", text: "$5$ 和 $4$" }
      ],
      answer: ["B"],
      explanation: "$1$-范数（列和最大）$= \\max(0,\\; |-2| + |2|,\\; |2| + |-3| + |2|) = \\max(0, 4, 7) = 7$；$\\infty$-范数（行和最大）$= \\max(4, 5, 2) = 5$（这正是 2025A 真题三.3 中的迭代矩阵 $G$！）。",
      originalMistake: true
    },
    {
      id: "em-c1-q9",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 9,
      type: "single",
      knowledgeGroup: "矩阵分解（满秩/LU/QR/SVD）",
      topic: "Doolittle 三角分解充要条件",
      stem: "$n$ 阶方阵 $A$ 存在唯一 Doolittle 三角分解 $A = LU$（$L$ 为单位下三角矩阵，$U$ 为上三角矩阵）的充分必要条件是？",
      options: [
        { key: "A", text: "$A$ 为正交矩阵" },
        { key: "B", text: "$A$ 的所有顺序主子式均不为零" },
        { key: "C", text: "$A$ 的所有特征值均大于 $0$" },
        { key: "D", text: "$A$ 是严格对角占优矩阵" }
      ],
      answer: ["B"],
      explanation: "矩阵论第 5 章 & 数值分析第 2 章核心定理：各阶顺序主子式 $D_1, D_2, \\ldots, D_{n-1}$（可逆时含 $D_n$）均非零是唯一 $LU$ 分解存在的充要条件。",
      originalMistake: false
    },
    {
      id: "em-c1-q10",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 10,
      type: "single",
      knowledgeGroup: "矩阵分解（满秩/LU/QR/SVD）",
      topic: "奇异值与 2-范数关系",
      stem: "已知 $3 \\times 2$ 矩阵 $A$ 满足 $A^{\\mathrm{T}} A = \\begin{bmatrix} 5 & 2 \\\\ 2 & 5 \\end{bmatrix}$，则矩阵 $A$ 的非零奇异值与谱范数（$2$-范数）$\\|A\\|_2$ 分别是？",
      options: [
        { key: "A", text: "奇异值 $7$、$3$；$\\|A\\|_2 = 7$" },
        { key: "B", text: "奇异值 $\\sqrt{7}$、$\\sqrt{3}$；$\\|A\\|_2 = \\sqrt{7}$" },
        { key: "C", text: "奇异值 $5$、$2$；$\\|A\\|_2 = 5$" },
        { key: "D", text: "奇异值 $\\sqrt{5}$、$\\sqrt{2}$；$\\|A\\|_2 = \\sqrt{5}$" }
      ],
      answer: ["B"],
      explanation: "$A^{\\mathrm{T}} A$ 特征值为 $\\lambda_1 = 7,\\; \\lambda_2 = 3$，奇异值是其特征值的算术平方根 $\\sigma_1 = \\sqrt{7},\\; \\sigma_2 = \\sqrt{3}$；矩阵 $2$-范数等于最大奇异值 $\\sqrt{7}$。",
      originalMistake: false
    },
    {
      id: "em-c1-q11",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 11,
      type: "single",
      knowledgeGroup: "线性空间与线性变换",
      topic: "基变换与坐标变换",
      stem: "设线性空间 $V$ 的两组基满足基变换公式 $(\\beta_1, \\ldots, \\beta_n) = (\\alpha_1, \\ldots, \\alpha_n) C$（$C$ 为过渡矩阵）。若向量 $\\xi$ 在旧基 $\\alpha$ 下的坐标为 $x$，在新基 $\\beta$ 下的坐标为 $y$，则坐标变换关系为？",
      options: [
        { key: "A", text: "$x = Cy$（即 $y = C^{-1} x$）" },
        { key: "B", text: "$y = Cx$" },
        { key: "C", text: "$x = C^{\\mathrm{T}} y$" },
        { key: "D", text: "$x + y = C$" }
      ],
      answer: ["A"],
      explanation: "由 $\\xi = (\\alpha_1, \\ldots, \\alpha_n)x = (\\beta_1, \\ldots, \\beta_n)y = (\\alpha_1, \\ldots, \\alpha_n)Cy$ 及基的线性无关性，立即得 $x = Cy \\iff y = C^{-1} x$（口诀：新基乘 $C$，坐标逆乘 $C^{-1}$）。",
      originalMistake: false
    },
    {
      id: "em-c1-q12",
      course: "em",
      chapterId: "em-c1",
      chapterNum: 1,
      chapterTitle: "矩阵论核心客观题",
      weekLabel: "矩阵论",
      num: 12,
      type: "single",
      knowledgeGroup: "线性空间与线性变换",
      topic: "零空间与值空间维数定理",
      stem: "设线性变换 $T: \\mathbb{R}^5 \\to \\mathbb{R}^5$ 的值空间（像空间）$\\mathrm{Im}(T)$ 的维数为 $3$，则 $T$ 的零空间（核空间）$\\mathrm{Ker}(T)$ 的维数为？",
      options: [
        { key: "A", text: "$1$" },
        { key: "B", text: "$2$" },
        { key: "C", text: "$3$" },
        { key: "D", text: "$5$" }
      ],
      answer: ["B"],
      explanation: "由线性变换维数定理 $\\dim \\mathrm{Ker}(T) + \\dim \\mathrm{Im}(T) = \\dim(V) = 5$，故 $\\dim \\mathrm{Ker}(T) = 5 - 3 = 2$。",
      originalMistake: false
    },

    /* ==================== 第2章：数值分析高频选择题（12题） ==================== */
    {
      id: "em-c2-q1",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 1,
      type: "single",
      knowledgeGroup: "误差与有效数字",
      topic: "有效数字判定（2025A真题原题）",
      stem: "用 $1.1234$ 作为 $a = 1.1234567\\ldots$ 的近似值时，具有几位有效数字？",
      options: [
        { key: "A", text: "2 位" },
        { key: "B", text: "3 位" },
        { key: "C", text: "4 位" },
        { key: "D", text: "5 位" }
      ],
      answer: ["C"],
      explanation: "$|a - x^*| = 0.0000567\\ldots > 0.5 \\times 10^{-4}$，但 $\\le 0.5 \\times 10^{-3}$，故仅精确到小数点后第 3 位，从首位非零数起共 4 位有效数字（不能直接数小数位数！）。",
      originalMistake: true
    },
    {
      id: "em-c2-q2",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 2,
      type: "single",
      knowledgeGroup: "误差与有效数字",
      topic: "截断误差 vs 舍入误差",
      stem: "利用泰勒展开前 4 项 $1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!}$ 近似计算 $e^x$ 所产生的误差，以及计算机字长有限四舍五入产生的误差，分别属于？",
      options: [
        { key: "A", text: "舍入误差、截断误差" },
        { key: "B", text: "截断误差、舍入误差" },
        { key: "C", text: "模型误差、观测误差" },
        { key: "D", text: "两者都属于舍入误差" }
      ],
      answer: ["B"],
      explanation: "用有限过程替代无限数学极限（如截断泰勒级数、差商代导数）产生截断误差（方法误差）；因计算机字长有限引发的误差是舍入误差。",
      originalMistake: false
    },
    {
      id: "em-c2-q3",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 3,
      type: "single",
      knowledgeGroup: "误差与有效数字",
      topic: "数值算法设计要点",
      stem: "当 $x$ 非常小（接近 $0$）时，为避免两个相近数相减造成有效数字严重损失，表达式 $1 - \\cos x$ 应改写为？",
      options: [
        { key: "A", text: "$2\\sin^2\\left(\\frac{x}{2}\\right)$" },
        { key: "B", text: "$1 - \\sqrt{1 - \\sin^2 x}$" },
        { key: "C", text: "$\\cos 0 - \\cos x$" },
        { key: "D", text: "$\\frac{\\sin x}{\\tan x}$" }
      ],
      answer: ["A"],
      explanation: "当 $x \\to 0$ 时 $\\cos x \\approx 1$，直接算 $1 - \\cos x$ 会严重丢失有效数字；改用半角恒等式 $2\\sin^2\\left(\\frac{x}{2}\\right)$ 彻底消除相近数相减！",
      originalMistake: false
    },
    {
      id: "em-c2-q4",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 4,
      type: "single",
      knowledgeGroup: "线性方程组数值解法",
      topic: "选列主元 Gauss 消去法目的",
      stem: "在求解线性方程组 $Ax = b$ 时，采用「选列主元的 Gauss 消去法」而非顺序 Gauss 消去法，主要目的是？",
      options: [
        { key: "A", text: "将时间复杂度从 $O(n^3)$ 降为 $O(n)$" },
        { key: "B", text: "防止主元为零或绝对值过小导致大数除小数，控制乘子 $|m_{ik}| \\le 1$，抑制舍入误差放大" },
        { key: "C", text: "无需进行回代即可直接得出解" },
        { key: "D", text: "把非线性方程组转化为线性方程组" }
      ],
      answer: ["B"],
      explanation: "列主元保证每步消元乘子 $|m_{ik}| \\le 1$，有效防止小主元引起的数值不稳定与舍入误差爆炸。",
      originalMistake: false
    },
    {
      id: "em-c2-q5",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 5,
      type: "single",
      knowledgeGroup: "线性方程组数值解法",
      topic: "追赶法适用对象与复杂度",
      stem: "追赶法（Thomas 算法）专门用于高效求解哪类线性方程组，其计算量级别是？",
      options: [
        { key: "A", text: "稠密对称矩阵，$O(n^3)$" },
        { key: "B", text: "三对角线性方程组，$O(n)$" },
        { key: "C", text: "上三角方程组，$O(n^2)$" },
        { key: "D", text: "奇异无解方程组，$O(\\log n)$" }
      ],
      answer: ["B"],
      explanation: "三对角矩阵仅主对角与上下紧邻次对角非零，追赶法通过双对角 $LU$ 分解仅需 $O(n)$ 运算量（常用于三次样条插值三弯矩方程组求解）。",
      originalMistake: false
    },
    {
      id: "em-c2-q6",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 6,
      type: "single",
      knowledgeGroup: "线性方程组数值解法",
      topic: "迭代法收敛充要条件",
      stem: "线性方程组迭代法 $x^{(k+1)} = B x^{(k)} + g$ 对任意初始向量 $x^{(0)}$ 都收敛的充分必要条件是？",
      options: [
        { key: "A", text: "$\\|B\\|_\\infty < 1$" },
        { key: "B", text: "$\\|B\\|_1 < 1$" },
        { key: "C", text: "迭代矩阵的谱半径 $\\rho(B) < 1$" },
        { key: "D", text: "系数矩阵 $A$ 可逆" }
      ],
      answer: ["C"],
      explanation: "$\\|B\\| < 1$（任意一种算子范数小于 $1$）只是收敛的充分条件而非必要条件；谱半径 $\\rho(B) < 1$ 才是充要条件！",
      originalMistake: true
    },
    {
      id: "em-c2-q7",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 7,
      type: "single",
      knowledgeGroup: "非线性方程求根",
      topic: "不动点迭代几何意义（2025A真题原题）",
      stem: "用迭代法求方程 $f(x) = 0$ 的根，把方程 $f(x) = 0$ 表示成 $x = g(x)$，则 $f(x) = 0$ 的根是？",
      options: [
        { key: "A", text: "$y = g(x)$ 与 $x$ 轴交点的横坐标" },
        { key: "B", text: "$y = x$ 与 $x$ 轴的交点的横坐标" },
        { key: "C", text: "$y = x$ 与 $y = g(x)$ 的交点" },
        { key: "D", text: "$y = x$ 与 $y = g(x)$ 交点的横坐标" }
      ],
      answer: ["D"],
      explanation: "方程的根是一个实数（横坐标 $x^*$），几何上等于直线 $y = x$ 与曲线 $y = g(x)$ 交点的横坐标。",
      originalMistake: false
    },
    {
      id: "em-c2-q8",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 8,
      type: "single",
      knowledgeGroup: "非线性方程求根",
      topic: "Newton 迭代法收敛阶",
      stem: "关于 Newton 迭代法 $x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}$ 求解非线性方程 $f(x) = 0$，下列说法正确的是？",
      options: [
        { key: "A", text: "对任意初值 $x_0$ 都保证全局收敛" },
        { key: "B", text: "求单根（$f'(x^*) \\ne 0$）时具有局部二阶（平方）收敛性，但求重根时收敛阶退化为线性（$1$ 阶）" },
        { key: "C", text: "不需要计算导数 $f'(x)$" },
        { key: "D", text: "收敛速度一定慢于二分法" }
      ],
      answer: ["B"],
      explanation: "Newton 法在单根附近具有局部 $2$ 阶收敛性（极快），但对初值敏感（不保证全局收敛），且遇重根 $f'(x^*) = 0$ 退化为线性收敛。",
      originalMistake: false
    },
    {
      id: "em-c2-q9",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 9,
      type: "single",
      knowledgeGroup: "插值与最小二乘拟合",
      topic: "多项式插值唯一性与龙格现象",
      stem: "关于过 $n + 1$ 个互异节点的 $n$ 次插值多项式及分段低次插值，下列说法错误的是？",
      options: [
        { key: "A", text: "满足 $n + 1$ 个插值条件的次数不超过 $n$ 的插值多项式存在且唯一" },
        { key: "B", text: "插值节点越多、多项式次数越高，全局高次插值在区间端点处的误差就一定越小" },
        { key: "C", text: "三次样条插值既避免高次振荡，又保证了节点处 $0$、$1$、$2$ 阶导数光滑连续" },
        { key: "D", text: "最小二乘拟合不要求曲线严格经过每一个数据点，而是使误差平方和最小" }
      ],
      answer: ["B"],
      explanation: "高次多项式等距插值会出现剧烈的端点振荡（龙格现象 Runge Phenomenon），因此实际常用分段线性插值或三次样条插值。",
      originalMistake: false
    },
    {
      id: "em-c2-q10",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 10,
      type: "single",
      knowledgeGroup: "插值与最小二乘拟合",
      topic: "Lagrange 插值基函数性质",
      stem: "$n$ 次 Lagrange 插值基函数 $l_k(x)$（$k = 0, 1, \\ldots, n$）满足 $\\sum_{k=0}^{n} l_k(x)$ 恒等于？",
      options: [
        { key: "A", text: "$0$" },
        { key: "B", text: "$1$" },
        { key: "C", text: "$n$" },
        { key: "D", text: "$x^n$" }
      ],
      answer: ["B"],
      explanation: "令 $f(x) \\equiv 1$，因常函数的唯一 $n$ 次插值多项式就是 $1$ 本身，故 $\\sum_{k=0}^{n} 1 \\cdot l_k(x) \\equiv 1$，考场可用来秒检基函数有没有算错！",
      originalMistake: false
    },
    {
      id: "em-c2-q11",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 11,
      type: "single",
      knowledgeGroup: "数值微积分",
      topic: "常见求积公式代数精度排序",
      stem: "左矩形公式、中矩形公式、梯形公式、辛甫生（Simpson）公式的代数精度依次为？",
      options: [
        { key: "A", text: "0、1、1、3" },
        { key: "B", text: "0、0、1、2" },
        { key: "C", text: "1、1、2、3" },
        { key: "D", text: "0、2、1、4" }
      ],
      answer: ["A"],
      explanation: "左/右矩形仅对常数精确（0 次）；中矩形和梯形对线性函数精确（1 次）；辛甫生因对称性比 2 次多赚 1 阶，高达 3 次代数精度！",
      originalMistake: true
    },
    {
      id: "em-c2-q12",
      course: "em",
      chapterId: "em-c2",
      chapterNum: 2,
      chapterTitle: "数值分析核心客观题",
      weekLabel: "数值分析",
      num: 12,
      type: "single",
      knowledgeGroup: "数值微积分",
      topic: "数值微分步长与误差平衡",
      stem: "使用中心差商 $\\frac{f(x_0 + h) - f(x_0 - h)}{2h}$ 计算数值微分时，是不是步长 $h$ 越小总误差就一定越小？",
      options: [
        { key: "A", text: "是，$h$ 越小截断误差和舍入误差都同步趋近 $0$" },
        { key: "B", text: "不是，$h$ 过小会导致分子两相近数相减且除以极小 $h$，使舍入误差急剧放大，总误差先降后升" },
        { key: "C", text: "不是，$h$ 越大截断误差越小" },
        { key: "D", text: "中心差商没有任何误差" }
      ],
      answer: ["B"],
      explanation: "数值分析第 5 章 PPT 最后一页（p.65）专门强调：步长 $h$ 过小会引起灾难性舍入误差放大，存在一个最优折中步长。",
      originalMistake: false
    },

    /* ==================== 第3章：数理统计高频选择题（12题） ==================== */
    {
      id: "em-c3-q1",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 1,
      type: "single",
      knowledgeGroup: "三大抽样分布",
      topic: "F 分布构造（2025A真题原题）",
      stem: "设总体 $X \\sim N(0, \\sigma^2)$，取样 $X_1, X_2, \\ldots, X_{10}$，则 $\\frac{4(X_1^2 + X_2^2)}{\\sum_{i=3}^{10} X_i^2}$ 服从的分布是？",
      options: [
        { key: "A", text: "$F(2, 8)$" },
        { key: "B", text: "$F(8, 2)$" },
        { key: "C", text: "$\\chi^2(8)$" },
        { key: "D", text: "$t(8)$" }
      ],
      answer: ["A"],
      explanation: "分子 2 项除以 2、分母 8 项除以 8，比例因子 $\\frac{8}{2} = 4$ 恰好吻合 $F$ 分布定义，自由度顺序为（分子自由度，分母自由度）$= (2, 8)$。",
      originalMistake: false
    },
    {
      id: "em-c3-q2",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 2,
      type: "single",
      knowledgeGroup: "参数估计与估计量性质",
      topic: "无偏估计量判定（2025A真题原题）",
      stem: "设 $X_1, \\ldots, X_6$ 是总体 $X$（$E(X) = \\mu$）的简单随机样本，以下哪个统计量是 $\\mu$ 的无偏估计量？",
      options: [
        { key: "A", text: "$\\frac{1}{3}(X_1 + X_2 + X_3 + X_6)$" },
        { key: "B", text: "$\\frac{1}{6}(X_2 + X_3 + X_4 + X_5 + X_6)$" },
        { key: "C", text: "$\\frac{1}{5}(X_2 + X_3 + X_4 + X_5)$" },
        { key: "D", text: "$\\frac{1}{4}(X_1 + X_2 + X_3 + X_4)$" }
      ],
      answer: ["D"],
      explanation: "无偏性要求 $E(\\hat{\\mu}) = \\mu$，即各样本系数之和等于 $1$。仅 D 项 $4 \\times \\frac{1}{4} = 1$。",
      originalMistake: false
    },
    {
      id: "em-c3-q3",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 3,
      type: "single",
      knowledgeGroup: "参数估计与估计量性质",
      topic: "有效性比较（2024真题原题考点）",
      stem: "设 $\\hat{\\theta}_1$ 与 $\\hat{\\theta}_2$ 都是未知参数 $\\theta$ 的无偏估计量，称 $\\hat{\\theta}_1$ 比 $\\hat{\\theta}_2$ 更「有效」，是指？",
      options: [
        { key: "A", text: "$E(\\hat{\\theta}_1) > E(\\hat{\\theta}_2)$" },
        { key: "B", text: "$D(\\hat{\\theta}_1) \\le D(\\hat{\\theta}_2)$（方差更小）" },
        { key: "C", text: "$D(\\hat{\\theta}_1) \\ge D(\\hat{\\theta}_2)$（方差更大）" },
        { key: "D", text: "$\\hat{\\theta}_1$ 的计算步骤更少" }
      ],
      answer: ["B"],
      explanation: "在无偏估计量中，方差越小说明估计值越集中在真值附近，因而更有效（如 2024 真题第 8 题中 $N(0, \\sigma^2)$ 的 MLE $\\hat{\\sigma}^2 = \\frac{1}{n}\\sum_{i=1}^{n} X_i^2$ 比样本方差 $(S^*)^2$ 方差更小、更有效）。",
      originalMistake: false
    },
    {
      id: "em-c3-q4",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 4,
      type: "single",
      knowledgeGroup: "三大抽样分布",
      topic: "t 分布统计量识别",
      stem: "设 $X_1, \\ldots, X_n$ 为来自正态总体 $N(\\mu, \\sigma^2)$ 的样本（$\\sigma$ 未知），$\\bar{x}$ 与 $s$ 为样本均值与无偏样本标准差，则 $\\frac{\\bar{x} - \\mu}{s / \\sqrt{n}}$ 服从？",
      options: [
        { key: "A", text: "$N(0, 1)$" },
        { key: "B", text: "$t(n)$" },
        { key: "C", text: "$t(n - 1)$" },
        { key: "D", text: "$\\chi^2(n - 1)$" }
      ],
      answer: ["C"],
      explanation: "$\\sigma$ 已知时 $\\frac{\\bar{x} - \\mu}{\\sigma / \\sqrt{n}} \\sim N(0, 1)$；$\\sigma$ 未知用无偏标准差 $s$ 替代后自由度减 $1$，服从 $t(n - 1)$（2025A 真题三.5 核心公式）。",
      originalMistake: false
    },
    {
      id: "em-c3-q5",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 5,
      type: "single",
      knowledgeGroup: "三大抽样分布",
      topic: "F 分布倒数分位数性质",
      stem: "$F$ 分布的上侧分位数 $F_\\alpha(n_1, n_2)$ 与 $F_{1 - \\alpha}(n_1, n_2)$ 满足重要换算关系 $F_{1 - \\alpha}(n_1, n_2) =$ ？",
      options: [
        { key: "A", text: "$-F_\\alpha(n_1, n_2)$" },
        { key: "B", text: "$\\frac{1}{F_\\alpha(n_2, n_1)}$" },
        { key: "C", text: "$\\frac{1}{F_\\alpha(n_1, n_2)}$" },
        { key: "D", text: "$1 - F_\\alpha(n_2, n_1)$" }
      ],
      answer: ["B"],
      explanation: "若 $X \\sim F(n_1, n_2)$，则 $\\frac{1}{X} \\sim F(n_2, n_1)$，故下侧临界值等于「交换自由度后」上侧临界值的倒数！",
      originalMistake: true
    },
    {
      id: "em-c3-q6",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 6,
      type: "single",
      knowledgeGroup: "区间估计与假设检验",
      topic: "置信区间宽度影响因素",
      stem: "在正态总体均值 $\\mu$ 的双侧置信区间 $\\bar{x} \\pm u_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}$ 中，若保持样本量 $n$ 不变而提高置信度 $1 - \\alpha$（如从 95% 提高到 99%），则置信区间长度会？",
      options: [
        { key: "A", text: "变宽（精度降低）" },
        { key: "B", text: "变窄（精度提高）" },
        { key: "C", text: "保持不变" },
        { key: "D", text: "缩减为一点" }
      ],
      answer: ["A"],
      explanation: "置信度 $1 - \\alpha$ 越高，临界值 $u_{\\alpha/2}$ 越大（如 $1.96 \\to 2.58$），区间必然变宽；要想同时提高置信度和精度，只能增大样本量 $n$。",
      originalMistake: false
    },
    {
      id: "em-c3-q7",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 7,
      type: "single",
      knowledgeGroup: "区间估计与假设检验",
      topic: "单正态总体方差检验统计量",
      stem: "对正态总体 $N(\\mu, \\sigma^2)$ 检验原假设 $H_0: \\sigma^2 = \\sigma_0^2$（$\\mu$ 未知）时，所采用的检验统计量是？",
      options: [
        { key: "A", text: "$T = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}$" },
        { key: "B", text: "$\\chi^2 = \\frac{(n - 1)s^2}{\\sigma_0^2} \\sim \\chi^2(n - 1)$" },
        { key: "C", text: "$F = \\frac{s^2}{\\sigma_0^2} \\sim F(n, n)$" },
        { key: "D", text: "$Z = \\frac{s - \\sigma_0}{\\sqrt{n}}$" }
      ],
      answer: ["B"],
      explanation: "单个正态总体方差检验使用卡方统计量 $\\chi^2 = \\frac{(n - 1)s^2}{\\sigma_0^2}$，自由度为 $n - 1$。",
      originalMistake: false
    },
    {
      id: "em-c3-q8",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 8,
      type: "single",
      knowledgeGroup: "区间估计与假设检验",
      topic: "双总体一致性检验顺序",
      stem: "检验两个独立正态样本是否来自「同一正态总体」（方差均未知）时，规范的统计检验顺序是？",
      options: [
        { key: "A", text: "只需做两样本 $t$ 检验即可" },
        { key: "B", text: "先用 $F$ 检验判方差是否相等（齐性），通过后再用合并方差的两样本 $t$ 检验判均值是否相等" },
        { key: "C", text: "只需做 $\\chi^2$ 拟合优度检验" },
        { key: "D", text: "直接比较两个样本均值大小" }
      ],
      answer: ["B"],
      explanation: "2024 往年真题第 5 题核心步骤：同一正态总体需同时满足 $\\sigma_1^2 = \\sigma_2^2$ 且 $\\mu_1 = \\mu_2$，先 $F$ 检验再两样本 $t$ 检验。",
      originalMistake: false
    },
    {
      id: "em-c3-q9",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 9,
      type: "single",
      knowledgeGroup: "区间估计与假设检验",
      topic: "χ² 拟合优度检验自由度",
      stem: "将一枚六面骰子投掷 120 次检验各面是否等可能（无未知分布参数需估计），其 $\\chi^2$ 拟合优度检验统计量的自由度是？",
      options: [
        { key: "A", text: "$119$" },
        { key: "B", text: "$6$" },
        { key: "C", text: "$5$" },
        { key: "D", text: "$4$" }
      ],
      answer: ["C"],
      explanation: "$\\chi^2$ 拟合优度检验自由度 $\\mathrm{df} =$ 分组数 $k -$ 未知参数个数 $r - 1$。六面骰子 $k = 6,\\; r = 0 \\implies \\mathrm{df} = 6 - 1 = 5$（与样本量 120 无关！）。",
      originalMistake: true
    },
    {
      id: "em-c3-q10",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 10,
      type: "single",
      knowledgeGroup: "一元线性回归与方差分析",
      topic: "一元回归方差无偏估计自由度",
      stem: "在含 $n$ 组观测值的一元线性回归模型 $\\eta = a + bx + \\varepsilon$（$\\varepsilon \\sim N(0, \\sigma^2)$）中，残差平方和为 $Q$，则误差方差 $\\sigma^2$ 的无偏估计量是？",
      options: [
        { key: "A", text: "$\\frac{Q}{n}$" },
        { key: "B", text: "$\\frac{Q}{n - 1}$" },
        { key: "C", text: "$\\frac{Q}{n - 2}$" },
        { key: "D", text: "$\\frac{Q}{n - 3}$" }
      ],
      answer: ["C"],
      explanation: "一元线性回归估计了截距 $a$ 和斜率 $b$ 共 $2$ 个参数，因此残差平方和 $Q$ 的自由度为 $n - 2$，$\\hat{\\sigma}^2 = \\frac{Q}{n - 2}$。",
      originalMistake: false
    },
    {
      id: "em-c3-q11",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 11,
      type: "single",
      knowledgeGroup: "一元线性回归与方差分析",
      topic: "一元回归 F 检验与 t 检验等价关系",
      stem: "在一元线性回归方程显著性检验（$H_0: b = 0$）中，$F$ 检验统计量 $F$ 与 $t$ 检验统计量 $T$ 之间严格满足？",
      options: [
        { key: "A", text: "$F = T$" },
        { key: "B", text: "$F = T^2$" },
        { key: "C", text: "$F = 2T$" },
        { key: "D", text: "两者毫无关系" }
      ],
      answer: ["B"],
      explanation: "在一元回归中 $U = \\hat{b}^2 l_{xx}$，故 $F = \\frac{U}{\\hat{\\sigma}^2} = \\frac{\\hat{b}^2}{\\hat{\\sigma}^2 / l_{xx}} = T^2$，且临界值也满足 $F_\\alpha(1, n - 2) = \\left[t_{\\alpha/2}(n - 2)\\right]^2$，两检验完全等价！",
      originalMistake: false
    },
    {
      id: "em-c3-q12",
      course: "em",
      chapterId: "em-c3",
      chapterNum: 3,
      chapterTitle: "数理统计核心客观题",
      weekLabel: "数理统计",
      num: 12,
      type: "single",
      knowledgeGroup: "一元线性回归与方差分析",
      topic: "L_9(3^4) 正交表符号含义",
      stem: "在正交试验设计表 $L_9(3^4)$ 中，数字 $9$、$3$、$4$ 分别代表（  ）。",
      options: [
        { key: "A", text: "9 个因子、3 次试验、4 个水平" },
        { key: "B", text: "9 次试验、每个因子 3 个水平、最多可安排 4 个因子（4 列）" },
        { key: "C", text: "9 个水平、3 个因子、4 次重复" },
        { key: "D", text: "自由度为 9、3、4" }
      ],
      answer: ["B"],
      explanation: "$L_n(t^c)$ 中 $n = 9$ 为试验总次数（行数），$t = 3$ 为水平数，$c = 4$ 为最多列数（每个 $3$ 水平列自由度 $\\mathrm{df} = 3 - 1 = 2$，$4$ 列之和 $2 \\times 4 = 8 = 9 - 1$）。",
      originalMistake: false
    }
  ];

  global.QUIZ_BANK_PARTS.push(...EM_QUESTIONS);
})(window);
