(function (global) {
  /**
   * 工程数学 · 按真题题型整理的 12 大计算专项（含 Bilibili/YouTube 精选视频）+ 2026-2027 考纲速记
   * 严格依据：《工程数学》考试提纲_矩阵论部分(2026-2027a)、数值分析部分考试提纲(2026版)、东华大学2021-2026往年真题卷
   */
  global.EM_CALC_TOPICS = [
    /* ==================== 一、矩阵论计算专项 ==================== */
    {
      id: "em-topic-quadratic",
      pillar: "矩阵论",
      examTag: "2025A 真题三.1 · 12分",
      title: "实二次型正交变换化标准形（含重特征值施密特正交化）",
      syllabusRef: "矩阵论第1章 · 特征值与正交相似对角化 / 实二次型",
      mustFormula:
        "$f(x) = x^{\\mathrm{T}} A x$（$A$ 为实对称矩阵，交叉项系数除 $2$ 填入非对角位）\n" +
        "正交变换 $x = Py$（$P^{\\mathrm{T}} P = I$）$\\implies f = \\lambda_1 y_1^2 + \\lambda_2 y_2^2 + \\lambda_3 y_3^2$\n" +
        "施密特正交化：$\\beta_1 = \\alpha_1$；$\\beta_2 = \\alpha_2 - \\frac{(\\alpha_2, \\beta_1)}{(\\beta_1, \\beta_1)}\\beta_1$；再单位化 $\\eta_i = \\frac{\\beta_i}{\\|\\beta_i\\|}$",
      steps: [
        "写出实对称矩阵 $A$（交叉项 $x_i x_j$ 的系数除以 $2$ 填在 $a_{ij}$ 和 $a_{ji}$）；若含待定参数且已知重特征值 $\\lambda_0$，直接用 $\\mathrm{rank}(\\lambda_0 I - A) = n - k$ 秒求参数！",
        "利用迹 $\\mathrm{tr}(A) = \\sum \\lambda_i$ 快速验证或求出剩余特征值，避免硬算高次行列式。",
        "对每个特征值解 $(\\lambda_i I - A)x = 0$ 求基础解系；不同特征值的特征向量天然正交，只需对「重特征值」解出的线性无关特征向量做施密特正交化。",
        "将全部正交特征向量单位化，按特征值顺序排成列构成正交矩阵 $P$，写出正交变换 $x = Py$ 及标准形 $f = \\sum \\lambda_i y_i^2$。"
      ],
      pitfall: "高频易错：交叉项系数忘记除以 $2$；重特征值求出的两个特征向量未做正交化就直接单位化；写 $P$ 的列顺序与标准形 $\\lambda$ 顺序不一致。",
      videos: [
        {
          platform: "Bilibili",
          title: "正交变换化二次型为标准形 & 施密特正交化例题精讲",
          url: "https://www.bilibili.com/video/BV1Gq4y1t7uy/"
        },
        {
          platform: "Bilibili",
          title: "重特征值施密特正交化与正交矩阵构造专项",
          url: "https://www.bilibili.com/video/BV1U5411h7EL/"
        }
      ]
    },
    {
      id: "em-topic-svd",
      pillar: "矩阵论",
      examTag: "2025A 真题三.2 · 12分",
      title: "矩阵奇异值分解（SVD：$A = U\\Sigma V^{\\mathrm{T}}$ 四步手算法）",
      syllabusRef: "矩阵论第5章 · 矩阵的奇异值分解",
      mustFormula:
        "$A_{m \\times n} = U_{m \\times m} \\Sigma_{m \\times n} V_{n \\times n}^{\\mathrm{T}}$（$U$、$V$ 为正交矩阵）\n" +
        "奇异值：$\\sigma_i = \\sqrt{\\lambda_i}$（$\\lambda_i$ 为 $A^{\\mathrm{T}} A$ 的非零特征值，从大到小排列）\n" +
        "左奇异向量：$u_i = \\frac{1}{\\sigma_i} A v_i$（$i = 1, \\ldots, r$）；若 $m > r$，解 $A^{\\mathrm{T}} u = 0$ 或与已有 $u_i$ 正交补齐",
      steps: [
        "算阶数较小的对称半正定矩阵 $A^{\\mathrm{T}} A$（如 $A$ 是 $3 \\times 2$，则 $A^{\\mathrm{T}} A$ 仅 $2 \\times 2$，计算量最小！）。",
        "求 $A^{\\mathrm{T}} A$ 的全部特征值 $\\lambda_1 \\ge \\lambda_2 \\ge \\cdots \\ge 0$，开方得奇异值 $\\sigma_i = \\sqrt{\\lambda_i}$，填入与 $A$ 同型（$m \\times n$）的 $\\Sigma$ 主对角线。",
        "求 $A^{\\mathrm{T}} A$ 对应的标准正交特征向量 $v_1, \\ldots, v_n$ 组成正交矩阵 $V = [v_1, \\ldots, v_n]$（注意最后公式是 $V^{\\mathrm{T}}$！）。",
        "对每个非零奇异值用 $u_i = \\frac{1}{\\sigma_i} A v_i$ 直接算出前 $r$ 列（保证符号严格匹配！）；若 $m > r$，通过解方程组 $u^{\\mathrm{T}} u_1 = 0, \\ldots, u^{\\mathrm{T}} u_r = 0$（或三维向量叉乘）并单位化补齐剩余列，组装 $U$。"
      ],
      pitfall: "致命易错：分别独立求 $AA^{\\mathrm{T}}$ 和 $A^{\\mathrm{T}} A$ 的特征向量容易导致正负号反掉，使 $U\\Sigma V^{\\mathrm{T}} \\ne A$！务必用 $u_i = \\frac{1}{\\sigma_i} A v_i$ 联动计算，最后顺手乘回去验算 $A = U\\Sigma V^{\\mathrm{T}}$。",
      videos: [
        {
          platform: "Bilibili",
          title: "【期末复习】工程数学矩阵论：矩阵的奇异值分解（UP：与惊喜不期而遇）",
          url: "https://www.bilibili.com/video/BV1po4y1i7ik/"
        },
        {
          platform: "Bilibili",
          title: "【线性代数教程】50-奇异值分解完整手算步骤（UP：芸学习）",
          url: "https://www.bilibili.com/video/BV1Gf4y1Z7dh/"
        },
        {
          platform: "YouTube",
          title: "Singular Value Decomposition (SVD) | Step-By-Step Worked Example",
          url: "https://www.youtube.com/watch?v=f8DVtPvqtwc"
        }
      ]
    },
    {
      id: "em-topic-qr-householder",
      pillar: "矩阵论",
      examTag: "2026 考纲必考 · 矩阵分解",
      title: "正交三角分解（QR 分解：施密特法 & Householder 变换）",
      syllabusRef: "矩阵论第2章 Householder 变换 & 第5章 正交三角分解",
      mustFormula:
        "$A = QR$（$Q$ 为正交矩阵 $Q^{\\mathrm{T}} Q = I$，$R$ 为主对角元非负的上三角矩阵）\n" +
        "Householder 反射阵：$H = I - 2\\frac{u u^{\\mathrm{T}}}{u^{\\mathrm{T}} u}$，其中 $u = x - y$（$\\|x\\| = \\|y\\|$），常用 $y = \\pm \\|x\\| e_1$\n" +
        "性质：$H^{\\mathrm{T}} = H$，$H^2 = I$（对称正交阵）",
      steps: [
        "方法一（施密特正交化法，$3 \\times 3$ 笔算最稳）：把 $A$ 的列向量 $\\alpha_1, \\alpha_2, \\alpha_3$ 做施密特正交化并单位化得 $q_1, q_2, q_3$ 组成 $Q$；再由 $R = Q^{\\mathrm{T}} A$ 直接算出上三角阵 $R$。",
        "方法二（Householder 变换法）：对第一列 $\\alpha_1$，令 $u_1 = \\alpha_1 - \\|\\alpha_1\\| e_1$（若首元为正则常选同号或加号防抵消，笔算常取让 $u$ 更整洁的符号），构造 $H_1 = I - 2\\frac{u_1 u_1^{\\mathrm{T}}}{u_1^{\\mathrm{T}} u_1}$。",
        "计算 $H_1 A$ 将第一列下方清零，再对右下角子矩阵构造 $H_2$（左上补 $1$ 扩成 $n$ 阶）消去第二列下方，得 $R = H_2 H_1 A$，$Q = H_1 H_2$。"
      ],
      pitfall: "Householder 阵 $H$ 是对称正交阵（$H^{-1} = H^{\\mathrm{T}} = H$），因此 $R = H_k \\cdots H_1 A$ 反推回 $A = H_1 \\cdots H_k R$，注意 $Q = H_1 H_2 \\cdots$ 的相乘顺序！",
      videos: [
        {
          platform: "Bilibili",
          title: "【速成】矩阵论 Householder 变换求 QR 分解（UP：工科狗Niko）",
          url: "https://www.bilibili.com/video/BV1vK411R7C4/"
        },
        {
          platform: "Bilibili",
          title: "矩阵论期末救命-必考题型总结：QR 分解",
          url: "https://www.bilibili.com/video/BV1AG411B7dY/"
        }
      ]
    },
    {
      id: "em-topic-jordan-fullrank",
      pillar: "矩阵论",
      examTag: "2026 考纲重点 · 相似与分解",
      title: "Jordan 标准形、矩阵满秩分解与三角分解（$LU$ / $LDL^{\\mathrm{T}}$）",
      syllabusRef: "矩阵论第1章 满秩分解 / 第2章 Jordan 标准形 / 第5章 三角分解",
      mustFormula:
        "满秩分解：$A_{m \\times n} = B_{m \\times r} C_{r \\times n}$（$r = \\mathrm{rank}(A)$，$B$ 列满秩，$C$ 行满秩）\n" +
        "Jordan 块个数 $=$ 线性无关特征向量个数（几何重数 $n - \\mathrm{rank}(\\lambda_0 I - A)$）\n" +
        "根向量链（广义特征向量）：$(A - \\lambda_0 I) x_1 = 0$，$(A - \\lambda_0 I) x_2 = x_1$，$\\ldots$",
      steps: [
        "【满秩分解 $A = BC$】：仅用「行初等变换」将 $A$ 化为行最简形（Hermite 阶梯形）$H$；取 $H$ 的前 $r$ 个非零行构成 $C$，取「原矩阵 $A$」中与 $H$ 主元列对应位置的 $r$ 列构成 $B$！",
        "【Jordan 标准形】：先求特征值及代数重数；对重特征值 $\\lambda_0$ 算几何重数 $g = n - \\mathrm{rank}(\\lambda_0 I - A)$ 确定 Jordan 块个数；$3$ 阶方阵只需看代数重数与几何重数即可瞬间唯一确定 Jordan 块阶数！",
        "【三角分解 $A = LU$ / $LDL^{\\mathrm{T}}$】：顺序主子式均非零时存在唯一 Doolittle 分解（$L$ 单位下三角、$U$ 上三角）；对称正定阵可用 $A = LDL^{\\mathrm{T}}$ 或 Cholesky 分解 $A = G G^{\\mathrm{T}}$。"
      ],
      pitfall: "满秩分解切记：$B$ 必须从「原矩阵 $A$」抽取主元对应列，而不是从化简后的阶梯形抽列！并且化简 $H$ 时绝对不能做列变换！",
      videos: [
        {
          platform: "Bilibili",
          title: "矩阵论 Jordan 标准形手算例题精讲",
          url: "https://www.bilibili.com/video/BV112z3YUE9D/"
        },
        {
          platform: "Bilibili",
          title: "矩阵理论：满秩分解与矩阵分解核心例题",
          url: "https://www.bilibili.com/video/BV1tnBWB6E4L/"
        },
        {
          platform: "Bilibili",
          title: "矩阵论矩阵分解（满秩/三角/正交）专题讲解",
          url: "https://www.bilibili.com/video/BV1Pe4y1K7Ue/"
        }
      ]
    },
    {
      id: "em-topic-norm-space",
      pillar: "矩阵论",
      examTag: "2025A 真题二.1 & 三.3(3) · 必考",
      title: "向量/矩阵范数计算 & 基变换、坐标变换与零空间/值空间",
      syllabusRef: "矩阵论第3章 范数 / 第6章 线性空间与线性变换",
      mustFormula:
        "向量范数：$\\|x\\|_1 = \\sum |x_i|$，$\\|x\\|_2 = \\sqrt{\\sum x_i^2}$，$\\|x\\|_\\infty = \\max |x_i|$\n" +
        "矩阵范数：$\\|A\\|_1 = \\max_j \\sum_i |a_{ij}|$（列和最大）；$\\|A\\|_\\infty = \\max_i \\sum_j |a_{ij}|$（行和最大）；\n" +
        "          $\\|A\\|_2 = \\sqrt{\\lambda_{\\max}(A^{\\mathrm{T}} A)}$（最大奇异值）；$\\|A\\|_F = \\sqrt{\\sum_i \\sum_j a_{ij}^2}$\n" +
        "坐标变换：若新基 $=$ 旧基 $\\cdot\\, C$（$C$ 为过渡矩阵），则坐标 $x = Cy \\iff y = C^{-1} x$\n" +
        "维数定理：$\\dim \\mathrm{Ker}(T) + \\dim \\mathrm{Im}(T) = \\dim(V)$（零空间维数 $+$ 值空间维数 $=$ 空间维数）",
      steps: [
        "【求向量在给定基下的坐标】：设 $\\beta = c_1 \\alpha_1 + c_2 \\alpha_2 + c_3 \\alpha_3$，直接对增广矩阵 $[\\alpha_1, \\alpha_2, \\alpha_3 \\mid \\beta]$ 做初等行变换化为 $[I \\mid c]$，右列即为坐标向量 $c$。",
        "【线性变换在基下的矩阵】：将变换作用在每个基向量上 $T(\\alpha_j)$，把像向量写成原基的线性组合，系数「按列」排入矩阵 $A$，即 $T(\\alpha_1, \\ldots, \\alpha_n) = (\\alpha_1, \\ldots, \\alpha_n) A$。",
        "【零空间与值空间】：$\\mathrm{Ker}(T)$ 对应齐次方程组 $Ax = 0$ 的解空间；$\\mathrm{Im}(T)$ 对应矩阵 $A$ 的列空间（求极大无关组即可）。",
        "【矩阵范数记忆口诀】：「$1$ 竖（列和最大）、$\\infty$ 横（行和最大）、$2$ 谱（最大奇异值）、$F$ 平方和开根」。"
      ],
      pitfall: "$1$-范数与 $\\infty$-范数千万别记反！数字「$1$」像一竖 → 列绝对值和最大；符号「$\\infty$」横着躺 → 行绝对值和最大！",
      videos: [
        {
          platform: "Bilibili",
          title: "矩阵论期末速成串讲：范数、线性空间基变换与线性变换",
          url: "https://www.bilibili.com/video/BV1tZ4y1j7Yr/"
        }
      ]
    },

    /* ==================== 二、数值分析计算专项 ==================== */
    {
      id: "em-topic-gauss-lu",
      pillar: "数值分析",
      examTag: "2025A 真题三.3(1) · 5分 + 考纲",
      title: "选列主元 Gauss 消去法、$LU$ 分解与三对角追赶法",
      syllabusRef: "数值分析第二部分 · 解线性方程组（1, 2）",
      mustFormula:
        "列主元选择：第 $k$ 步在当前列第 $k \\sim n$ 行中找 $|a_{ik}|$ 最大者所在行，与第 $k$ 行交换后再消元\n" +
        "$LU$（Doolittle）分解：$A = LU \\implies$ 先解下三角 $Ly = b$，再回代解上三角 $Ux = y$\n" +
        "追赶法（三对角阵）：先「追」（从上到下递推 $L$、$U$ 和 $y$），再「赶」（从下到上回代 $x$）",
      steps: [
        "【选列主元 Gauss 消去】：写出增广矩阵 $[A \\mid b]$；第 1 步在第 1 列找绝对值最大元换到第 1 行，乘以乘子 $m_{i1} = \\frac{a_{i1}}{a_{11}}$ 消去第 1 列下方；第 2 步在剩余第 $2 \\sim n$ 行的第 2 列再找最大元换到第 2 行消元……最后自底向上回代求解。",
        "【$LU$ 分解求解】：按「先算 $U$ 第 1 行 → 再算 $L$ 第 1 列 → 再算 $U$ 第 2 行 → 再算 $L$ 第 2 列」的交替顺序求 $L$（对角全 $1$）和 $U$；接着前代解 $Ly = b$，最后回代解 $Ux = y$。",
        "【三对角追赶法】：将三对角阵 $A$ 分解为双对角矩阵乘积 $A = LU$（$L$ 主对角为 $1$、次下对角为 $l_i$；$U$ 主对角为 $u_i$、次上对角直接照抄原矩阵 $c_i$），顺序递推 $u_i = b_i - l_i c_{i-1}$，复杂度仅 $O(n)$！"
      ],
      pitfall: "选列主元交换两行时，必须把增广矩阵右端常数项 $b$ 也同步交换！做完务必把最终解 $x$ 代回原方程组全部方程逐行验算（2025A 卷不少同学在此算错一个负号丢分）。",
      videos: [
        {
          platform: "Bilibili",
          title: "八分钟速成：选列主元高斯消去法例题演练",
          url: "https://www.bilibili.com/video/BV1Ds4y1o79u/"
        },
        {
          platform: "Bilibili",
          title: "数值分析期末总复习：LU 分解与三对角追赶法",
          url: "https://www.bilibili.com/video/BV15MZPB2EcX/"
        }
      ]
    },
    {
      id: "em-topic-jacobi-gs",
      pillar: "数值分析",
      examTag: "2025A 真题三.3(2)(3) · 7分",
      title: "Jacobi 迭代与 Gauss-Seidel 迭代格式、矩阵及收敛性判定",
      syllabusRef: "数值分析第二部分 · 解方程组的迭代法（3）",
      mustFormula:
        "分裂 $A = D + L + U$（$D$ 对角、$L$ 严格下三角、$U$ 严格上三角；注意部分教材写 $A = D - L - U$，符号需统一！）\n" +
        "Jacobi 迭代矩阵：$J = -D^{-1}(L + U)$，迭代式 $x^{(k+1)} = J x^{(k)} + D^{-1} b$\n" +
        "Gauss-Seidel 迭代矩阵：$G = -(D + L)^{-1} U$，迭代式 $x^{(k+1)} = G x^{(k)} + (D + L)^{-1} b$\n" +
        "收敛充要条件：谱半径 $\\rho(B) = \\max_i |\\lambda_i(B)| < 1$；充分条件：某种算子范数 $\\|B\\| < 1$ 或 $A$ 严格对角占优",
      steps: [
        "【写迭代格式】：从第 $i$ 个方程解出 $x_i = \\frac{1}{a_{ii}}\\left(b_i - \\sum_{j \\ne i} a_{ij} x_j\\right)$。右侧全部带旧上标 $(k)$ 就是 Jacobi 迭代；右侧 $j < i$ 的项立刻换新上标 $(k+1)$、$j > i$ 仍带 $(k)$ 就是 Gauss-Seidel 迭代！",
        "【求迭代矩阵 $J$ 和 $G$】：$J$ 可直接从 Jacobi 迭代式右侧系数读出（主对角全为 $0$）；$G = -(D + L)^{-1} U$，手算时可直接把 G-S 迭代式里的 $x_1^{(k+1)}$ 代入 $x_2^{(k+1)}$，再一起代入 $x_3^{(k+1)}$，彻底消去右侧 $(k+1)$ 项后直接读出系数矩阵 $G$（比硬求 $(D + L)^{-1}$ 快一倍且零出错！）",
        "【判断收敛性】：先算 $\\|G\\|_\\infty$（行和最大）和 $\\|G\\|_1$（列和最大）；若 $< 1$ 则直接判定收敛；若 $\\ge 1$ 不能直接说发散，必须求特征值算谱半径 $\\rho(G) = \\max_i |\\lambda_i|$：$< 1$ 收敛，$\\ge 1$ 发散！"
      ],
      pitfall: "超级高频坑：$\\|G\\|_\\infty \\ge 1$ 只是充分条件不满足，不能推出发散！必须计算谱半径 $\\rho(G)$ 才能下最终结论（2025A 卷 $G$ 恰好是上三角阵，主对角元直接就是特征值 $0, 2, 2$，瞬间得 $\\rho(G) = 2 \\ge 1$ 发散）。",
      videos: [
        {
          platform: "Bilibili",
          title: "数值分析：Jacobi 迭代法与高斯-赛德尔（G-S）迭代法精讲",
          url: "https://www.bilibili.com/video/BV14m411973f/"
        },
        {
          platform: "Bilibili",
          title: "雅可比与高斯-赛德尔迭代法的收敛性判定（范数与谱半径）",
          url: "https://www.bilibili.com/video/BV16W4y1W7DA/"
        },
        {
          platform: "YouTube",
          title: "Jacobi and Gauss-Seidel Iterative Methods | Step-by-Step Numerical Analysis",
          url: "https://www.youtube.com/watch?v=JKHw2g6vskM"
        }
      ]
    },
    {
      id: "em-topic-error-newton",
      pillar: "数值分析",
      examTag: "2025A 真题一.3/4 + 考纲必背 *",
      title: "有效数字/误差限估算 & 非线性方程迭代法（二分法 / Newton 法 *）",
      syllabusRef: "数值分析第一部分（误差）& 第三部分（迭代法解方程）",
      mustFormula:
        "有效数字定义：若 $|x - x^*| \\le \\frac{1}{2} \\times 10^{m - n + 1}$（首非零位为 $10^m$），则 $x^*$ 有 $n$ 位有效数字\n" +
        "二分法步数估计：$|x_k - x^*| \\le \\frac{b - a}{2^{k+1}} \\le \\varepsilon$\n" +
        "不动点迭代 $x_{k+1} = g(x_k)$ 局部收敛充分条件：$|g'(x^*)| < 1$；若 $g'(x^*) = \\cdots = g^{(p-1)}(x^*) = 0$ 且 $g^{(p)}(x^*) \\ne 0$ 为 $p$ 阶收敛\n" +
        "★ 必背 Newton 迭代法公式：$x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}$（单根局部 $2$ 阶平方收敛）",
      steps: [
        "【有效数字秒杀】：写出精确值与近似值之差 $|x - x^*|$，写成科学计数法，看它是否 $\\le 0.5 \\times 10^{-k}$，能满足的最大小数位 $k$ 即为准确小数位，从第一个非零数字数到该位即有效数字位数。",
        "【收敛性与收敛阶】：求迭代函数导数 $g'(x)$，验证在包含根的区间上 $|g'(x)| \\le L < 1$（压缩映像定理保证全局收敛）；求收敛阶就对 $g(x)$ 在根 $x^*$ 处逐阶求导，首个非零导数的阶数即为收敛阶。",
        "【Newton 迭代手算】：写 $f(x)$ 和 $f'(x)$，化简迭代式 $x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}$（例如求 $\\sqrt{a}$ 化为 $x_{k+1} = \\frac{1}{2}\\left(x_k + \\frac{a}{x_k}\\right)$），带计算器逐代算 2~3 步即可达高精度。"
      ],
      pitfall: "注意 2025A 真题一.3 陷阱：$1.1234$ 近似 $1.1234567\\ldots$，误差为 $0.0000567 > 0.00005$，第 4 位小数「4」是不准确的，只能算到小数第 3 位「3」，故只有 4 位有效数字而非 5 位！",
      videos: [
        {
          platform: "Bilibili",
          title: "数值分析期末速成：误差/有效数字、二分法与牛顿迭代法",
          url: "https://www.bilibili.com/video/BV1x24y1U7xi/"
        }
      ]
    },
    {
      id: "em-topic-interp-spline",
      pillar: "数值分析",
      examTag: "2025A 真题三.4 · 12分 + 考纲必背 *",
      title: "Lagrange 插值（含余项 *）、三次样条插值与最小二乘拟合",
      syllabusRef: "数值分析第四部分 · 插值与拟合（1, 2, 3, 4）",
      mustFormula:
        "★ 必背 Lagrange 插值：$L_n(x) = \\sum_{k=0}^{n} y_k l_k(x)$，基函数 $l_k(x) = \\prod_{\\substack{j=0 \\\\ j \\ne k}}^{n} \\frac{x - x_j}{x_k - x_j}$\n" +
        "★ 必背插值余项：$R_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!} \\prod_{k=0}^{n} (x - x_k)$（线性插值 $n = 1$: $|R_1(x)| \\le \\frac{M_2}{8}h^2$）\n" +
        "三次样条条件：每个子区间为 $\\le 3$ 次多项式，且在每个内节点满足 $S$、$S'$、$S''$ 均连续（三连续！）\n" +
        "最小二乘线性拟合 $y = a + bx$ 法方程组：$n a + \\left(\\sum x_i\\right) b = \\sum y_i$；$\\left(\\sum x_i\\right) a + \\left(\\sum x_i^2\\right) b = \\sum x_i y_i$",
      steps: [
        "【三次样条求待定系数（2025A 真题三.4 经典套路）】：只需在内节点 $x_k$ 处分别列出左极限 $=$ 右极限的三个条件：$S(x_k^-) = S(x_k^+)$、$S'(x_k^-) = S'(x_k^+)$、$S''(x_k^-) = S''(x_k^+)$，直接解简单线性方程即可秒出未知系数！",
        "【低阶 Lagrange 插值与余项】：先写每个基函数 $l_k(x)$（分子不含 $x - x_k$，分母把 $x$ 换成 $x_k$），求和得 $L_n(x)$；算余项上界时，求 $|f^{(n+1)}(x)|$ 在区间上的最大值 $M_{n+1}$，再乘 $\\frac{\\left|\\prod (x - x_k)\\right|}{(n+1)!}$。",
        "【分段线性插值选步长】：利用最大误差上界 $|R_1(x)| \\le \\frac{M_2}{8}h^2 \\le \\varepsilon$，反解出 $h \\le \\sqrt{\\frac{8\\varepsilon}{M_2}}$。",
        "【最小二乘拟合】：若是 $y = A e^{Bx}$ 等非线性曲线，先两边取对数 $\\ln y = \\ln A + Bx$ 线性化，再列法方程组求解。"
      ],
      pitfall: "分段线性插值余项分母是 $8$（来自 $\\max |(x - x_0)(x - x_1)| = \\frac{h^2}{4}$ 再除以 $2! = 2$，得 $\\frac{h^2}{8}$），考纲明确列出「分段线性插值余项及步长选取」，务必牢记 $\\frac{M_2}{8}h^2$！",
      videos: [
        {
          platform: "Bilibili",
          title: "数值分析：拉格朗日插值与牛顿插值期末干货（UP：哇叽在这里）",
          url: "https://www.bilibili.com/video/BV1Ha411w7ry/"
        },
        {
          platform: "Bilibili",
          title: "数值分析：三次样条插值概念与手算例题精讲",
          url: "https://www.bilibili.com/video/BV1HA1aB6ErF/"
        },
        {
          platform: "Bilibili",
          title: "数值分析期末速成：插值与最小二乘拟合全解",
          url: "https://www.bilibili.com/video/BV1mX4y1878e/"
        },
        {
          platform: "YouTube",
          title: "Natural Cubic Spline Interpolation Worked Example",
          url: "https://www.youtube.com/watch?v=yOUst2672qo"
        }
      ]
    },
    {
      id: "em-topic-quadrature",
      pillar: "数值分析",
      examTag: "2025A 真题二.2 + 考纲必背 *",
      title: "代数精度推导求积公式、梯形/辛甫生（Simpson）公式 * 与数值微分",
      syllabusRef: "数值分析第五部分 · 数值微积分（1, 2）",
      mustFormula:
        "★ 必背五大求积公式（区间 $[a, b]$，$h = b - a$）：\n" +
        "  • 左矩形：$h \\cdot f(a)$ [精度 0]   • 右矩形：$h \\cdot f(b)$ [精度 0]   • 中矩形：$h \\cdot f\\left(\\frac{a + b}{2}\\right)$ [精度 1]\n" +
        "  • 梯形公式：$\\frac{h}{2}\\left[f(a) + f(b)\\right]$ [精度 1]\n" +
        "  • 辛甫生(Simpson)公式：$\\frac{h}{6}\\left[f(a) + 4f\\left(\\frac{a + b}{2}\\right) + f(b)\\right]$ [精度 3!]\n" +
        "数值微分差商：向前 $\\frac{f(x_0 + h) - f(x_0)}{h}$；向后 $\\frac{f(x_0) - f(x_0 - h)}{h}$；中心 $\\frac{f(x_0 + h) - f(x_0 - h)}{2h}$（精度最高 $O(h^2)$）",
      steps: [
        "【用代数精度推导求积系数/节点】：有 $k$ 个待定未知数，就依次令 $f(x) = 1, x, x^2, \\ldots, x^{k-1}$，代入「精确积分 $\\int_a^b f(x)\\,\\mathrm{d}x =$ 求积公式 $\\sum w_i f(x_i)$」列出 $k$ 个方程解出参数。",
        "【检验代数精度阶数】：将求得的公式继续代入更高次幂 $f(x) = x^k, x^{k+1}, \\ldots$，直到左右两边不相等为止，最后一次相等的次数 $m$ 即为代数精度。",
        "【复化梯形 / 复化辛甫生公式】：区间 $n$ 等分，步长 $h = \\frac{b - a}{n}$；复化梯形系数「首尾 $1$，中间全 $2$」乘 $\\frac{h}{2}$；复化辛甫生（分点须为偶数 $2m$）系数「首尾 $1$，奇数点 $4$，偶数内点 $2$」乘 $\\frac{h}{3}$。"
      ],
      pitfall: "单区间 Simpson 公式分母是 $6$（$\\frac{b - a}{6}\\left[f(a) + 4f\\left(\\frac{a + b}{2}\\right) + f(b)\\right]$），若写成半步长 $h = \\frac{b - a}{2}$ 则是 $\\frac{h}{3}\\left[f(a) + 4f\\left(\\frac{a + b}{2}\\right) + f(b)\\right]$，千万别把区间全长 $(b - a)$ 当成步长 $h$ 代入 $\\frac{h}{3}$！",
      videos: [
        {
          platform: "Bilibili",
          title: "数值分析总复习：代数精度、梯形/辛甫生求积与数值微分",
          url: "https://www.bilibili.com/video/BV15MZPB2EcX/"
        }
      ]
    },

    /* ==================== 三、数理统计计算专项 ==================== */
    {
      id: "em-topic-hypo-test",
      pillar: "数理统计",
      examTag: "2025A 真题三.5 · 12分 + 往年高频",
      title: "假设检验（单/双总体 $Z$、$t$、$\\chi^2$、$F$ 检验）与区间估计 / 经验分布",
      syllabusRef: "东华大学 2021–2026 历年真题核心必考大题",
      mustFormula:
        "1) 单总体均值（$\\sigma$ 已知）：$Z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}} \\sim N(0, 1)$；95% CI：$\\bar{x} \\pm 1.96\\frac{\\sigma}{\\sqrt{n}}$\n" +
        "2) 单总体均值（$\\sigma$ 未知）：$T = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} \\sim t(n - 1)$；双侧拒绝域 $|T| \\ge t_{\\alpha/2}(n - 1)$\n" +
        "3) 单总体方差检验：$\\chi^2 = \\frac{(n - 1)s^2}{\\sigma_0^2} \\sim \\chi^2(n - 1)$（右侧检验拒绝域 $\\chi^2 \\ge \\chi^2_\\alpha(n - 1)$）\n" +
        "4) 双总体一致性：先 $F = \\frac{s_1^2}{s_2^2} \\sim F(n_1 - 1,\\, n_2 - 1)$ 检方差齐性；若齐性，合并 $s_w^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}$，再用两样本 $T = \\frac{\\bar{x} - \\bar{y}}{s_w\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}} \\sim t(n_1 + n_2 - 2)$",
      steps: [
        "【写规范五步走拿满步骤分】：① 明确原假设 $H_0$ 与备择假设 $H_1$（看清双侧 $\\ne$ 还是单侧 $>$ / $<$）；② 选定检验统计量并写出在 $H_0$ 下的分布与自由度；③ 由 $\\alpha$ 查题干给定的临界值写出拒绝域；④ 代入样本均值/标准差算出统计量观测值；⑤ 比较落点，给出「拒绝 $H_0$」或「不能拒绝 $H_0$」的业务结论。",
        "【区分 $s$ 与 $s^*$】：在东华往年试卷中，$s$ 或 $s^*$ 通常表示无偏样本标准差（分母 $n - 1$），检验统计量分母为 $\\frac{s}{\\sqrt{n}}$；若 $n$ 很大（如 $n = 100$）且题干未给 $t$ 分位数仅给 $u_\\alpha = -1.645$，可用正态近似 $Z$ 检验。",
        "【经验分布函数 $F_n(x)$】：把样本观测值从小到大排序，统计每个跳跃点的累计频数除以 $n$，写成左闭右开分段阶梯函数（$x < x_{(1)}$ 为 $0$，$x \\ge x_{(n)}$ 为 $1$）。"
      ],
      pitfall: "注意分位数记号差异！有的试卷给上侧分位数 $t_{0.025}(15) = 2.1315$，而 2021/2024 试卷给的是下侧分位数 $u_{\\alpha/2} = -1.96$、$t_{\\alpha/2}(8) = -2.306$（带负号！），使用时看清正负号取绝对值即可，千万别被符号迷惑。",
      videos: [
        {
          platform: "Bilibili",
          title: "宋浩《概率论与数理统计》：假设检验（Z/t/χ²/F 检验）与置信区间全解",
          url: "https://www.bilibili.com/video/BV11t4y1y73n/"
        }
      ]
    },
    {
      id: "em-topic-anova-ortho",
      pillar: "数理统计",
      examTag: "2025A 真题三.6 · 13分（压轴大题！）",
      title: "正交试验设计 $L_9(3^4)$ 与方差分析表（ANOVA 显著因子判定）",
      syllabusRef: "2025A 真题压轴 13 分题（带计算器稳拿满分！）",
      mustFormula:
        "总和 $T = \\sum_{i=1}^{9} y_i$；校正项 $\\mathrm{CT} = \\frac{T^2}{9}$；总平方和 $\\mathrm{SS}_T = \\sum y_i^2 - \\frac{T^2}{9}$（$\\mathrm{df}_T = 8$）\n" +
        "某列（因子 $A/B/C$ 或空白列 $e$）水平和：$T_1, T_2, T_3$（各由 $3$ 个试验相加，验算 $T_1 + T_2 + T_3 = T$！）\n" +
        "列平方和：$\\mathrm{SS}_j = \\frac{T_1^2 + T_2^2 + T_3^2}{3} - \\frac{T^2}{9}$（每个三水平列 $\\mathrm{df}_j = 3 - 1 = 2$）\n" +
        "均方 $\\mathrm{MS}_j = \\frac{\\mathrm{SS}_j}{\\mathrm{df}_j}$；$F$ 比 $F_j = \\frac{\\mathrm{MS}_j}{\\mathrm{MS}_e}$；与临界值 $F_\\alpha(\\mathrm{df}_j, \\mathrm{df}_e)$ 比较判显著性",
      steps: [
        "【第 1 步算 $T_1, T_2, T_3$ 与验算】：对 $A$、$B$、$C$、空白四列，分别把水平为 $1$、$2$、$3$ 对应的 $3$ 个试验结果 $y_i$ 相加填入 $T_1$、$T_2$、$T_3$；立刻检查每列是否满足 $T_1 + T_2 + T_3 = T$（这一步验算能消灭 99% 的粗心错误！）。",
        "【第 2 步算各列平方和 $\\mathrm{SS}$】：先算 $\\mathrm{CT} = \\frac{T^2}{9}$；每列算 $\\mathrm{SS}_j = \\frac{T_1^2 + T_2^2 + T_3^2}{3} - \\mathrm{CT}$；把空白列的 $\\mathrm{SS}$ 作为误差平方和 $\\mathrm{SS}_e$。立刻验算 $\\mathrm{SS}_A + \\mathrm{SS}_B + \\mathrm{SS}_C + \\mathrm{SS}_e$ 是否严格等于 $\\mathrm{SS}_T = \\sum y_i^2 - \\mathrm{CT}$！",
        "【第 3 步填方差分析表】：自由度 $\\mathrm{df}$ 依次填 $2, 2, 2, 2$，总和 $8$；均方 $\\mathrm{MS} = \\frac{\\mathrm{SS}}{2}$；$F$ 比 $= \\frac{\\mathrm{MS}_{\\text{因子}}}{\\mathrm{MS}_e}$。",
        "【第 4 步判定显著因子】：将 $F_A, F_B, F_C$ 与题干给定的 $F_{0.05}(2, 2) = 19$ 比较（$\\ge 19$ 则显著，否则不显著；若某因子 $\\mathrm{MS}$ 极接近 $\\mathrm{MS}_e$ 且题目允许合并误差列，可补充说明合并后检验）。"
      ],
      pitfall: "压轴题 13 分计算量集中但规律极强！带好计算器，务必执行两大金标准验算：① 每列 $T_1 + T_2 + T_3 = T$；② 四列平方和相加 $\\mathrm{SS}_A + \\mathrm{SS}_B + \\mathrm{SS}_C + \\mathrm{SS}_e = \\mathrm{SS}_T$，全对即稳拿满分！",
      videos: [
        {
          platform: "Bilibili",
          title: "数理统计：正交试验设计与 L_9(3^4) 方差分析表手算教程",
          url: "https://www.bilibili.com/video/BV1KaUUBiESC/"
        },
        {
          platform: "Bilibili",
          title: "正交试验极差分析与方差分析显著因子例题精讲",
          url: "https://www.bilibili.com/video/BV1Tb42177b3/"
        }
      ]
    },
    {
      id: "em-topic-reg-mle",
      pillar: "数理统计",
      examTag: "2025A 真题二.3 + 历年真题 6/7/8",
      title: "一元线性回归（显著性检验/控制区间）& 矩估计/极大似然估计/$\\chi^2$ 拟合优度",
      syllabusRef: "2025A 填空 + 2021–2025 往年真题必考大题",
      mustFormula:
        "一元回归：$\\hat{b} = \\frac{l_{xy}}{l_{xx}}$，$\\hat{a} = \\bar{y} - \\hat{b}\\bar{x}$；回归平方和 $U = \\hat{b} \\cdot l_{xy}$，残差平方和 $Q = l_{yy} - U$\n" +
        "方差无偏估计：$\\hat{\\sigma}^2 = \\frac{Q}{n - 2}$；$F$ 统计量 $F = \\frac{U}{Q / (n - 2)} \\sim F(1, n - 2)$；$t = \\frac{\\hat{b}}{\\sqrt{\\hat{\\sigma}^2 / l_{xx}}} \\sim t(n - 2)$（且 $t^2 = F$！）\n" +
        "$\\chi^2$ 拟合优度（骰子均匀检验）：$\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i} \\sim \\chi^2(k - 1)$\n" +
        "MLE 边界型（如 $x > \\alpha$ 或 $\\theta - \\frac{1}{2} < x < \\theta + \\frac{1}{2}$）：似然函数含示性函数，不能求导，直接用次序统计量 $X_{(1)}$ 或 $X_{(n)}$ 求极值！",
      steps: [
        "【一元线性回归三板斧】：① 先算 $\\bar{x}, \\bar{y}, l_{xx} = \\sum (x_i - \\bar{x})^2, l_{xy} = \\sum (x_i - \\bar{x})(y_i - \\bar{y}), l_{yy} = \\sum (y_i - \\bar{y})^2$ 得 $\\hat{b}, \\hat{a}$ 与 $\\hat{\\sigma}^2 = \\frac{Q}{n - 2}$；② 用 $F = \\frac{U}{\\hat{\\sigma}^2}$ 或 $t = \\frac{\\hat{b}}{\\sqrt{\\hat{\\sigma}^2 / l_{xx}}}$ 检 $H_0: b = 0$ 显著性；③ 预测区间 $\\hat{y}_0 \\pm t_{\\alpha/2}(n - 2) \\cdot \\hat{\\sigma} \\sqrt{1 + \\frac{1}{n} + \\frac{(x_0 - \\bar{x})^2}{l_{xx}}}$（若近似控制忽略根号内后两项即 $\\hat{y}_0 \\pm t \\cdot \\hat{\\sigma}$ 夹在目标区间内解 $x$ 范围）。",
        "【矩估计 & 极大似然估计】：矩估计令 $E(X) = \\bar{x}$ 解出参数；常规 MLE 写似然 $L(\\theta) \\to$ 取对数 $\\ln L \\to$ 求导令 $0$；若参数出现在积分/定义域端点（如移位指数 $x > \\alpha$），直接由 $L(\\alpha)$ 单调递增且 $\\alpha \\le \\min(X_i)$ 得 $\\hat{\\alpha}_L = X_{(1)}$！",
        "【无偏性检验】：算 $E(\\hat{\\theta})$ 是否恒等于 $\\theta$；注意样本最小值 $X_{(1)}$ 对移位指数分布有 $E(X_{(1)}) = \\alpha + \\frac{1}{n} \\ne \\alpha$（有偏，但渐近无偏）。"
      ],
      pitfall: "东华大学往年真题特别爱考「非正规边界型 MLE」（如移位指数 $e^{-(x - \\alpha)}$ 和均匀分布 $U\\left(\\theta - \\frac{1}{2},\\, \\theta + \\frac{1}{2}\\right)$），千万不要盲目对 $\\ln L$ 求导，一定要写出示性条件 $\\alpha \\le \\min(x_i)$！",
      videos: [
        {
          platform: "Bilibili",
          title: "矩估计与极大似然估计（MLE）通俗精讲与无偏性判断",
          url: "https://www.bilibili.com/video/BV1w8411m7H3/"
        },
        {
          platform: "Bilibili",
          title: "【高等回归分析】一元线性回归参数估计、显著性检验与预测区间",
          url: "https://www.bilibili.com/video/BV1dC4y1z7wv/"
        },
        {
          platform: "Bilibili",
          title: "一元线性回归 F 检验与显著性精讲",
          url: "https://www.bilibili.com/video/BV12v411w7Pz/"
        }
      ]
    }
  ];

  /**
   * 2026-2027《工程数学》官方考试提纲全项对照表（含数值分析标 * 必记公式与数理统计高频考点）
   */
  global.EM_SYLLABUS = [
    {
      pillar: "矩阵论",
      subtitle: "依据 2026-2027a《工程数学》考试提纲—矩阵论部分（以 PPT 和课后作业为主）",
      items: [
        {
          id: "ems-m1",
          chapter: "第1章 线性代数基本知识（不含复数矩阵）",
          mustFormula: false,
          points: [
            "向量与向量空间、Cauchy-Schwarz 不等式、向量正交与单位化",
            "矩阵运算、可逆矩阵、伴随矩阵 $A^* = |A| A^{-1}$、行列式性质（如 $|kA| = k^n |A|$）、正交矩阵判定（$A^{\\mathrm{T}} A = I,\\; |A| = \\pm 1$）",
            "矩阵的初等变换及其应用：行最简形（Hermite 阶梯形）求「矩阵的满秩分解 $A = BC$」",
            "齐次与非齐次线性方程组的一般解（通解 $=$ 特解 $+$ 齐次基础解系线性组合）",
            "特征值与特征向量、实对称矩阵的正交相似对角化（含施密特正交化）",
            "实二次型：用正交变换 $x = Py$ 将二次型化为标准形（2025A 真题三.1）"
          ]
        },
        {
          id: "ems-m2",
          chapter: "第2章 方阵的相似化简",
          mustFormula: false,
          points: [
            "Jordan 标准形：代数重数与几何重数关系、子 Jordan 矩阵与 Jordan 块个数、广义特征向量（根向量链）求法",
            "Householder 变换（初等反射变换）：$H = I - 2\\frac{u u^{\\mathrm{T}}}{u^{\\mathrm{T}} u}$ 将任意非零向量 $x$ 反射为同模长目标向量 $y$（如 $\\pm \\|x\\| e_1$）"
          ]
        },
        {
          id: "ems-m3",
          chapter: "第3章 向量范数和矩阵范数",
          mustFormula: true,
          points: [
            "常见向量范数：$1$-范数（绝对值和）、$2$-范数（欧氏模长）、$\\infty$-范数（最大绝对分量）",
            "常见矩阵范数（考纲要求：会计算即可）：$1$-范数（列绝对值和最大）、$\\infty$-范数（行绝对值和最大）、$2$-范数（$\\sqrt{\\lambda_{\\max}(A^{\\mathrm{T}} A)}$）、$F$-范数（全体元素平方和开根）",
            "谱半径 $\\rho(A) = \\max_i |\\lambda_i|$ 与算子范数关系：$\\rho(A) \\le \\|A\\|$（配合数值分析迭代收敛判定必考！）"
          ]
        },
        {
          id: "ems-m5",
          chapter: "第5章 矩阵分解",
          mustFormula: true,
          points: [
            "方阵的三角分解：Doolittle 分解 $A = LU$（存在唯一充要条件：各阶顺序主子式非零）、正定阵 $A = LDL^{\\mathrm{T}}$ 与 Cholesky 分解",
            "方阵的正交三角分解（QR 分解）：$A = QR$（施密特正交化法 / Householder 变换法）",
            "矩阵的奇异值分解（SVD）：$A = U\\Sigma V^{\\mathrm{T}}$，先求 $A^{\\mathrm{T}} A$ 得 $V$ 与 $\\sigma_i = \\sqrt{\\lambda_i}$，再用 $u_i = \\frac{1}{\\sigma_i} A v_i$ 求 $U$（2025A 真题三.2）"
          ]
        },
        {
          id: "ems-m6",
          chapter: "第6章 线性空间和线性变换",
          mustFormula: false,
          points: [
            "线性空间的基与维数、基变换过渡矩阵 $C$ 与坐标变换公式 $x = Cy$（2025A 真题二.1）",
            "子空间的交与和、维数定理 $\\dim(V_1 + V_2) = \\dim(V_1) + \\dim(V_2) - \\dim(V_1 \\cap V_2)$",
            "线性变换的定义与在给定基下的矩阵表示 $A$（像向量坐标按列排布）",
            "线性变换的零空间 $\\mathrm{Ker}(T)$（对应 $Ax = 0$ 解空间）与值空间 $\\mathrm{Im}(T)$（对应 $A$ 列空间）及维数定理 $\\dim \\mathrm{Ker}(T) + \\dim \\mathrm{Im}(T) = n$"
          ]
        }
      ]
    },
    {
      pillar: "数值分析",
      subtitle: "依据《工程数学》数值分析部分考试提纲（2026版）· 标注 ★ 为考纲星号必记公式 · 笔试务必带计算器！",
      items: [
        {
          id: "ems-n1",
          chapter: "第一部分 误差",
          mustFormula: true,
          points: [
            "舍入误差（字长有限四舍五入）与截断误差（无限过程用有限近似，如泰勒截断）的概念及估计方法",
            "误差限 $\\varepsilon(x^*)$、相对误差限 $\\varepsilon_r(x^*)$、准确位数与「有效数字」判定（2025A 真题一.3 高频易错！）",
            "数值算法设计要点：避免两相近数相减、避免小分母除大数、防止大数吃小数、减少运算次数（秦九韶算法）"
          ]
        },
        {
          id: "ems-n2",
          chapter: "第二部分 解线性方程组",
          mustFormula: false,
          points: [
            "顺序 Gauss 消去法、选列主元 Gauss 消去法（抑制舍入误差传播，2025A 真题三.3(1)）、三对角方程组追赶法（$O(n)$）",
            "直接三角分解法（$LU$ / Doolittle 分解求解 $Ax = b$）",
            "Jacobi 迭代法与 Gauss-Seidel（G-S）迭代法的分量格式、迭代矩阵 $J / G$ 与收敛性判定（谱半径 $\\rho < 1$、范数 $\\|B\\| < 1$、严格对角占优；2025A 真题三.3(2)(3)）"
          ]
        },
        {
          id: "ems-n3",
          chapter: "第三部分 迭代法解方程",
          mustFormula: true,
          points: [
            "二分法：连续介值定理判有根区间，第 $k$ 步误差界 $\\frac{b - a}{2^{k+1}} \\le \\varepsilon$ 反求迭代次数",
            "不动点迭代 $x = g(x)$ 的几何意义（$y = x$ 与 $y = g(x)$ 交点横坐标，2025A 真题一.4）、压缩映像收敛条件 $|g'(x)| \\le L < 1$ 与收敛阶判定",
            "★ 必记公式：Newton 迭代法 $x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}$（单根局部二阶收敛；重根降为线性收敛）"
          ]
        },
        {
          id: "ems-n4",
          chapter: "第四部分 插值与拟合",
          mustFormula: true,
          points: [
            "★ 必记公式：低阶 Lagrange 插值公式 $L_n(x) = \\sum_{k=0}^{n} y_k l_k(x)$ 及余项公式 $R_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!} \\prod_{k=0}^{n} (x - x_k)$（余项考纲要求掌握计算，不要求推导）",
            "分段线性插值：最大误差界 $|R_1(x)| \\le \\frac{M_2}{8}h^2$ 及步长 $h$ 选取",
            "三次样条插值的概念（分段 $\\le 3$ 次 $+$ 节点 $S, S', S''$ 连续 $+$ 边界条件）与待定系数/三弯矩求法（2025A 真题三.4）",
            "最小二乘拟合的基本原理（使误差平方和最小）与法方程组（含非线性化为线性拟合）"
          ]
        },
        {
          id: "ems-n5",
          chapter: "第五部分 数值微积分",
          mustFormula: true,
          points: [
            "用代数精度（令 $f(x) = 1, x, x^2, \\ldots$ 精确成立）推导求积公式系数与节点，并判定求积公式代数精度阶数",
            "★ 必记常见求积公式（$[a, b],\\; h = b - a$）：左矩形 $h \\cdot f(a)$、右矩形 $h \\cdot f(b)$、中矩形 $h \\cdot f\\left(\\frac{a + b}{2}\\right)$、梯形 $\\frac{h}{2}[f(a) + f(b)]$、辛甫生(Simpson) $\\frac{h}{6}\\left[f(a) + 4f\\left(\\frac{a + b}{2}\\right) + f(b)\\right]$",
            "数值微分差商公式：向前 $\\frac{f(x_0 + h) - f(x_0)}{h}$（2025A 真题二.2）、向后 $\\frac{f(x_0) - f(x_0 - h)}{h}$、中心 $\\frac{f(x_0 + h) - f(x_0 - h)}{2h}$"
          ]
        }
      ]
    },
    {
      pillar: "数理统计",
      subtitle: "依据东华大学 2021–2026 历年《工程数学》真题高频考点提炼",
      items: [
        {
          id: "ems-s1",
          chapter: "一、分布函数、三大抽样分布与估计量性质",
          mustFormula: true,
          points: [
            "分段分布函数 $F(x)$ 利用连续性/规范性求待定常数，求导得密度函数 $f(x)$ 及期望 $E(X)$、方差 $D(X)$（2021/2024 真题第1题）",
            "三大抽样分布构造：$\\chi^2(n)$、$t(n)$、$F(n_1, n_2)$ 自由度与系数配凑（2025A 真题一.5、2024 真题第2题）",
            "无偏估计量判定 $E(\\hat{\\theta}) = \\theta$、有效性（方差越小越有效）与相合性；经验分布函数 $F_n(x)$ 与总体均值置信区间"
          ]
        },
        {
          id: "ems-s2",
          chapter: "二、参数估计与假设检验",
          mustFormula: true,
          points: [
            "矩估计（令总体矩等于样本矩）与极大似然估计（常规求导型 $+$ 边界次序统计量型如 $X_{(1)}$）",
            "单正态总体均值 $Z / t$ 检验（2025A 真题三.5）、方差 $\\chi^2$ 检验；双正态总体方差 $F$ 检验 $+$ 均值两样本 $t$ 检验",
            "$\\chi^2$ 拟合优度检验（检验骰子/正四面体是否均匀，$\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$，自由度 $k - 1$）"
          ]
        },
        {
          id: "ems-s3",
          chapter: "三、一元线性回归与正交试验方差分析",
          mustFormula: true,
          points: [
            "一元线性回归：$\\hat{b} = \\frac{l_{xy}}{l_{xx}},\\; \\hat{a} = \\bar{y} - \\hat{b}\\bar{x}$（2025A 真题二.3），$\\hat{\\sigma}^2 = \\frac{Q}{n - 2}$，回归显著性 $F / t$ 检验与预测控制范围",
            "正交试验 $L_9(3^4)$ 方差分析表：水平和 $T_1 / T_2 / T_3 \\to$ 平方和 $\\mathrm{SS} \\to$ 自由度 $\\mathrm{df} \\to$ 均方 $\\mathrm{MS} \\to F$ 比与 $F_\\alpha$ 比较找显著因子（2025A 真题三.6 压轴 13 分！）"
          ]
        }
      ]
    }
  ];

  /* ==================== 必背数学公式表（按手写/卷面标准排版） ==================== */
  global.EM_MUST_FORMULAS = [
    /* ---------- 一、数值分析（考纲打 ★ 必背置顶） ---------- */
    {
      id: "emf-na-newton",
      pillar: "数值分析",
      starred: true,
      title: "Newton（牛顿）迭代法",
      lines: [
        { tex: "x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}" }
      ]
    },
    {
      id: "emf-na-lagrange",
      pillar: "数值分析",
      starred: true,
      wide: true,
      title: "低阶 Lagrange 插值公式",
      lines: [
        {
          label: "一般式",
          tex: "L_n(x) = \\sum_{k=0}^{n} y_k\\,l_k(x), \\quad l_k(x) = \\prod_{\\substack{j=0 \\\\ j \\ne k}}^{n} \\frac{x - x_j}{x_k - x_j}"
        },
        {
          label: "线性插值",
          tex: "L_1(x) = y_0\\frac{x - x_1}{x_0 - x_1} + y_1\\frac{x - x_0}{x_1 - x_0}"
        },
        {
          label: "二次插值",
          tex: "L_2(x) = y_0\\frac{(x - x_1)(x - x_2)}{(x_0 - x_1)(x_0 - x_2)} + y_1\\frac{(x - x_0)(x - x_2)}{(x_1 - x_0)(x_1 - x_2)} + y_2\\frac{(x - x_0)(x - x_1)}{(x_2 - x_0)(x_2 - x_1)}"
        }
      ]
    },
    {
      id: "emf-na-remainder",
      pillar: "数值分析",
      starred: true,
      wide: true,
      title: "Lagrange 插值余项公式",
      lines: [
        {
          label: "一般式",
          tex: "R_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\prod_{k=0}^{n}(x - x_k)"
        },
        {
          label: "一次 / 二次",
          tex: "R_1(x) = \\frac{f''(\\xi)}{2!}(x - x_0)(x - x_1), \\quad R_2(x) = \\frac{f'''(\\xi)}{3!}(x - x_0)(x - x_1)(x - x_2)"
        }
      ]
    },
    {
      id: "emf-na-quadrature",
      pillar: "数值分析",
      starred: true,
      wide: true,
      title: "常见数值求积公式",
      lines: [
        {
          label: "左 / 右矩形",
          tex: "\\int_{a}^{b} f(x)\\,\\mathrm{d}x \\approx (b - a)f(a), \\quad \\int_{a}^{b} f(x)\\,\\mathrm{d}x \\approx (b - a)f(b)"
        },
        {
          label: "中矩形",
          tex: "\\int_{a}^{b} f(x)\\,\\mathrm{d}x \\approx (b - a)\\,f\\left(\\frac{a + b}{2}\\right)"
        },
        {
          label: "梯形公式",
          tex: "\\int_{a}^{b} f(x)\\,\\mathrm{d}x \\approx \\frac{b - a}{2}\\left[f(a) + f(b)\\right]"
        },
        {
          label: "辛甫生公式",
          tex: "\\int_{a}^{b} f(x)\\,\\mathrm{d}x \\approx \\frac{b - a}{6}\\left[f(a) + 4f\\left(\\frac{a + b}{2}\\right) + f(b)\\right]"
        }
      ]
    },
    {
      id: "emf-na-piecewise",
      pillar: "数值分析",
      starred: false,
      title: "分段线性插值误差界",
      lines: [
        {
          tex: "|R_1(x)| \\le \\frac{M_2}{8}h^2, \\quad M_2 = \\max_{x \\in [a,b]} |f''(x)|"
        }
      ]
    },
    {
      id: "emf-na-diff",
      pillar: "数值分析",
      starred: false,
      wide: true,
      title: "数值微分三类差商公式",
      lines: [
        {
          label: "向前差商",
          tex: "f'(x_0) \\approx \\frac{f(x_0 + h) - f(x_0)}{h}"
        },
        {
          label: "向后差商",
          tex: "f'(x_0) \\approx \\frac{f(x_0) - f(x_0 - h)}{h}"
        },
        {
          label: "中心差商",
          tex: "f'(x_0) \\approx \\frac{f(x_0 + h) - f(x_0 - h)}{2h}"
        }
      ]
    },
    {
      id: "emf-na-error",
      pillar: "数值分析",
      starred: false,
      wide: true,
      title: "有效数字与函数误差传播公式",
      lines: [
        {
          label: "有效数字",
          tex: "|x^* - x| \\le \\frac{1}{2} \\times 10^{m - n + 1}"
        },
        {
          label: "绝对误差限",
          tex: "\\varepsilon(y^*) \\approx \\sum_{i=1}^{n} \\left|\\frac{\\partial f}{\\partial x_i}\\right|\\varepsilon(x_i^*)"
        },
        {
          label: "相对误差限",
          tex: "\\varepsilon_r(y^*) \\approx \\sum_{i=1}^{n} \\left|\\frac{\\partial f}{\\partial x_i} \\cdot \\frac{x_i}{y}\\right|\\varepsilon_r(x_i^*)"
        }
      ]
    },
    {
      id: "emf-na-bisection",
      pillar: "数值分析",
      starred: false,
      title: "二分法误差界与不动点收敛条件",
      lines: [
        {
          label: "二分法",
          tex: "|x^* - x_k| \\le \\frac{b - a}{2^{k+1}} \\le \\varepsilon"
        },
        {
          label: "不动点",
          tex: "g([a,b]) \\subseteq [a,b], \\quad \\max_{x \\in [a,b]} |g'(x)| \\le L < 1"
        }
      ]
    },
    {
      id: "emf-na-iter",
      pillar: "数值分析",
      starred: false,
      wide: true,
      title: "Jacobi 与 Gauss-Seidel 迭代矩阵及收敛判定",
      lines: [
        {
          label: "矩阵拆分",
          tex: "A = D + L + U"
        },
        {
          label: "Jacobi",
          tex: "x^{(k+1)} = Jx^{(k)} + D^{-1}b, \\quad J = -D^{-1}(L + U)"
        },
        {
          label: "Gauss-Seidel",
          tex: "x^{(k+1)} = Gx^{(k)} + (D + L)^{-1}b, \\quad G = -(D + L)^{-1}U"
        },
        {
          label: "收敛判定",
          tex: "|a_{ii}| > \\sum_{j \\ne i} |a_{ij}| \\implies \\text{收敛}, \\quad \\rho(B) = \\max_{i} |\\lambda_i| < 1 \\iff \\text{收敛}"
        }
      ]
    },

    /* ---------- 二、矩阵论 ---------- */
    {
      id: "emf-mt-ortho",
      pillar: "矩阵论",
      starred: false,
      title: "正交矩阵、伴随矩阵与行列式公式",
      lines: [
        {
          tex: "A^{\\mathrm{T}}A = I \\iff A^{-1} = A^{\\mathrm{T}}, \\quad |A| = \\pm 1"
        },
        {
          tex: "A^* = |A|A^{-1}, \\quad |kA| = k^n|A|, \\quad |AB| = |A||B|"
        }
      ]
    },
    {
      id: "emf-mt-quad",
      pillar: "矩阵论",
      starred: false,
      wide: true,
      title: "正交变换化实二次型与施密特正交化",
      lines: [
        {
          label: "标准形",
          tex: "f(x) = x^{\\mathrm{T}}Ax \\xrightarrow{x = Py} f = \\lambda_1 y_1^2 + \\lambda_2 y_2^2 + \\lambda_3 y_3^2"
        },
        {
          label: "施密特正交化",
          tex: "\\beta_1 = \\alpha_1, \\quad \\beta_2 = \\alpha_2 - \\frac{(\\alpha_2, \\beta_1)}{(\\beta_1, \\beta_1)}\\beta_1, \\quad \\eta_i = \\frac{\\beta_i}{\\|\\beta_i\\|}"
        }
      ]
    },
    {
      id: "emf-mt-svd",
      pillar: "矩阵论",
      starred: false,
      title: "矩阵奇异值分解（SVD）",
      lines: [
        {
          tex: "A_{m \\times n} = U_{m \\times m}\\Sigma_{m \\times n}V_{n \\times n}^{\\mathrm{T}}"
        },
        {
          tex: "\\sigma_i = \\sqrt{\\lambda_i(A^{\\mathrm{T}}A)}, \\quad u_i = \\frac{1}{\\sigma_i}Av_i"
        }
      ]
    },
    {
      id: "emf-mt-householder",
      pillar: "矩阵论",
      starred: false,
      title: "Householder 镜像变换矩阵",
      lines: [
        {
          tex: "H = I - 2uu^{\\mathrm{T}} \\quad (\\|u\\|_2 = 1), \\quad u = \\frac{x - y}{\\|x - y\\|_2}"
        },
        {
          tex: "H^{\\mathrm{T}} = H, \\quad H^2 = I, \\quad H^{-1} = H"
        }
      ]
    },
    {
      id: "emf-mt-norms",
      pillar: "矩阵论",
      starred: false,
      wide: true,
      title: "常见向量范数与矩阵范数",
      lines: [
        {
          label: "向量范数",
          tex: "\\|x\\|_1 = \\sum_{i=1}^{n}|x_i|, \\quad \\|x\\|_2 = \\sqrt{\\sum_{i=1}^{n}x_i^2}, \\quad \\|x\\|_\\infty = \\max_{1 \\le i \\le n}|x_i|"
        },
        {
          label: "1 / ∞ 范数",
          tex: "\\|A\\|_1 = \\max_{j}\\sum_{i=1}^{n}|a_{ij}|, \\quad \\|A\\|_\\infty = \\max_{i}\\sum_{j=1}^{n}|a_{ij}|"
        },
        {
          label: "2 / F 范数",
          tex: "\\|A\\|_2 = \\sqrt{\\lambda_{\\mathrm{max}}(A^{\\mathrm{T}}A)}, \\quad \\|A\\|_F = \\sqrt{\\sum_{i=1}^{m}\\sum_{j=1}^{n}a_{ij}^2}"
        }
      ]
    },
    {
      id: "emf-mt-basis",
      pillar: "矩阵论",
      starred: false,
      title: "基变换、坐标变换与相似矩阵",
      lines: [
        {
          label: "过渡矩阵",
          tex: "\\mathscr{B}_2 = \\mathscr{B}_1 P \\implies P = M_1^{-1}M_2"
        },
        {
          label: "坐标 / 矩阵",
          tex: "x = Py \\iff y = P^{-1}x, \\quad B = P^{-1}AP"
        }
      ]
    },

    /* ---------- 三、数理统计 ---------- */
    {
      id: "emf-st-sampling",
      pillar: "数理统计",
      starred: false,
      wide: true,
      title: "三大抽样分布构造公式",
      lines: [
        {
          label: "卡方分布",
          tex: "\\chi^2 = \\sum_{i=1}^{n}Z_i^2 \\sim \\chi^2(n), \\quad \\frac{(n - 1)S^2}{\\sigma^2} \\sim \\chi^2(n - 1)"
        },
        {
          label: "t / F 分布",
          tex: "T = \\frac{Z}{\\sqrt{Y / n}} \\sim t(n), \\quad F = \\frac{U / n_1}{V / n_2} \\sim F(n_1, n_2)"
        }
      ]
    },
    {
      id: "emf-st-single",
      pillar: "数理统计",
      starred: false,
      wide: true,
      title: "单正态总体均值与方差检验统计量",
      lines: [
        {
          label: "σ 已知",
          tex: "U = \\frac{\\bar{X} - \\mu_0}{\\sigma / \\sqrt{n}} \\sim N(0, 1)"
        },
        {
          label: "σ 未知",
          tex: "T = \\frac{\\bar{X} - \\mu_0}{S / \\sqrt{n}} \\sim t(n - 1)"
        },
        {
          label: "方差检验",
          tex: "\\chi^2 = \\frac{(n - 1)S^2}{\\sigma_0^2} \\sim \\chi^2(n - 1)"
        }
      ]
    },
    {
      id: "emf-st-two",
      pillar: "数理统计",
      starred: false,
      wide: true,
      title: "双正态总体方差与均值检验统计量",
      lines: [
        {
          label: "方差齐性",
          tex: "F = \\frac{S_1^2}{S_2^2} \\sim F(n_1 - 1,\\, n_2 - 1)"
        },
        {
          label: "两样本均值",
          tex: "T = \\frac{\\bar{X} - \\bar{Y}}{S_w\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}} \\sim t(n_1 + n_2 - 2)"
        },
        {
          label: "合并方差",
          tex: "S_w^2 = \\frac{(n_1 - 1)S_1^2 + (n_2 - 1)S_2^2}{n_1 + n_2 - 2}"
        }
      ]
    },
    {
      id: "emf-st-gof",
      pillar: "数理统计",
      starred: false,
      title: "卡方拟合优度检验",
      lines: [
        {
          tex: "\\chi^2 = \\sum_{i=1}^{k}\\frac{(O_i - E_i)^2}{E_i} \\sim \\chi^2(k - 1)"
        }
      ]
    },
    {
      id: "emf-st-reg",
      pillar: "数理统计",
      starred: false,
      wide: true,
      title: "一元线性回归最小二乘公式",
      lines: [
        {
          label: "回归方程",
          tex: "\\hat{y} = \\hat{a} + \\hat{b}x, \\quad \\hat{b} = \\frac{l_{xy}}{l_{xx}}, \\quad \\hat{a} = \\bar{y} - \\hat{b}\\bar{x}"
        },
        {
          label: "离均差和",
          tex: "l_{xx} = \\sum_{i=1}^{n}(x_i - \\bar{x})^2, \\quad l_{xy} = \\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})"
        }
      ]
    },
    {
      id: "emf-st-anova",
      pillar: "数理统计",
      starred: false,
      wide: true,
      title: "正交试验 L₉(3⁴) 方差分析公式",
      lines: [
        {
          label: "平方和",
          tex: "C = \\frac{T^2}{9}, \\quad \\mathrm{SS}_T = \\sum_{i=1}^{9}Y_i^2 - C, \\quad \\mathrm{SS}_j = \\frac{T_1^2 + T_2^2 + T_3^2}{3} - C"
        },
        {
          label: "均方 / F 比",
          tex: "\\mathrm{MS}_j = \\frac{\\mathrm{SS}_j}{2}, \\quad F_j = \\frac{\\mathrm{MS}_j}{\\mathrm{MS}_e} \\sim F(2, 2)"
        }
      ]
    }
  ];
})(window);
