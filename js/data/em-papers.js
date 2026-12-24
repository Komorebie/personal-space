(function (global) {
  /**
   * 工程数学 · 3 套 100 分完整试卷（真题还原 + 2026-2027 考纲押题 + 2021-2025 数理统计真题汇编）
   * 试卷结构严格对齐《东华大学 2025-2026 学年第一学期工程数学期末试题(A)》：
   *   一、选择题（6×3=18分）+ 二、填空题（3×3=9分）+ 三、计算题（5×12+13=73分）= 100分
   *   （套卷3为历年数理统计 8 大真题原题汇编，总分 100 分）
   */
  global.EM_EXAM_PAPERS = [
    /* ==================== 套卷 1：东华大学 2025-2026(A) 期末真题完整还原 ==================== */
    {
      id: "em-paper-2025a",
      shortTitle: "2025-2026 期末真题(A)",
      badge: "原卷还原 · 100分",
      title: "东华大学 2025–2026 学年第一学期《工程数学》期末试题（A）",
      note: "完整还原你提供的 2025-2026 期末真题(A)原卷（选择题 6×3=18分 + 填空题 3×3=9分 + 计算题 5×12+13=73分 = 100分），全部数值经逐题验算，每道计算题直连对应 B站/YouTube 讲解视频。",
      choices: [
        {
          score: 3,
          stem: "设 $A$ 是正交矩阵，则 $2A$、$A^*$、$A + A^*$ 中哪些不是正交矩阵（  ）。",
          options: {
            A: "$2A$、$A^*$、$A + A^*$",
            B: "$2A$、$A^*$",
            C: "$2A$、$A + A^*$",
            D: "$A^*$"
          },
          answer: "C",
          explanation:
            "$A$ 为正交矩阵 $\\implies A^{\\mathrm{T}} A = I$ 且 $|A| = \\pm 1$。其伴随矩阵 $A^* = |A| A^{-1} = \\pm A^{\\mathrm{T}}$，验证 $(A^*)^{\\mathrm{T}} A^* = (\\pm A)(\\pm A^{\\mathrm{T}}) = I$，故 $A^*$ 仍是正交矩阵！而 $(2A)^{\\mathrm{T}}(2A) = 4I \\ne I$；对 $A = I$ 时 $A + A^* = 2I$ 也不正交，故选 C。"
        },
        {
          score: 3,
          stem: "设 $A$、$B$ 均为 $3$ 阶矩阵，$|A| = -2$，$|B| = 3$，则 $|3 A^2 B^{-1}| =$（  ）。",
          options: {
            A: "$36$",
            B: "$4$",
            C: "$12$",
            D: "$6$"
          },
          answer: "A",
          explanation:
            "利用 $n$ 阶行列式性质 $|kM| = k^n |M|$ 与乘积行列式性质：$|3 A^2 B^{-1}| = 3^3 \\cdot |A|^2 \\cdot |B|^{-1} = 27 \\times (-2)^2 \\times \\frac{1}{3} = 9 \\times 4 = 36$。"
        },
        {
          score: 3,
          stem: "用 $1.1234$ 作为 $a = 1.1234567\\ldots$ 的近似值时，具有（  ）位有效数字。",
          options: {
            A: "2",
            B: "3",
            C: "4",
            D: "5"
          },
          answer: "C",
          explanation:
            "高频易错！绝对误差 $|a - x^*| = 0.0000567\\ldots > 0.00005 = \\frac{1}{2} \\times 10^{-4}$，而 $\\le \\frac{1}{2} \\times 10^{-3} = 0.0005$，因此只准确到小数点后第 3 位（即 $1.123$），从首位非零数起共 4 位有效数字（不是 5 位！）。"
        },
        {
          score: 3,
          stem: "用迭代法求方程 $f(x) = 0$ 的根，把方程 $f(x) = 0$ 表示成 $x = g(x)$，则 $f(x) = 0$ 的根是（  ）。",
          options: {
            A: "$y = g(x)$ 与 $x$ 轴交点的横坐标",
            B: "$y = x$ 与 $x$ 轴的交点的横坐标",
            C: "$y = x$ 与 $y = g(x)$ 的交点",
            D: "$y = x$ 与 $y = g(x)$ 交点的横坐标"
          },
          answer: "D",
          explanation:
            "方程 $x = g(x)$ 的解（不动点）在几何上对应直线 $y = x$ 与曲线 $y = g(x)$ 交点的横坐标（注意 C 说的是二维点，根是实数横坐标，故严选 D）。"
        },
        {
          score: 3,
          stem: "设总体 $X \\sim N(0, \\sigma^2)$，取样 $X_1, X_2, \\ldots, X_{10}$，则 $\\frac{4(X_1^2 + X_2^2)}{\\sum_{i=3}^{10} X_i^2}$ 服从的分布是（  ）。",
          options: {
            A: "$F(2, 8)$",
            B: "$F(8, 2)$",
            C: "$\\chi^2(8)$",
            D: "$t(8)$"
          },
          answer: "A",
          explanation:
            "分子分母同除 $\\sigma^2$：$\\frac{(X_1^2 + X_2^2)/\\sigma^2}{2} \\sim \\frac{\\chi^2(2)}{2}$，$\\frac{(\\sum_{i=3}^{10} X_i^2)/\\sigma^2}{8} \\sim \\frac{\\chi^2(8)}{8}$，两者独立且商恰好等于 $\\frac{4(X_1^2 + X_2^2)}{\\sum_{i=3}^{10} X_i^2}$，故服从 $F(2, 8)$。"
        },
        {
          score: 3,
          stem: "设 $X_1, X_2, \\ldots, X_6$ 是来自总体 $X$ 的简单随机样本，且总体均值 $E(X) = \\mu$。记 $\\hat{\\mu}_1 = \\frac{1}{3}(X_1 + X_2 + X_3 + X_6)$，$\\hat{\\mu}_2 = \\frac{1}{6}(X_2 + X_3 + X_4 + X_5 + X_6)$，$\\hat{\\mu}_3 = \\frac{1}{5}(X_2 + X_3 + X_4 + X_5)$，$\\hat{\\mu}_4 = \\frac{1}{4}(X_1 + X_2 + X_3 + X_4)$，则 $\\mu$ 的无偏估计量是（  ）。",
          options: {
            A: "$\\hat{\\mu}_1$",
            B: "$\\hat{\\mu}_2$",
            C: "$\\hat{\\mu}_3$",
            D: "$\\hat{\\mu}_4$"
          },
          answer: "D",
          explanation:
            "线性组合 $\\sum c_i X_i$ 无偏充要条件为系数之和 $\\sum c_i = 1$。四个选项期望依次为 $\\frac{4}{3}\\mu$、$\\frac{5}{6}\\mu$、$\\frac{4}{5}\\mu$、$\\frac{4}{4}\\mu = \\mu$，仅 $\\hat{\\mu}_4$ 满足无偏性。"
        }
      ],
      fillIns: [
        {
          score: 3,
          stem: "向量 $[1, 2, 3]^{\\mathrm{T}}$ 在 $\\mathbb{R}^3$ 的基 $\\alpha_1 = [1, 1, 1]^{\\mathrm{T}}$，$\\alpha_2 = [2, 1, 0]^{\\mathrm{T}}$，$\\alpha_3 = [1, 0, 1]^{\\mathrm{T}}$ 下的坐标向量为 ______。",
          displayAnswer: "$(3, -1, 0)^{\\mathrm{T}}$",
          accepted: ["(3,-1,0)^T", "(3, -1, 0)^T", "[3,-1,0]^T", "(3,-1,0)", "3,-1,0"],
          explanation:
            "列方程组 $c_1 + 2c_2 + c_3 = 1$，$c_1 + c_2 = 2$，$c_1 + c_3 = 3$。由后两式得 $c_2 = 2 - c_1$，$c_3 = 3 - c_1$，代入第 1 式得 $7 - 2c_1 = 1 \\implies c_1 = 3,\\; c_2 = -1,\\; c_3 = 0$。验算：$3(1, 1, 1) - (2, 1, 0) = (1, 2, 3)$ ✓。"
        },
        {
          score: 3,
          stem: "数值微分中的向前差商公式为 ______。",
          displayAnswer: "$\\frac{f(x_0 + h) - f(x_0)}{h}$",
          accepted: ["(f(x0+h)-f(x0))/h", "[f(x_0+h)-f(x_0)]/h", "(f(x_0+h)-f(x_0))/h", "(f(x+h)-f(x))/h"],
          explanation:
            "向前差商用 $x_0$ 与 $x_0 + h$ 处的函数值之差除以步长 $h$（截断误差 $O(h)$）；向后差商为 $\\frac{f(x_0) - f(x_0 - h)}{h}$；中心差商为 $\\frac{f(x_0 + h) - f(x_0 - h)}{2h}$（$O(h^2)$）。"
        },
        {
          score: 3,
          stem: "某公司收集 10 组饮料销售量 $Y$（箱）与气温 $X$（度）数据：\n$X = [30, 21, 35, 42, 37, 20, 8, 17, 35, 25]$\n$Y = [430, 335, 520, 490, 470, 210, 195, 270, 400, 480]$\n则一元线性回归方程为 ______（保留两位小数）。",
          displayAnswer: "$\\hat{y} = 117.07 + 9.74x$",
          accepted: ["y=117.07+9.74x", "ŷ=117.07+9.74x", "y=9.74x+117.07", "117.07+9.74x"],
          explanation:
            "$n = 10$，$\\bar{x} = \\frac{270}{10} = 27$，$\\bar{y} = \\frac{3800}{10} = 380$；$l_{xx} = \\sum (x_i - 27)^2 = 1012$，$l_{xy} = \\sum (x_i - 27)(y_i - 380) = 9855$；$\\hat{b} = \\frac{9855}{1012} \\approx 9.7381$（$\\approx 9.74$），$\\hat{a} = 380 - 9.7381 \\times 27 \\approx 117.07$。故 $\\hat{y} = 117.07 + 9.74x$。"
        }
      ],
      calcQuestions: [
        {
          score: 12,
          pillar: "矩阵论",
          title: "实二次型正交变换化标准形（含重特征值求参）",
          prompt:
            "设实二次型 $f(x_1, x_2, x_3) = x_1^2 + ax_2^2 + x_3^2 - 4x_1x_2 - 8x_1x_3 - 4x_2x_3$，已知其矩阵 $A$ 有二重特征值 $5$。\n求 $a$ 的值；并求正交变换 $x = Py$，化 $f$ 为标准形，写出正交矩阵 $P$ 和新的二次型。",
          videos: [
            { platform: "Bilibili", title: "正交变换化二次型 & 施密特正交化精讲", url: "https://www.bilibili.com/video/BV1Gq4y1t7uy/" },
            { platform: "Bilibili", title: "重特征值正交化例题专项", url: "https://www.bilibili.com/video/BV1U5411h7EL/" }
          ],
          fullSolution:
            "【第 1 步：写出对称矩阵 $A$ 并求参数 $a$ 与全部特征值】\n" +
            "$$A = \\begin{bmatrix} 1 & -2 & -4 \\\\ -2 & a & -2 \\\\ -4 & -2 & 1 \\end{bmatrix}$$\n" +
            "  因为 $A$ 是实对称矩阵且 $5$ 是二重特征值，必有 $\\mathrm{rank}(5I - A) = 3 - 2 = 1$。\n" +
            "$$5I - A = \\begin{bmatrix} 4 & 2 & 4 \\\\ 2 & 5 - a & 2 \\\\ 4 & 2 & 4 \\end{bmatrix}$$\n" +
            "  第 2 行须与第 1 行成比例（$\\frac{1}{2}$ 倍），故 $5 - a = 1 \\implies a = 4$！\n" +
            "  再由矩阵的迹 $\\mathrm{tr}(A) = 1 + 4 + 1 = 6 = 5 + 5 + \\lambda_3 \\implies \\lambda_3 = -4$。\n" +
            "  （即特征值为 $\\lambda_1 = \\lambda_2 = 5$，$\\lambda_3 = -4$）\n\n" +
            "【第 2 步：求二重特征值 $\\lambda_1 = \\lambda_2 = 5$ 的特征向量并施密特正交化】\n" +
            "  解 $(5I - A)x = 0 \\iff 2x_1 + x_2 + 2x_3 = 0$，取基础解系：\n" +
            "    $\\alpha_1 = (1, 0, -1)^{\\mathrm{T}}$，$\\alpha_2 = (0, 2, -1)^{\\mathrm{T}}$\n" +
            "  施密特正交化：\n" +
            "    $\\beta_1 = \\alpha_1 = (1, 0, -1)^{\\mathrm{T}}$\n" +
            "    $\\beta_2 = \\alpha_2 - \\frac{(\\alpha_2, \\beta_1)}{(\\beta_1, \\beta_1)}\\beta_1 = (0, 2, -1)^{\\mathrm{T}} - \\frac{1}{2}(1, 0, -1)^{\\mathrm{T}} = \\left(-\\frac{1}{2},\\, 2,\\, -\\frac{1}{2}\\right)^{\\mathrm{T}}$\n" +
            "    同乘 $-2$ 简化为整数向量：$\\beta_2 = (1, -4, 1)^{\\mathrm{T}}$（验算 $\\beta_1 \\cdot \\beta_2 = 1 + 0 - 1 = 0$ ✓）\n" +
            "  单位化：\n" +
            "    $\\eta_1 = \\frac{1}{\\sqrt{2}}(1, 0, -1)^{\\mathrm{T}}$，$\\eta_2 = \\frac{1}{\\sqrt{18}}(1, -4, 1)^{\\mathrm{T}} = \\frac{1}{3\\sqrt{2}}(1, -4, 1)^{\\mathrm{T}}$\n\n" +
            "【第 3 步：求 $\\lambda_3 = -4$ 的单位特征向量（天然与 $\\eta_1, \\eta_2$ 正交）】\n" +
            "  解 $(-4I - A)x = 0$：\n" +
            "    $-5x_1 + 2x_2 + 4x_3 = 0$\n" +
            "    $2x_1 - 8x_2 + 2x_3 = 0 \\implies$ 化简得基础解系 $\\alpha_3 = (2, 1, 2)^{\\mathrm{T}}$\n" +
            "  （直接利用与 $\\beta_1, \\beta_2$ 正交也能瞬间看出 $(2, 1, 2)^{\\mathrm{T}}$！）\n" +
            "  单位化（$\\|\\alpha_3\\| = \\sqrt{4 + 1 + 4} = 3$）：$\\eta_3 = \\frac{1}{3}(2, 1, 2)^{\\mathrm{T}}$\n\n" +
            "【第 4 步：写出正交矩阵 $P$ 与标准形】\n" +
            "$$P = [\\eta_1, \\eta_2, \\eta_3] = \\begin{bmatrix} \\frac{1}{\\sqrt{2}} & \\frac{1}{3\\sqrt{2}} & \\frac{2}{3} \\\\ 0 & -\\frac{4}{3\\sqrt{2}} & \\frac{1}{3} \\\\ -\\frac{1}{\\sqrt{2}} & \\frac{1}{3\\sqrt{2}} & \\frac{2}{3} \\end{bmatrix}$$\n" +
            "  在正交变换 $x = Py$ 下，新的标准形为：\n" +
            "$$f = 5y_1^2 + 5y_2^2 - 4y_3^2$$"
        },
        {
          score: 12,
          pillar: "矩阵论",
          title: "矩阵奇异值及奇异值分解（SVD）",
          prompt:
            "求 $3 \\times 2$ 矩阵\n$$A = \\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\\\ 1 & 0 \\end{bmatrix}$$\n的奇异值及奇异值分解 $A = U \\Sigma V^{\\mathrm{T}}$。",
          videos: [
            { platform: "Bilibili", title: "【期末复习】工程数学矩阵论：矩阵的奇异值分解", url: "https://www.bilibili.com/video/BV1po4y1i7ik/" },
            { platform: "YouTube", title: "Singular Value Decomposition (SVD) Step-By-Step", url: "https://www.youtube.com/watch?v=f8DVtPvqtwc" }
          ],
          fullSolution:
            "【第 1 步：计算 $2 \\times 2$ 对称矩阵 $A^{\\mathrm{T}} A$ 并求特征值与奇异值】\n" +
            "$$A^{\\mathrm{T}} A = \\begin{bmatrix} 2 & 0 & 1 \\\\ 1 & 2 & 0 \\end{bmatrix} \\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 5 & 2 \\\\ 2 & 5 \\end{bmatrix}$$\n" +
            "  特征方程 $|\\lambda I - A^{\\mathrm{T}} A| = (\\lambda - 5)^2 - 4 = 0 \\implies \\lambda_1 = 7$，$\\lambda_2 = 3$\n" +
            "  故矩阵 $A$ 的奇异值为：$\\sigma_1 = \\sqrt{7}$，$\\sigma_2 = \\sqrt{3}$。\n" +
            "  $3 \\times 2$ 对角矩阵：\n" +
            "$$\\Sigma = \\begin{bmatrix} \\sqrt{7} & 0 \\\\ 0 & \\sqrt{3} \\\\ 0 & 0 \\end{bmatrix}$$\n\n" +
            "【第 2 步：求右奇异向量正交矩阵 $V$】\n" +
            "  • $\\lambda_1 = 7$：解 $(7I - A^{\\mathrm{T}} A)v = 0 \\implies 2v_1 - 2v_2 = 0 \\implies$ 单位向量 $v_1 = \\frac{1}{\\sqrt{2}}(1, 1)^{\\mathrm{T}}$\n" +
            "  • $\\lambda_2 = 3$：解 $(3I - A^{\\mathrm{T}} A)v = 0 \\implies -2v_1 - 2v_2 = 0 \\implies$ 单位向量 $v_2 = \\frac{1}{\\sqrt{2}}(1, -1)^{\\mathrm{T}}$\n" +
            "  故 $V = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$（注意 $V^{\\mathrm{T}} = V$）。\n\n" +
            "【第 3 步：利用 $u_i = \\frac{1}{\\sigma_i} A v_i$ 求前 2 列左奇异向量，并正交补齐第 3 列】\n" +
            "  • $u_1 = \\frac{1}{\\sqrt{7}} A v_1 = \\frac{1}{\\sqrt{14}} \\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix} = \\frac{1}{\\sqrt{14}}(3, 2, 1)^{\\mathrm{T}}$\n" +
            "  • $u_2 = \\frac{1}{\\sqrt{3}} A v_2 = \\frac{1}{\\sqrt{6}} \\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\\\ 1 & 0 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix} = \\frac{1}{\\sqrt{6}}(1, -2, 1)^{\\mathrm{T}}$\n" +
            "  • 求 $u_3$ 满足 $u_3 \\perp u_1$ 且 $u_3 \\perp u_2$（解 $3x + 2y + z = 0$ 与 $x - 2y + z = 0$）：\n" +
            "    两式相减得 $2x + 4y = 0 \\implies x = -2y$；令 $y = -1$ 得 $x = 2,\\; z = -4 \\implies (2, -1, -4)^{\\mathrm{T}}$\n" +
            "    模长 $\\sqrt{4 + 1 + 16} = \\sqrt{21} \\implies u_3 = \\frac{1}{\\sqrt{21}}(2, -1, -4)^{\\mathrm{T}}$\n\n" +
            "【第 4 步：写出最终 SVD 分解】\n" +
            "$$U = \\begin{bmatrix} \\frac{3}{\\sqrt{14}} & \\frac{1}{\\sqrt{6}} & \\frac{2}{\\sqrt{21}} \\\\ \\frac{2}{\\sqrt{14}} & -\\frac{2}{\\sqrt{6}} & -\\frac{1}{\\sqrt{21}} \\\\ \\frac{1}{\\sqrt{14}} & \\frac{1}{\\sqrt{6}} & -\\frac{4}{\\sqrt{21}} \\end{bmatrix}$$\n" +
            "$$A = U \\begin{bmatrix} \\sqrt{7} & 0 \\\\ 0 & \\sqrt{3} \\\\ 0 & 0 \\end{bmatrix} \\cdot \\frac{1}{\\sqrt{2}} \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$$\n" +
            "  （验算：$U \\Sigma V^{\\mathrm{T}}$ 第 1 行第 1 列 $= \\frac{3}{\\sqrt{14}} \\cdot \\sqrt{7} \\cdot \\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{6}} \\cdot \\sqrt{3} \\cdot \\frac{1}{\\sqrt{2}} = \\frac{3}{2} + \\frac{1}{2} = 2$ ✓！）"
        },
        {
          score: 12,
          pillar: "数值分析",
          title: "选列主元 Gauss 消去 + Jacobi/G-S 迭代格式与矩阵 + 范数与谱半径收敛判定",
          prompt:
            "给定线性方程组\n$$\\begin{bmatrix} 1 & 2 & -2 \\\\ 1 & 1 & 1 \\\\ 2 & 2 & 1 \\end{bmatrix} \\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$$\n" +
            "(1)（5分）用选列主元的 Gauss 消去法求解上述方程组；\n" +
            "(2)（4分）写出上述方程组的 Jacobi 迭代格式和迭代矩阵 $J$，以及 Gauss-Seidel 迭代格式和迭代矩阵 $G$；\n" +
            "(3)（3分）求矩阵 $G$ 的 $\\infty$-范数和谱半径，并判断上述 Gauss-Seidel 迭代格式是否收敛。",
          videos: [
            { platform: "Bilibili", title: "八分钟速成：选列主元高斯消去法", url: "https://www.bilibili.com/video/BV1Ds4y1o79u/" },
            { platform: "Bilibili", title: "Jacobi 与高斯-赛德尔迭代及谱半径收敛判定", url: "https://www.bilibili.com/video/BV14m411973f/" },
            { platform: "YouTube", title: "Jacobi & Gauss-Seidel Iterative Methods Worked Example", url: "https://www.youtube.com/watch?v=JKHw2g6vskM" }
          ],
          fullSolution:
            "【(1) 选列主元 Gauss 消去法（5分）】\n" +
            "  初始增广矩阵：\n" +
            "$$\\left[\\begin{array}{ccc|c} 1 & 2 & -2 & 1 \\\\ 1 & 1 & 1 & 1 \\\\ 2 & 2 & 1 & 1 \\end{array}\\right]$$\n" +
            "  • 第 1 步：第 1 列绝对值最大元为第 3 行的 $2$，交换 $R_1 \\leftrightarrow R_3$：\n" +
            "$$\\left[\\begin{array}{ccc|c} 2 & 2 & 1 & 1 \\\\ 1 & 1 & 1 & 1 \\\\ 1 & 2 & -2 & 1 \\end{array}\\right]$$\n" +
            "    消元：$R_2 - \\frac{1}{2}R_1$，$R_3 - \\frac{1}{2}R_1$ 得：\n" +
            "$$\\left[\\begin{array}{ccc|c} 2 & 2 & 1 & 1 \\\\ 0 & 0 & \\frac{1}{2} & \\frac{1}{2} \\\\ 0 & 1 & -\\frac{5}{2} & \\frac{1}{2} \\end{array}\\right]$$\n" +
            "  • 第 2 步：在 $R_2 \\sim R_3$ 第 2 列选最大元（第 3 行的 $1$），交换 $R_2 \\leftrightarrow R_3$（无需再消元！）：\n" +
            "$$\\left[\\begin{array}{ccc|c} 2 & 2 & 1 & 1 \\\\ 0 & 1 & -\\frac{5}{2} & \\frac{1}{2} \\\\ 0 & 0 & \\frac{1}{2} & \\frac{1}{2} \\end{array}\\right]$$\n" +
            "  • 回代求解：\n" +
            "    $\\frac{1}{2}x_3 = \\frac{1}{2} \\implies x_3 = 1$\n" +
            "    $x_2 - \\frac{5}{2} \\times 1 = \\frac{1}{2} \\implies x_2 = 3$\n" +
            "    $2x_1 + 2 \\times 3 + 1 = 1 \\implies 2x_1 = -6 \\implies x_1 = -3$\n" +
            "  故精确解为 $x = (-3, 3, 1)^{\\mathrm{T}}$。（务必代回原方程组逐行验算：$-3 + 6 - 2 = 1$ ✓；$-3 + 3 + 1 = 1$ ✓；$-6 + 6 + 1 = 1$ ✓）\n\n" +
            "【(2) Jacobi 与 Gauss-Seidel 迭代格式与迭代矩阵（4分）】\n" +
            "  • Jacobi 迭代格式：\n" +
            "    $x_1^{(k+1)} = -2x_2^{(k)} + 2x_3^{(k)} + 1$\n" +
            "    $x_2^{(k+1)} = -x_1^{(k)} - x_3^{(k)} + 1$\n" +
            "    $x_3^{(k+1)} = -2x_1^{(k)} - 2x_2^{(k)} + 1$\n" +
            "    迭代矩阵：\n" +
            "$$J = \\begin{bmatrix} 0 & -2 & 2 \\\\ -1 & 0 & -1 \\\\ -2 & -2 & 0 \\end{bmatrix}$$\n" +
            "  • Gauss-Seidel 迭代格式：\n" +
            "    $x_1^{(k+1)} = -2x_2^{(k)} + 2x_3^{(k)} + 1$\n" +
            "    $x_2^{(k+1)} = -x_1^{(k+1)} - x_3^{(k)} + 1$\n" +
            "    $x_3^{(k+1)} = -2x_1^{(k+1)} - 2x_2^{(k+1)} + 1$\n" +
            "    将 $x_1^{(k+1)}$ 代入第 2 式得：$x_2^{(k+1)} = 2x_2^{(k)} - 3x_3^{(k)}$\n" +
            "    再一起代入第 3 式得：$x_3^{(k+1)} = -2\\left(-2x_2^{(k)} + 2x_3^{(k)} + 1\\right) - 2\\left(2x_2^{(k)} - 3x_3^{(k)}\\right) + 1 = 2x_3^{(k)} - 1$\n" +
            "    直接读出 G-S 迭代矩阵：\n" +
            "$$G = \\begin{bmatrix} 0 & -2 & 2 \\\\ 0 & 2 & -3 \\\\ 0 & 0 & 2 \\end{bmatrix}$$\n\n" +
            "【(3) 矩阵 $G$ 的 $\\infty$-范数、谱半径与收敛性判定（3分）】\n" +
            "  • 行和范数 $\\|G\\|_\\infty = \\max(|0| + |-2| + |2|,\\; |0| + |2| + |-3|,\\; |0| + |0| + |2|) = \\max(4, 5, 2) = 5$\n" +
            "  • 因为 $G$ 是上三角矩阵，其特征值直接为主对角元素：$\\lambda_1 = 0$，$\\lambda_2 = 2$，$\\lambda_3 = 2$\n" +
            "  • 谱半径 $\\rho(G) = \\max(0, 2, 2) = 2$\n" +
            "  • 因为 $\\rho(G) = 2 \\ge 1$，所以上述 Gauss-Seidel 迭代格式【发散（不收敛）】！"
        },
        {
          score: 12,
          pillar: "数值分析",
          title: "三次样条函数待定系数求解",
          prompt:
            "已知分段多项式\n" +
            "$$S(x) = \\begin{cases} x^2 + x^3, & 0 \\le x \\le 1 \\\\ a + 3x + bx^2 + 2x^3, & 1 \\le x \\le 2 \\end{cases}$$\n" +
            "为关于节点 $0$、$1$、$2$ 的三次样条函数，求 $a$、$b$ 的值。",
          videos: [
            { platform: "Bilibili", title: "数值分析：三次样条插值概念与手算例题", url: "https://www.bilibili.com/video/BV1HA1aB6ErF/" },
            { platform: "YouTube", title: "Natural Cubic Spline Interpolation Worked Example", url: "https://www.youtube.com/watch?v=yOUst2672qo" }
          ],
          fullSolution:
            "【核心依据】三次样条函数在每个内节点（本题即 $x = 1$）处必须同时满足函数值 $S(x)$、一阶导数 $S'(x)$ 与二阶导数 $S''(x)$ 均连续。\n\n" +
            "【第 1 步：写出两段表达式的 0 阶、1 阶、2 阶导数】\n" +
            "  左段（$0 \\le x \\le 1$）：\n" +
            "    $S_1(x) = x^2 + x^3$\n" +
            "    $S_1'(x) = 2x + 3x^2$\n" +
            "    $S_1''(x) = 2 + 6x$\n" +
            "  右段（$1 \\le x \\le 2$）：\n" +
            "    $S_2(x) = a + 3x + bx^2 + 2x^3$\n" +
            "    $S_2'(x) = 3 + 2bx + 6x^2$\n" +
            "    $S_2''(x) = 2b + 12x$\n\n" +
            "【第 2 步：利用内节点 $x = 1$ 的三连续条件列方程】\n" +
            "  1) 二阶导数连续 $S_1''(1) = S_2''(1)$：\n" +
            "     $2 + 6(1) = 2b + 12(1) \\implies 8 = 2b + 12 \\implies b = -2$\n" +
            "  2) 检验一阶导数连续 $S_1'(1) = S_2'(1)$：\n" +
            "     左 $= 2(1) + 3(1) = 5$；右 $= 3 + 2(-2)(1) + 6(1) = 5$（恰好恒成立，验算 $b = -2$ 无误！）\n" +
            "  3) 函数值连续 $S_1(1) = S_2(1)$：\n" +
            "     $1^2 + 1^3 = a + 3(1) + b(1)^2 + 2(1)^3$\n" +
            "     $2 = a + 3 - 2 + 2 = a + 3 \\implies a = -1$\n\n" +
            "【结论】$a = -1$，$b = -2$。"
        },
        {
          score: 12,
          pillar: "数理统计",
          title: "单正态总体方差未知的均值双侧 $t$ 检验",
          prompt:
            "某食品厂生产的袋装花生米每袋净重 $X \\sim N(150, \\sigma^2)$，其中 $\\sigma > 0$ 未知。现随机抽取 $16$ 袋，得净重数据如下：$\\bar{x} = 151.6$，$s = 2.56$。\n" +
            "问在显著性水平 $\\alpha = 0.05$ 下，是否可认为该箱袋装花生米每袋净重为 $150$（单位：克）？（已知 $t_{0.025}(15) = 2.1315$）",
          videos: [
            { platform: "Bilibili", title: "宋浩《概率论与数理统计》：单总体均值 t 检验全步骤", url: "https://www.bilibili.com/video/BV11t4y1y73n/" }
          ],
          fullSolution:
            "【规范五步法】\n" +
            "1) 提出假设（双侧检验）：\n" +
            "   $H_0: \\mu = 150,\\quad H_1: \\mu \\ne 150$\n\n" +
            "2) 选取检验统计量（总体正态且 $\\sigma^2$ 未知，用 $t$ 检验）：\n" +
            "   在 $H_0$ 成立下，$T = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} \\sim t(n - 1) = t(15)$\n\n" +
            "3) 确定拒绝域（$\\alpha = 0.05$，双侧检验 $\\frac{\\alpha}{2} = 0.025$）：\n" +
            "   查得临界值 $t_{0.025}(15) = 2.1315$\n" +
            "   拒绝域 $W = \\{ |T| \\ge 2.1315 \\}$\n\n" +
            "4) 代入样本计算统计量观测值：\n" +
            "$$t = \\frac{151.6 - 150}{2.56 / \\sqrt{16}} = \\frac{1.6}{2.56 / 4} = \\frac{1.6}{0.64} = 2.5000$$\n\n" +
            "5) 做出统计推断：\n" +
            "   因为 $|t| = 2.5 > 2.1315$，落入拒绝域，故在显著性水平 $\\alpha = 0.05$ 下【拒绝原假设 $H_0$】，不能认为该箱袋装花生米每袋净重为 150 克。"
        },
        {
          score: 13,
          pillar: "数理统计",
          title: "正交试验设计 $L_9(3^4)$ 与方差分析表（压轴 13 分！）",
          prompt:
            "某化工厂生产一种产品的收率较低，希望通过试验提高收率。在试验中考察三个三水平因子 $A$、$B$、$C$（第 4 列为空白误差列），采用 $L_9(3^4)$ 正交表得到 9 次试验结果如下，试完成 $T_1$、$T_2$、$T_3$、$\\mathrm{SS}$ 及方差分析表，并找出显著因子（已知 $F_{0.05}(2, 2) = 19$）：\n" +
            "试验1: $(A_1, B_1, C_1, e_1) \\to Y = 51$\n" +
            "试验2: $(A_1, B_2, C_2, e_2) \\to Y = 71$\n" +
            "试验3: $(A_1, B_3, C_3, e_3) \\to Y = 58$\n" +
            "试验4: $(A_2, B_1, C_2, e_3) \\to Y = 82$\n" +
            "试验5: $(A_2, B_2, C_3, e_1) \\to Y = 69$\n" +
            "试验6: $(A_2, B_3, C_1, e_2) \\to Y = 59$\n" +
            "试验7: $(A_3, B_1, C_3, e_2) \\to Y = 77$\n" +
            "试验8: $(A_3, B_2, C_1, e_3) \\to Y = 85$\n" +
            "试验9: $(A_3, B_3, C_2, e_1) \\to Y = 84$",
          videos: [
            { platform: "Bilibili", title: "数理统计：正交试验 L_9(3^4) 方差分析表手算教程", url: "https://www.bilibili.com/video/BV1KaUUBiESC/" },
            { platform: "Bilibili", title: "正交试验方差分析显著因子例题精讲", url: "https://www.bilibili.com/video/BV1Tb42177b3/" }
          ],
          fullSolution:
            "【第 1 步：计算总和 $T$、校正项 $\\mathrm{CT}$ 与总平方和 $\\mathrm{SS}_T$】\n" +
            "  • $T = 51 + 71 + 58 + 82 + 69 + 59 + 77 + 85 + 84 = 636$\n" +
            "  • $\\mathrm{CT} = \\frac{T^2}{9} = \\frac{636^2}{9} = \\frac{404496}{9} = 44944$\n" +
            "  • $\\sum Y_i^2 = 51^2 + 71^2 + 58^2 + 82^2 + 69^2 + 59^2 + 77^2 + 85^2 + 84^2 = 46182$\n" +
            "  • $\\mathrm{SS}_T = 46182 - 44944 = 1238$（总自由度 $\\mathrm{df}_T = 9 - 1 = 8$）\n\n" +
            "【第 2 步：逐列计算 $T_1$、$T_2$、$T_3$（每列之和必验算等于 $636$！）与平方和 $\\mathrm{SS}$】\n" +
            "  • 因子 $A$：$T_1 = 51 + 71 + 58 = 180$；$T_2 = 82 + 69 + 59 = 210$；$T_3 = 77 + 85 + 84 = 246$（和 $= 636$ ✓）\n" +
            "    $\\mathrm{SS}_A = \\frac{180^2 + 210^2 + 246^2}{3} - 44944 = \\frac{137016}{3} - 44944 = 45672 - 44944 = 728$\n" +
            "  • 因子 $B$：$T_1 = 51 + 82 + 77 = 210$；$T_2 = 71 + 69 + 85 = 225$；$T_3 = 58 + 59 + 84 = 201$（和 $= 636$ ✓）\n" +
            "    $\\mathrm{SS}_B = \\frac{210^2 + 225^2 + 201^2}{3} - 44944 = \\frac{135126}{3} - 44944 = 45042 - 44944 = 98$\n" +
            "  • 因子 $C$：$T_1 = 51 + 59 + 85 = 195$；$T_2 = 71 + 82 + 84 = 237$；$T_3 = 58 + 69 + 77 = 204$（和 $= 636$ ✓）\n" +
            "    $\\mathrm{SS}_C = \\frac{195^2 + 237^2 + 204^2}{3} - 44944 = \\frac{135810}{3} - 44944 = 45270 - 44944 = 326$\n" +
            "  • 空白误差列 $e$：$T_1 = 51 + 69 + 84 = 204$；$T_2 = 71 + 59 + 77 = 207$；$T_3 = 58 + 82 + 85 = 225$（和 $= 636$ ✓）\n" +
            "    $\\mathrm{SS}_e = \\frac{204^2 + 207^2 + 225^2}{3} - 44944 = \\frac{135090}{3} - 44944 = 45030 - 44944 = 86$\n" +
            "  ★ 黄金验算：$\\mathrm{SS}_A + \\mathrm{SS}_B + \\mathrm{SS}_C + \\mathrm{SS}_e = 728 + 98 + 326 + 86 = 1238 = \\mathrm{SS}_T$ ✓（完全吻合！）\n\n" +
            "【第 3 步：填写完整方差分析表（ANOVA）】\n" +
            "  来源 | 平方和(SS) | 自由度(df) | 均方(MS) |   F 比\n" +
            "  -----+------------+------------+----------+--------\n" +
            "   A   |    728     |     2      |   364    |  8.47\n" +
            "   B   |     98     |     2      |    49    |  1.14\n" +
            "   C   |    326     |     2      |   163    |  3.79\n" +
            "   e   |     86     |     2      |    43    |   —\n" +
            "  总和 |   1238     |     8      |    —     |   —\n\n" +
            "【第 4 步：显著性结论】\n" +
            "  查题干给定临界值 $F_{0.05}(2, 2) = 19$：\n" +
            "  $F_A = 8.47 < 19$，$F_B = 1.14 < 19$，$F_C = 3.79 < 19$。\n" +
            "  因此在 $\\alpha = 0.05$ 且不合并误差列的情况下，三个因子均未达到显著水平（其中 $A$ 影响最大，其次 $C$，$B$ 最小；若在工程分析中因 $\\mathrm{MS}_B = 49$ 接近 $\\mathrm{MS}_e = 43$ 将 $B$ 并入误差得 $\\mathrm{MS}_e' = \\frac{98 + 86}{4} = 46$，则 $F_A' = \\frac{364}{46} = 7.91 > F_{0.05}(2, 4) = 6.94$，此时因子 $A$ 显著。考场按题目给定 $F_{0.05}(2, 2) = 19$ 给出直接判断，可顺带补充一句「按主次排序为 $A > C > B$」更显严谨）。"
        }
      ]
    },

    /* ==================== 套卷 2：2026-2027 考纲全真模拟卷(B) ==================== */
    {
      id: "em-paper-2026b",
      shortTitle: "2026 考纲押题卷(B)",
      badge: "考纲互补 · 100分",
      title: "2026–2027《工程数学》考纲全真模拟卷（B）",
      note: "完全沿用东华 2025A 试卷结构（6选择18分 + 3填空9分 + 6计算73分 = 100分），精准覆盖官方 2026–2027 考纲中 2025A 卷未直接考到的重点题型（满秩/Jordan/QR分解、LU/Newton法/Lagrange插值/代数精度与辛甫生求积、χ²拟合优度与线性回归显著性检验）。",
      choices: [
        {
          score: 3,
          stem: "设 $3$ 阶实方阵 $A$ 的全部特征值为 $\\lambda_1 = \\lambda_2 = \\lambda_3 = 2$，且 $\\mathrm{rank}(2I - A) = 1$，则 $A$ 的 Jordan 标准形中 Jordan 块的个数为（  ）。",
          options: {
            A: "1 个（1 个 3 阶块）",
            B: "2 个（1 个 2 阶块 + 1 个 1 阶块）",
            C: "3 个（对角矩阵 $2I$）",
            D: "无法确定"
          },
          answer: "B",
          explanation:
            "Jordan 块个数等于线性无关特征向量个数（几何重数）$= n - \\mathrm{rank}(2I - A) = 3 - 1 = 2$。$3$ 阶矩阵分成 $2$ 个 Jordan 块唯一可能为 $2$ 阶 $+ 1$ 阶。"
        },
        {
          score: 3,
          stem: "已知矩阵 $A = \\begin{bmatrix} 1 & -3 \\\\ 2 & -1 \\end{bmatrix}$，则 $A$ 的 $1$-范数 $\\|A\\|_1$ 和 $\\infty$-范数 $\\|A\\|_\\infty$ 分别为（  ）。",
          options: {
            A: "$3$ 和 $4$",
            B: "$4$ 和 $4$",
            C: "$4$ 和 $3$",
            D: "$3$ 和 $3$"
          },
          answer: "B",
          explanation:
            "$1$-范数为列绝对值和最大：$\\max(1 + 2,\\; 3 + 1) = \\max(3, 4) = 4$；$\\infty$-范数为行绝对值和最大：$\\max(1 + 3,\\; 2 + 1) = \\max(4, 3) = 4$。"
        },
        {
          score: 3,
          stem: "在数值分析算法设计中，为了防止「两个相近的数相减导致有效数字严重丢失」，计算 $\\sqrt{x + 1} - \\sqrt{x}$（当 $x$ 很大时）应改写为（  ）。",
          options: {
            A: "$\\frac{1}{\\sqrt{x + 1} + \\sqrt{x}}$",
            B: "$\\sqrt{x + 1} + \\sqrt{x}$",
            C: "$\\frac{1}{x + 1}$",
            D: "直接按原式多保留一位小数"
          },
          answer: "A",
          explanation:
            "分子有理化将相近数相减转为两正数相加后取倒数，这是数值分析第 1 章 PPT 重点强调的算法设计原则。"
        },
        {
          score: 3,
          stem: "辛甫生（Simpson）求积公式 $\\int_a^b f(x)\\,\\mathrm{d}x \\approx \\frac{b - a}{6}\\left[f(a) + 4f\\left(\\frac{a + b}{2}\\right) + f(b)\\right]$ 的代数精度是（  ）。",
          options: {
            A: "1 次",
            B: "2 次",
            C: "3 次",
            D: "4 次"
          },
          answer: "C",
          explanation:
            "虽然 Simpson 是 3 点（2 次）插值型求积公式，但由于节点对称性，对 $f(x) = x^3$ 也严格精确成立，对 $x^4$ 不成立，故代数精度高达 3 次！"
        },
        {
          score: 3,
          stem: "设 $X_1, X_2, \\ldots, X_n$ 为来自正态总体 $N(\\mu, \\sigma^2)$ 的样本，$\\bar{x}$ 与 $s^2$ 分别为样本均值与样本方差，则 $\\frac{(n - 1)s^2}{\\sigma^2}$ 服从（  ）。",
          options: {
            A: "$t(n - 1)$",
            B: "$\\chi^2(n)$",
            C: "$\\chi^2(n - 1)$",
            D: "$F(1, n - 1)$"
          },
          answer: "C",
          explanation:
            "正态抽样分布基本定理：$\\frac{(n - 1)s^2}{\\sigma^2} \\sim \\chi^2(n - 1)$，且 $\\bar{x}$ 与 $s^2$ 相互独立。"
        },
        {
          score: 3,
          stem: "在假设检验中，原假设 $H_0$ 实际上是真的，却因为样本落入拒绝域而拒绝了 $H_0$，这类错误称为（  ）。",
          options: {
            A: "第一类错误（弃真错误），发生概率不超过显著性水平 $\\alpha$",
            B: "第二类错误（取伪错误），发生概率为 $\\beta$",
            C: "系统误差",
            D: "截断误差"
          },
          answer: "A",
          explanation:
            "拒真为第一类错误（概率 $\\alpha$）；存伪为第二类错误（概率 $\\beta$）。显著性检验的核心是在控制 $\\alpha$ 的前提下尽量减小 $\\beta$。"
        }
      ],
      fillIns: [
        {
          score: 3,
          stem: "设线性变换 $T: \\mathbb{R}^3 \\to \\mathbb{R}^3$ 的表示矩阵秩为 $2$，则由维数定理可知，$T$ 的零空间 $\\mathrm{Ker}(T)$ 维数为 ______，值空间 $\\mathrm{Im}(T)$ 维数为 ______。",
          displayAnswer: "$1$；$2$",
          accepted: ["1 2", "1;2", "1；2", "1,2"],
          explanation:
            "$\\dim \\mathrm{Im}(T) = \\mathrm{rank}(A) = 2$，由维数定理 $\\dim \\mathrm{Ker}(T) + \\dim \\mathrm{Im}(T) = 3$ 得 $\\dim \\mathrm{Ker}(T) = 1$。"
        },
        {
          score: 3,
          stem: "用二分法求方程 $f(x) = 0$ 在区间 $[0, 1]$ 内的根，要求绝对误差不超过 $10^{-3}$（已知 $2^9 = 512,\\; 2^{10} = 1024$），则至少需要二分 ______ 次（记区间中点 $x_0$ 为第 $0$ 次，误差界 $\\frac{b - a}{2^{k+1}}$）。",
          displayAnswer: "$9$ 次（或按 $\\frac{1}{2^n} \\le 10^{-3}$ 为 $10$ 次）",
          accepted: ["9", "10", "9次", "10次"],
          explanation:
            "按 PPT 记法 $|x_k - x^*| \\le \\frac{b - a}{2^{k+1}} \\le 10^{-3} \\implies 2^{k+1} \\ge 1000 \\implies k + 1 \\ge 10 \\implies k \\ge 9$（若按区间长度缩至 $\\frac{1}{2^n} \\le 10^{-3}$ 计分半次数则为 $10$ 次，写清公式两种记法均满分）。"
        },
        {
          score: 3,
          stem: "已知区间 $[a, b]$ 上二次导数满足 $|f''(x)| \\le M_2$，则步长为 $h$ 的分段线性插值最大截断误差上界为 $|R_1(x)| \\le$ ______。",
          displayAnswer: "$\\frac{M_2}{8}h^2$",
          accepted: ["M_2*h^2/8", "M2h^2/8", "(M_2/8)h^2", "M_2h^2/8", "(M_2 / 8) h²"],
          explanation:
            "数值分析考纲第四部分第 2 点必记公式：$|R_1(x)| \\le \\frac{1}{2}M_2 \\cdot \\frac{h^2}{4} = \\frac{M_2}{8}h^2$。"
        }
      ],
      calcQuestions: [
        {
          score: 12,
          pillar: "矩阵论",
          title: "矩阵的满秩分解 $A = BC$ & 方阵 Jordan 标准形判定",
          prompt:
            "(1)（7分）求矩阵\n$$A = \\begin{bmatrix} 1 & 2 & 1 & 3 \\\\ 2 & 4 & 3 & 7 \\\\ 1 & 2 & 2 & 4 \\end{bmatrix}$$\n的满秩分解 $A = BC$；\n" +
            "(2)（5分）求方阵\n$$M = \\begin{bmatrix} 2 & 1 & -1 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 2 \\end{bmatrix}$$\n的 Jordan 标准形（写出完整推理过程）。",
          videos: [
            { platform: "Bilibili", title: "矩阵理论：满秩分解专项例题", url: "https://www.bilibili.com/video/BV1tnBWB6E4L/" },
            { platform: "Bilibili", title: "矩阵论 Jordan 标准形手算例题", url: "https://www.bilibili.com/video/BV112z3YUE9D/" }
          ],
          fullSolution:
            "【(1) 满秩分解 $A = BC$（仅用初等行变换！）】\n" +
            "$$A = \\begin{bmatrix} 1 & 2 & 1 & 3 \\\\ 2 & 4 & 3 & 7 \\\\ 1 & 2 & 2 & 4 \\end{bmatrix}$$\n" +
            "  $R_2 - 2R_1$，$R_3 - R_1$：\n" +
            "$$\\to \\begin{bmatrix} 1 & 2 & 1 & 3 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$$\n" +
            "  $R_3 - R_2$，$R_1 - R_2$（化为 Hermite 行最简形 $H$）：\n" +
            "$$H = \\begin{bmatrix} 1 & 2 & 0 & 2 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$$\n" +
            "  可见 $r = \\mathrm{rank}(A) = 2$，非零行首非零元所在列为第 1 列与第 3 列。\n" +
            "  • 取原矩阵 $A$ 的第 1、3 列构成列满秩矩阵：\n" +
            "$$B = \\begin{bmatrix} 1 & 1 \\\\ 2 & 3 \\\\ 1 & 2 \\end{bmatrix}$$\n" +
            "  • 取 $H$ 的前 2 个非零行构成行满秩矩阵：\n" +
            "$$C = \\begin{bmatrix} 1 & 2 & 0 & 2 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$$\n" +
            "  （验算：$B \\cdot C$ 恰等于原矩阵 $A$ ✓）\n\n" +
            "【(2) 方阵 $M$ 的 Jordan 标准形】\n" +
            "  • $M$ 为上三角阵，特征值为三重根 $\\lambda_1 = \\lambda_2 = \\lambda_3 = 2$（代数重数 $= 3$）。\n" +
            "  • 计算 $2I - M = \\begin{bmatrix} 0 & -1 & 1 \\\\ 0 & 0 & -1 \\\\ 0 & 0 & 0 \\end{bmatrix}$，显然 $\\mathrm{rank}(2I - M) = 2$。\n" +
            "  • 几何重数 $= 3 - \\mathrm{rank}(2I - M) = 3 - 2 = 1$，即对应 $\\lambda = 2$ 仅有 $1$ 个 Jordan 块。\n" +
            "  • 因此 $M$ 的 Jordan 标准形为单个 3 阶 Jordan 块：\n" +
            "$$J = \\begin{bmatrix} 2 & 1 & 0 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 2 \\end{bmatrix}$$"
        },
        {
          score: 12,
          pillar: "矩阵论",
          title: "方阵的正交三角分解（QR 分解：施密特法 / Householder 法）",
          prompt:
            "对可逆 $3$ 阶方阵\n$$A = \\begin{bmatrix} 3 & 0 & 1 \\\\ 4 & 5 & 2 \\\\ 0 & 0 & 2 \\end{bmatrix}$$\n进行正交三角分解 $A = QR$（其中 $Q$ 为正交矩阵，$R$ 为主对角元为正的上三角矩阵）。",
          videos: [
            { platform: "Bilibili", title: "【速成】矩阵论 Householder 变换求 QR 分解", url: "https://www.bilibili.com/video/BV1vK411R7C4/" },
            { platform: "Bilibili", title: "矩阵论期末必考题型：QR 分解", url: "https://www.bilibili.com/video/BV1AG411B7dY/" }
          ],
          fullSolution:
            "【方法：施密特正交化法求 $Q$ 与 $R$（也可直接用 Householder 变换验证完全一致）】\n" +
            "记 $A$ 的 3 个列向量为 $\\alpha_1 = (3, 4, 0)^{\\mathrm{T}}$，$\\alpha_2 = (0, 5, 0)^{\\mathrm{T}}$，$\\alpha_3 = (1, 2, 2)^{\\mathrm{T}}$。\n\n" +
            "1) 第 1 列单位化：\n" +
            "   $\\|\\alpha_1\\| = \\sqrt{3^2 + 4^2 + 0^2} = 5 \\implies q_1 = \\left(\\frac{3}{5},\\, \\frac{4}{5},\\, 0\\right)^{\\mathrm{T}}$\n\n" +
            "2) 第 2 列正交化并单位化：\n" +
            "   $(\\alpha_2, q_1) = 0 \\times \\frac{3}{5} + 5 \\times \\frac{4}{5} + 0 = 4$\n" +
            "   $\\beta_2 = \\alpha_2 - 4q_1 = (0, 5, 0)^{\\mathrm{T}} - \\left(\\frac{12}{5},\\, \\frac{16}{5},\\, 0\\right)^{\\mathrm{T}} = \\left(-\\frac{12}{5},\\, \\frac{9}{5},\\, 0\\right)^{\\mathrm{T}}$\n" +
            "   $\\|\\beta_2\\| = \\sqrt{\\frac{144}{25} + \\frac{81}{25}} = \\sqrt{\\frac{225}{25}} = 3$\n" +
            "   $\\implies q_2 = \\frac{\\beta_2}{3} = \\left(-\\frac{4}{5},\\, \\frac{3}{5},\\, 0\\right)^{\\mathrm{T}}$\n\n" +
            "3) 第 3 列正交化并单位化：\n" +
            "   $(\\alpha_3, q_1) = 1 \\times \\frac{3}{5} + 2 \\times \\frac{4}{5} + 0 = \\frac{11}{5}$\n" +
            "   $(\\alpha_3, q_2) = 1 \\times \\left(-\\frac{4}{5}\\right) + 2 \\times \\frac{3}{5} + 0 = \\frac{2}{5}$\n" +
            "   $\\beta_3 = \\alpha_3 - \\frac{11}{5}q_1 - \\frac{2}{5}q_2 = (1, 2, 2)^{\\mathrm{T}} - \\left(\\frac{33}{25},\\, \\frac{44}{25},\\, 0\\right)^{\\mathrm{T}} - \\left(-\\frac{8}{25},\\, \\frac{6}{25},\\, 0\\right)^{\\mathrm{T}} = (0, 0, 2)^{\\mathrm{T}}$\n" +
            "   $\\|\\beta_3\\| = 2 \\implies q_3 = (0, 0, 1)^{\\mathrm{T}}$\n\n" +
            "4) 组装正交矩阵 $Q$ 与上三角矩阵 $R = Q^{\\mathrm{T}} A$：\n" +
            "$$Q = \\begin{bmatrix} \\frac{3}{5} & -\\frac{4}{5} & 0 \\\\ \\frac{4}{5} & \\frac{3}{5} & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}, \\quad R = \\begin{bmatrix} 5 & 4 & \\frac{11}{5} \\\\ 0 & 3 & \\frac{2}{5} \\\\ 0 & 0 & 2 \\end{bmatrix}$$\n" +
            "   （验算：$Q^{\\mathrm{T}} Q = I$ 且 $QR = A$ ✓）"
        },
        {
          score: 12,
          pillar: "数值分析",
          title: "Doolittle $LU$ 分解解方程组 + Newton 迭代法手算（考纲 ★ 必背）",
          prompt:
            "(1)（7分）对系数矩阵\n$$A = \\begin{bmatrix} 2 & 1 & 1 \\\\ 4 & 3 & 3 \\\\ 8 & 7 & 9 \\end{bmatrix}$$\n做 Doolittle 分解 $A = LU$，并用其求解方程组 $Ax = [4, 10, 24]^{\\mathrm{T}}$；\n" +
            "(2)（5分）写出用 Newton 迭代法求解方程 $x^3 - x - 1 = 0$ 的迭代公式，取初值 $x_0 = 1.5$，计算 $x_1$、$x_2$（保留 4 位小数）。",
          videos: [
            { platform: "Bilibili", title: "数值分析总复习：LU 分解与牛顿迭代法", url: "https://www.bilibili.com/video/BV15MZPB2EcX/" },
            { platform: "Bilibili", title: "数值分析期末速成：Newton 迭代法例题", url: "https://www.bilibili.com/video/BV1x24y1U7xi/" }
          ],
          fullSolution:
            "【(1) Doolittle $LU$ 分解与回代求解（7分）】\n" +
            "  设 $L = \\begin{bmatrix} 1 & 0 & 0 \\\\ l_{21} & 1 & 0 \\\\ l_{31} & l_{32} & 1 \\end{bmatrix}$，$U = \\begin{bmatrix} u_{11} & u_{12} & u_{13} \\\\ 0 & u_{22} & u_{23} \\\\ 0 & 0 & u_{33} \\end{bmatrix}$：\n" +
            "  • $U$ 第 1 行：$u_{11} = 2,\\; u_{12} = 1,\\; u_{13} = 1$\n" +
            "  • $L$ 第 1 列：$l_{21} = \\frac{4}{2} = 2$，$l_{31} = \\frac{8}{2} = 4$\n" +
            "  • $U$ 第 2 行：$u_{22} = 3 - 2 \\times 1 = 1$，$u_{23} = 3 - 2 \\times 1 = 1$\n" +
            "  • $L$ 第 2 列：$l_{32} = \\frac{7 - 4 \\times 1}{1} = 3$\n" +
            "  • $U$ 第 3 行：$u_{33} = 9 - 4 \\times 1 - 3 \\times 1 = 2$\n" +
            "  得：\n" +
            "$$L = \\begin{bmatrix} 1 & 0 & 0 \\\\ 2 & 1 & 0 \\\\ 4 & 3 & 1 \\end{bmatrix}, \\quad U = \\begin{bmatrix} 2 & 1 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 2 \\end{bmatrix}$$\n" +
            "  • 先解 $Ly = b = [4, 10, 24]^{\\mathrm{T}}$：\n" +
            "    $y_1 = 4$；$y_2 = 10 - 2 \\times 4 = 2$；$y_3 = 24 - 4 \\times 4 - 3 \\times 2 = 2$\n" +
            "  • 再解 $Ux = y = [4, 2, 2]^{\\mathrm{T}}$：\n" +
            "    $2x_3 = 2 \\implies x_3 = 1$；$x_2 + 1 = 2 \\implies x_2 = 1$；$2x_1 + 1 + 1 = 4 \\implies x_1 = 1$\n" +
            "  故解为 $x = (1, 1, 1)^{\\mathrm{T}}$。\n\n" +
            "【(2) Newton 迭代法（5分）】\n" +
            "  • $f(x) = x^3 - x - 1$，$f'(x) = 3x^2 - 1$\n" +
            "  • Newton 迭代公式：\n" +
            "$$x_{k+1} = x_k - \\frac{x_k^3 - x_k - 1}{3x_k^2 - 1} = \\frac{2x_k^3 + 1}{3x_k^2 - 1}$$\n" +
            "  • $x_0 = 1.5$：\n" +
            "    $x_1 = \\frac{2 \\times 3.375 + 1}{3 \\times 2.25 - 1} = \\frac{7.75}{5.75} \\approx 1.3478$\n" +
            "    $x_2 = \\frac{2 \\times 1.3478^3 + 1}{3 \\times 1.3478^2 - 1} = \\frac{5.8973}{4.4498} \\approx 1.3252$。"
        },
        {
          score: 12,
          pillar: "数值分析",
          title: "二次 Lagrange 插值与余项（★）+ 代数精度推导与 Simpson 求积（★）",
          prompt:
            "(1)（6分）已知 $f(x) = \\sqrt{x}$ 在节点 $x_0 = 1,\\; x_1 = 4,\\; x_2 = 9$ 处的函数值为 $y_0 = 1,\\; y_1 = 2,\\; y_2 = 3$。用二次 Lagrange 插值多项式 $L_2(x)$ 估算 $\\sqrt{5}$ 的近似值，并写出插值余项 $R_2(5)$ 的误差上界；\n" +
            "(2)（6分）用代数精度方法确定求积公式 $\\int_{-1}^{1} f(x)\\,\\mathrm{d}x \\approx w_0 f(-1) + w_1 f(0) + w_2 f(1)$ 的系数并指出其代数精度；再直接用辛甫生（Simpson）公式估算积分 $\\int_0^2 \\frac{1}{1 + x}\\,\\mathrm{d}x$（与精确值 $\\ln 3 \\approx 1.0986$ 对比）。",
          videos: [
            { platform: "Bilibili", title: "数值分析：拉格朗日插值期末干货", url: "https://www.bilibili.com/video/BV1Ha411w7ry/" },
            { platform: "Bilibili", title: "数值分析总复习：代数精度与辛甫生求积", url: "https://www.bilibili.com/video/BV15MZPB2EcX/" }
          ],
          fullSolution:
            "【(1) 二次 Lagrange 插值与余项估算（6分）】\n" +
            "  在 $x = 5$ 处直接计算三个基函数值：\n" +
            "  • $l_0(5) = \\frac{(5 - 4)(5 - 9)}{(1 - 4)(1 - 9)} = \\frac{-4}{24} = -\\frac{1}{6}$\n" +
            "  • $l_1(5) = \\frac{(5 - 1)(5 - 9)}{(4 - 1)(4 - 9)} = \\frac{-16}{-15} = \\frac{16}{15}$\n" +
            "  • $l_2(5) = \\frac{(5 - 1)(5 - 4)}{(9 - 1)(9 - 4)} = \\frac{4}{40} = \\frac{1}{10}$\n" +
            "  • 近似值 $L_2(5) = 1 \\times \\left(-\\frac{1}{6}\\right) + 2 \\times \\frac{16}{15} + 3 \\times \\frac{1}{10} = \\frac{-5 + 64 + 9}{30} = \\frac{68}{30} = \\frac{34}{15} \\approx 2.2667$\n" +
            "  • 余项公式 $R_2(5) = \\frac{f'''(\\xi)}{3!}(5 - 1)(5 - 4)(5 - 9)$，其中 $f'''(x) = \\frac{3}{8}x^{-5/2}$\n" +
            "    在 $[1, 9]$ 上 $\\max |f'''(\\xi)| = f'''(1) = \\frac{3}{8}$\n" +
            "    $\\implies |R_2(5)| \\le \\frac{3/8}{6} \\times |4 \\times 1 \\times (-4)| = \\frac{1}{16} \\times 16 = 1.0$（精确误差仅 $|\\sqrt{5} - 2.2667| \\approx 0.0306$）。\n\n" +
            "【(2) 代数精度推导与 Simpson 公式（6分）】\n" +
            "  • 分别令 $f(x) = 1,\\; x,\\; x^2$ 代入左右相等：\n" +
            "    - $f(x) = 1$：$w_0 + w_1 + w_2 = 2$\n" +
            "    - $f(x) = x$：$-w_0 + w_2 = 0 \\implies w_0 = w_2$\n" +
            "    - $f(x) = x^2$：$w_0 + w_2 = \\frac{2}{3} \\implies w_0 = w_2 = \\frac{1}{3}$，$w_1 = \\frac{4}{3}$\n" +
            "  • 检验更高次：$f(x) = x^3$ 时左 $= 0$、右 $= -\\frac{1}{3} + \\frac{1}{3} = 0$（成立！）；$f(x) = x^4$ 时左 $= \\frac{2}{5} = 0.4$、右 $= \\frac{2}{3}$（不等！）$\\implies$ 代数精度为 $3$ 次（正是 $[-1, 1]$ 上的 Simpson 公式！）。\n" +
            "  • 用 Simpson 公式算 $\\int_0^2 \\frac{1}{1 + x}\\,\\mathrm{d}x$（$a = 0,\\; b = 2$，中点 $1$）：\n" +
            "$$S = \\frac{2 - 0}{6}\\left[f(0) + 4f(1) + f(2)\\right] = \\frac{1}{3}\\left(1 + 4 \\times \\frac{1}{2} + \\frac{1}{3}\\right) = \\frac{1}{3} \\times \\frac{10}{3} = \\frac{10}{9} \\approx 1.1111$$\n" +
            "    （与真值 $1.0986$ 仅差 $0.0125$！）。"
        },
        {
          score: 12,
          pillar: "数理统计",
          title: "$\\chi^2$ 拟合优度检验（骰子均匀性）+ 总体均值 95% 双侧置信区间",
          prompt:
            "(1)（6分，2024 往年真题原题）为测试一枚骰子是否正常（各面等可能出现 1~6），投掷 120 次，频数依次为 $[15, 18, 26, 27, 22, 12]$。在 $\\alpha = 0.05$ 下检验该骰子是否正常（已知 $\\chi^2_{0.05}(5) = 11.0705$）；\n" +
            "(2)（6分，2024 往年真题原题）已知总体 $\\xi \\sim N(\\mu, 1)$，抽容量 $n = 9$ 的样本观测值为 $-4, -4, -2, 0, 0, 0, 2, 4, 4$，写出经验分布函数并求 $\\mu$ 的 95% 双侧置信区间（已知 $u_{0.025} = 1.96$）。",
          videos: [
            { platform: "Bilibili", title: "宋浩《概率论与数理统计》：χ² 拟合优度检验与置信区间", url: "https://www.bilibili.com/video/BV11t4y1y73n/" }
          ],
          fullSolution:
            "【(1) 骰子均匀性 $\\chi^2$ 拟合优度检验（6分）】\n" +
            "  • $H_0: p_1 = p_2 = \\cdots = p_6 = \\frac{1}{6}$（骰子均匀）；理论期望频数 $E_i = 120 \\times \\frac{1}{6} = 20$\n" +
            "  • 计算皮尔逊卡方统计量（自由度 $\\mathrm{df} = k - 1 = 6 - 1 = 5$）：\n" +
            "$$\\chi^2 = \\frac{(15 - 20)^2 + (18 - 20)^2 + (26 - 20)^2 + (27 - 20)^2 + (22 - 20)^2 + (12 - 20)^2}{20} = \\frac{25 + 4 + 36 + 49 + 4 + 64}{20} = \\frac{182}{20} = 9.10$$\n" +
            "  • 比较：$9.10 < \\chi^2_{0.05}(5) = 11.0705$，未落入拒绝域 $\\implies$ 接受 $H_0$，认为该骰子可以看作正常均匀。\n\n" +
            "【(2) 经验分布函数与 95% 置信区间（6分）】\n" +
            "  • 经验分布函数 $F_9(x)$（按跳跃点 $-4$ [2个]、$-2$ [1个]、$0$ [3个]、$2$ [1个]、$4$ [2个] 累计）：\n" +
            "$$F_9(x) = \\begin{cases} 0, & x < -4 \\\\ \\frac{2}{9}, & -4 \\le x < -2 \\\\ \\frac{3}{9}, & -2 \\le x < 0 \\\\ \\frac{6}{9}, & 0 \\le x < 2 \\\\ \\frac{7}{9}, & 2 \\le x < 4 \\\\ 1, & x \\ge 4 \\end{cases}$$\n" +
            "  • 样本均值 $\\bar{x} = \\frac{-4 - 4 - 2 + 0 + 0 + 0 + 2 + 4 + 4}{9} = 0$，方差 $\\sigma^2 = 1$ 已知 $\\implies$ 用 $Z$ 枢轴量：\n" +
            "    95% 双侧置信区间 $= \\bar{x} \\pm u_{0.025} \\cdot \\frac{\\sigma}{\\sqrt{n}} = 0 \\pm 1.96 \\times \\frac{1}{3} = [-0.6533,\\; 0.6533]$。"
        },
        {
          score: 13,
          pillar: "数理统计",
          title: "一元线性回归参数估计、$F$ 检验显著性与区间预测（2024 往年真题原题）",
          prompt:
            "某医院用光电比色计检尿汞时，测得 5 组尿汞含量 $x_i$（mg/l）与消光系数读数 $y_i$：\n" +
            "  $x = [2, 4, 6, 8, 10]$，$y = [70, 130, 210, 270, 320]$\n" +
            "假设服从一元线性回归模型 $\\eta = a + bx + \\varepsilon$，$\\varepsilon \\sim N(0, \\sigma^2)$。已知 $F_{0.05}(1, 3) = 10.128$，$t_{0.025}(3) = 3.182$，试求：\n" +
            "(a)（5分）$a$、$b$、$\\sigma^2$ 的无偏估计值；\n" +
            "(b)（4分）用 $F$ 检验法检验 $H_0: b = 0$ 是否成立（$\\alpha = 0.05$）；\n" +
            "(c)（4分）若 $b \\ne 0$，给出 $x_0 = 5$ 时 $\\eta$ 的 95% 预测（置信）区间。",
          videos: [
            { platform: "Bilibili", title: "一元线性回归参数估计、显著性检验与预测区间", url: "https://www.bilibili.com/video/BV1dC4y1z7wv/" },
            { platform: "Bilibili", title: "一元线性回归 F 检验精讲", url: "https://www.bilibili.com/video/BV12v411w7Pz/" }
          ],
          fullSolution:
            "【(a) 求 $a$、$b$、$\\sigma^2$ 的无偏估计（5分）】\n" +
            "  • $n = 5$，$\\bar{x} = \\frac{30}{5} = 6$，$\\bar{y} = \\frac{1000}{5} = 200$\n" +
            "  • $l_{xx} = (-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2 = 40$\n" +
            "  • $l_{xy} = (-4)(-130) + (-2)(-70) + 0 + 2(70) + 4(120) = 520 + 140 + 140 + 480 = 1280$\n" +
            "  • $l_{yy} = (-130)^2 + (-70)^2 + 10^2 + 70^2 + 120^2 = 16900 + 4900 + 100 + 4900 + 14400 = 41200$\n" +
            "  • 斜率 $\\hat{b} = \\frac{l_{xy}}{l_{xx}} = \\frac{1280}{40} = 32$\n" +
            "  • 截距 $\\hat{a} = \\bar{y} - \\hat{b}\\bar{x} = 200 - 32 \\times 6 = 8$（回归方程：$\\hat{y} = 8 + 32x$）\n" +
            "  • 回归平方和 $U = \\hat{b} \\cdot l_{xy} = 32 \\times 1280 = 40960$\n" +
            "  • 残差平方和 $Q = l_{yy} - U = 41200 - 40960 = 240$\n" +
            "  • $\\sigma^2$ 无偏估计：$\\hat{\\sigma}^2 = \\frac{Q}{n - 2} = \\frac{240}{3} = 80$（$\\hat{\\sigma} = \\sqrt{80} \\approx 8.9443$）。\n\n" +
            "【(b) $F$ 检验回归显著性（4分）】\n" +
            "  • 检验统计量 $F = \\frac{U}{Q / (n - 2)} = \\frac{40960}{80} = 512 \\sim F(1, 3)$\n" +
            "  • 比较：$F = 512 > F_{0.05}(1, 3) = 10.128 \\implies$ 拒绝 $H_0: b = 0$，一元线性回归高度显著！\n\n" +
            "【(c) $x_0 = 5$ 时 $\\eta$ 的 95% 置信区间（4分）】\n" +
            "  • 点预测值：$\\hat{y}_0 = 8 + 32 \\times 5 = 168$\n" +
            "  • 预测个体观测值 $\\eta_0$ 的 95% 预测区间：\n" +
            "$$\\hat{y}_0 \\pm t_{0.025}(3)\\,\\hat{\\sigma}\\sqrt{1 + \\frac{1}{n} + \\frac{(x_0 - \\bar{x})^2}{l_{xx}}} = 168 \\pm 3.182 \\times 8.9443 \\times \\sqrt{1 + \\frac{1}{5} + \\frac{(5 - 6)^2}{40}}$$\n" +
            "    $= 168 \\pm 28.4607 \\times \\sqrt{1.225} = 168 \\pm 31.50 = [136.50,\\; 199.50]$。\n" +
            "  （注：若是均值 $E(\\eta_0)$ 的 95% 置信区间，根号内去掉 $1$，即 $168 \\pm 28.4607 \\times \\sqrt{0.225} = 168 \\pm 13.50 = [154.50,\\; 181.50]$）"
        }
      ]
    },

    /* ==================== 套卷 3：2021-2025 东华数理统计往年真题汇编 ==================== */
    {
      id: "em-paper-stats-past",
      shortTitle: "2021–2025 统计真题集",
      badge: "原图8大真题 · 100分",
      title: "东华大学 2021–2025《工程数学》数理统计往年真题精选（8 题）",
      note: "完整整理你上传的图片 5~12 中东华大学 2021–2022、2024–2025 历年期末真题核心大题（共 8 题合计 100 分），全部附带验算步骤与对应 B站讲解视频。",
      choices: [],
      fillIns: [],
      calcQuestions: [
        {
          score: 14,
          pillar: "数理统计",
          title: "【2024-2025 真题第1题】分段分布函数求常数 $a, b$ 与期望方差",
          prompt:
            "已知随机变量 $\\xi$ 的分布函数为：\n" +
            "$$F(x) = \\begin{cases} 0, & x < -1 \\\\ a + b\\arctan x, & -1 \\le x < 1 \\\\ 1, & x \\ge 1 \\end{cases}$$\n" +
            "试求常数 $a$、$b$，以及期望 $E\\xi$ 和方差 $D\\xi$。",
          videos: [
            { platform: "Bilibili", title: "宋浩《概率论与数理统计》：分布函数与期望方差", url: "https://www.bilibili.com/video/BV11t4y1y73n/" }
          ],
          fullSolution:
            "1) 由连续型随机变量分布函数的连续性（$\\arctan(-1) = -\\frac{\\pi}{4}$，$\\arctan(1) = \\frac{\\pi}{4}$）：\n" +
            "   • $x = -1$ 处：$a - b \\cdot \\frac{\\pi}{4} = 0$\n" +
            "   • $x = +1$ 处：$a + b \\cdot \\frac{\\pi}{4} = 1$\n" +
            "   两式相加得 $2a = 1 \\implies a = \\frac{1}{2}$；相减得 $b \\cdot \\frac{\\pi}{2} = 1 \\implies b = \\frac{2}{\\pi}$。\n\n" +
            "2) 求概率密度函数 $f(x) = F'(x)$：\n" +
            "$$f(x) = \\begin{cases} \\frac{2}{\\pi} \\cdot \\frac{1}{1 + x^2}, & -1 < x < 1 \\\\ 0, & \\text{其他} \\end{cases}$$\n\n" +
            "3) 求期望 $E\\xi$ 与方差 $D\\xi$：\n" +
            "   • 因为 $f(x)$ 在对称区间 $(-1, 1)$ 上为偶函数，故 $x \\cdot f(x)$ 为奇函数 $\\implies E\\xi = 0$。\n" +
            "   • 方差计算：\n" +
            "$$D\\xi = E(\\xi^2) - (E\\xi)^2 = \\int_{-1}^{1} \\frac{2}{\\pi} \\cdot \\frac{x^2}{1 + x^2}\\,\\mathrm{d}x = \\frac{4}{\\pi} \\int_{0}^{1} \\left(1 - \\frac{1}{1 + x^2}\\right)\\mathrm{d}x$$\n" +
            "$$= \\frac{4}{\\pi}\\left[x - \\arctan x\\right]_0^1 = \\frac{4}{\\pi}\\left(1 - \\frac{\\pi}{4}\\right) = \\frac{4}{\\pi} - 1 \\approx 0.2732$$"
        },
        {
          score: 10,
          pillar: "数理统计",
          title: "【2024-2025 真题第2题】构造 $\\chi^2$ 分布求系数 $a, b$ 与自由度",
          prompt:
            "已知 $\\xi_1, \\xi_2, \\xi_3, \\xi_4$ 是来自正态总体 $\\xi \\sim N(0, 4)$ 的简单随机样本，记：\n" +
            "$$\\eta = a(\\xi_1 - 2\\xi_2)^2 + b(3\\xi_3 + 4\\xi_4)^2$$\n" +
            "试求常数 $a$、$b$ 使得 $\\eta$ 服从 $\\chi^2$ 分布，并给出该分布的自由度。",
          videos: [
            { platform: "Bilibili", title: "宋浩《概率论与数理统计》：三大抽样分布（χ²/t/F）", url: "https://www.bilibili.com/video/BV11t4y1y73n/" }
          ],
          fullSolution:
            "1) 考察两项各自的分布（$\\xi_i$ 独立同分布于 $N(0, 4)$）：\n" +
            "   • $U = \\xi_1 - 2\\xi_2 \\sim N(0,\\; 4 + 2^2 \\times 4) = N(0, 20) \\implies \\frac{U}{\\sqrt{20}} \\sim N(0, 1) \\implies \\frac{U^2}{20} \\sim \\chi^2(1)$\n" +
            "   • $V = 3\\xi_3 + 4\\xi_4 \\sim N(0,\\; 3^2 \\times 4 + 4^2 \\times 4) = N(0, 100) \\implies \\frac{V}{10} \\sim N(0, 1) \\implies \\frac{V^2}{100} \\sim \\chi^2(1)$\n\n" +
            "2) 因为 $U$ 只含 $(\\xi_1, \\xi_2)$、$V$ 只含 $(\\xi_3, \\xi_4)$，两者相互独立！\n" +
            "   令 $a = \\frac{1}{20}$，$b = \\frac{1}{100}$，则 $\\eta = \\frac{U^2}{20} + \\frac{V^2}{100} \\sim \\chi^2(1 + 1) = \\chi^2(2)$。\n" +
            "   【结论】$a = \\frac{1}{20}$，$b = \\frac{1}{100}$，自由度为 $2$。"
        },
        {
          score: 12,
          pillar: "数理统计",
          title: "【往年真题第3题】样本均值估计总体均值的误差概率",
          prompt:
            "已知总体 $\\xi \\sim N(\\mu, 1)$，从中抽取容量为 $n$ 的样本 $\\xi_1, \\ldots, \\xi_n$。分别计算当 $n = 1$ 和 $n = 25$ 时，用样本均值 $\\bar{\\xi}$ 去估计总体均值 $\\mu$ 时，误差的绝对值小于等于 $2$ 的概率（计算到可查标准正态表 $\\Phi(x)$ 为止）。",
          videos: [
            { platform: "Bilibili", title: "宋浩《概率论与数理统计》：样本均值分布与正态概率计算", url: "https://www.bilibili.com/video/BV11t4y1y73n/" }
          ],
          fullSolution:
            "因为总体 $\\xi \\sim N(\\mu, 1)$，故样本均值 $\\bar{\\xi} \\sim N\\left(\\mu,\\; \\frac{1}{n}\\right)$，标准化后 $\\sqrt{n}(\\bar{\\xi} - \\mu) \\sim N(0, 1)$。\n" +
            "所求概率为：\n" +
            "$$P(|\\bar{\\xi} - \\mu| \\le 2) = P\\left(|\\sqrt{n}(\\bar{\\xi} - \\mu)| \\le 2\\sqrt{n}\\right) = 2\\Phi(2\\sqrt{n}) - 1$$\n" +
            "• 当 $n = 1$ 时：$P(|\\bar{\\xi} - \\mu| \\le 2) = 2\\Phi(2) - 1$（$\\approx 2 \\times 0.9772 - 1 = 0.9544$）\n" +
            "• 当 $n = 25$ 时：$P(|\\bar{\\xi} - \\mu| \\le 2) = 2\\Phi(2 \\times 5) - 1 = 2\\Phi(10) - 1$（几乎等于 $1$，体现大样本相合性！）。"
        },
        {
          score: 12,
          pillar: "数理统计",
          title: "【2021-2022 真题第5题】单正态总体均值与方差右侧假设检验",
          prompt:
            "为检验一条生产线包装产品的稳定性，假设总体服从正态分布，经 $n = 9$ 次测量得样本均值 $\\bar{x} = 10$，无偏样本标准差 $s^* = 10$（即 $(s^*)^2 = 100$）。在 $\\alpha = 0.05$ 下分别检验：\n" +
            "(1) 总体均值是否大于 $9$？（已知 $t_{0.05}(8) = 1.8596$）\n" +
            "(2) 总体方差是否大于 $80$？（已知 $\\chi^2_{0.05}(8) = 15.5073$）",
          videos: [
            { platform: "Bilibili", title: "宋浩《概率论与数理统计》：单正态总体均值与方差假设检验", url: "https://www.bilibili.com/video/BV11t4y1y73n/" }
          ],
          fullSolution:
            "【(1) 均值右侧 $t$ 检验（$\\sigma$ 未知，自由度 $n - 1 = 8$）】\n" +
            "  • $H_0: \\mu \\le 9$，$H_1: \\mu > 9$\n" +
            "  • 统计量 $T = \\frac{\\bar{x} - 9}{s^* / \\sqrt{n}} = \\frac{10 - 9}{10 / 3} = 0.30 \\sim t(8)$\n" +
            "  • 拒绝域 $\\{ T \\ge t_{0.05}(8) = 1.8596 \\}$\n" +
            "  • 因为 $0.30 < 1.8596$，不能拒绝 $H_0$，不能认为总体均值大于 $9$。\n\n" +
            "【(2) 方差右侧 $\\chi^2$ 检验（自由度 $n - 1 = 8$）】\n" +
            "  • $H_0: \\sigma^2 \\le 80$，$H_1: \\sigma^2 > 80$\n" +
            "  • 统计量 $\\chi^2 = \\frac{(n - 1)(s^*)^2}{\\sigma_0^2} = \\frac{8 \\times 100}{80} = 10.0 \\sim \\chi^2(8)$\n" +
            "  • 拒绝域 $\\{ \\chi^2 \\ge \\chi^2_{0.05}(8) = 15.5073 \\}$\n" +
            "  • 因为 $10.0 < 15.5073$，不能拒绝 $H_0$，不能认为总体方差大于 $80$。"
        },
        {
          score: 14,
          pillar: "数理统计",
          title: "【2024-2025 真题第5题】双正态总体一致性检验（先 $F$ 检方差，再 $t$ 检均值）",
          prompt:
            "有两个正态总体 $\\xi \\sim N(\\mu_1, \\sigma_1^2)$，$\\eta \\sim N(\\mu_2, \\sigma_2^2)$，抽样得：\n" +
            "  $n_1 = n_2 = 32$，$\\bar{x} = 10$，$\\bar{y} = 12$，$s_1^{*2} = 20$，$s_2^{*2} = 30$。\n" +
            "在显著性水平 $\\alpha = 0.05$ 下，能否认为这两个样本来自同一正态总体？（已知 $F_{0.025}(31, 31) = 2.049$，$t_{0.025}(62) \\approx 1.999$）",
          videos: [
            { platform: "Bilibili", title: "宋浩《概率论与数理统计》：双正态总体 F 检验与两样本 t 检验", url: "https://www.bilibili.com/video/BV11t4y1y73n/" }
          ],
          fullSolution:
            "【核心思路】来自同一正态总体 $\\iff$ 方差相等（$\\sigma_1^2 = \\sigma_2^2$）且均值相等（$\\mu_1 = \\mu_2$），必须分两步检验！\n\n" +
            "【第 1 步：方差齐性双侧 $F$ 检验】\n" +
            "  • $H_{01}: \\sigma_1^2 = \\sigma_2^2$，$H_{11}: \\sigma_1^2 \\ne \\sigma_2^2$\n" +
            "  • 把较大样本方差放分子便于直接比右侧临界值：$F = \\frac{s_2^{*2}}{s_1^{*2}} = \\frac{30}{20} = 1.50 \\sim F(31, 31)$\n" +
            "  • 比较：$1.50 < F_{0.025}(31, 31) = 2.049$（且 $> \\frac{1}{2.049}$）$\\implies$ 接受 $H_{01}$，认为两总体方差齐性！\n\n" +
            "【第 2 步：两样本均值相等 $t$ 检验（自由度 $n_1 + n_2 - 2 = 62$）】\n" +
            "  • $H_{02}: \\mu_1 = \\mu_2$，$H_{12}: \\mu_1 \\ne \\mu_2$\n" +
            "  • 合并样本方差：$s_w^2 = \\frac{31 \\times 20 + 31 \\times 30}{62} = 25 \\implies s_w = 5$\n" +
            "  • 检验统计量：\n" +
            "$$T = \\frac{\\bar{x} - \\bar{y}}{s_w\\sqrt{\\frac{1}{32} + \\frac{1}{32}}} = \\frac{10 - 12}{5 \\times 0.25} = \\frac{-2}{1.25} = -1.60$$\n" +
            "  • 比较：$|T| = 1.60 < t_{0.025}(62) \\approx 1.999$（大样本用 $u_{0.025} = 1.96$ 同样 $< 1.96$）$\\implies$ 接受 $H_{02}$！\n\n" +
            "【结论】方差与均值均无显著差异，在 $\\alpha = 0.05$ 下可以认为这两个样本来自同一正态总体。"
        },
        {
          score: 12,
          pillar: "数理统计",
          title: "【往年真题第6题】正四面体骰子均匀性 $\\chi^2$ 拟合优度检验",
          prompt:
            "为检验一个正四面体是否均匀，将四个面分别标上 1、2、3、4 并独立投掷 320 次，得到结果：70 个 1、80 个 2、75 个 3、95 个 4。在 $\\alpha = 0.05$ 下，该骰子是否可以认为是均匀的？（已知 $\\chi^2_{0.05}(3) = 7.815$）",
          videos: [
            { platform: "Bilibili", title: "宋浩《概率论与数理统计》：χ² 拟合优度检验例题", url: "https://www.bilibili.com/video/BV11t4y1y73n/" }
          ],
          fullSolution:
            "1) 提出假设：$H_0: p_1 = p_2 = p_3 = p_4 = \\frac{1}{4}$（正四面体均匀）\n" +
            "2) 理论期望频数：$E_i = 320 \\times \\frac{1}{4} = 80$（$i = 1, 2, 3, 4$）\n" +
            "3) 计算卡方统计量（自由度 $\\mathrm{df} = 4 - 1 = 3$）：\n" +
            "$$\\chi^2 = \\frac{(70 - 80)^2 + (80 - 80)^2 + (75 - 80)^2 + (95 - 80)^2}{80} = \\frac{100 + 0 + 25 + 225}{80} = \\frac{350}{80} = 4.375$$\n" +
            "4) 决策：$4.375 < \\chi^2_{0.05}(3) = 7.815$，未落入拒绝域 $\\implies$ 接受 $H_0$，认为该正四面体骰子是均匀的。"
        },
        {
          score: 14,
          pillar: "数理统计",
          title: "【往年真题第7题】一元线性回归 $t$ 检验与控制范围反求",
          prompt:
            "为得到可控变量 $x$ 与随机变量 $\\eta$ 之间的关系，进行了 $n = 52$ 次试验，得到：\n" +
            "  $\\bar{x} = 1$，$\\bar{y} = 3$，$l_{xx} = 4$，$l_{xy} = 8$，$l_{yy} = 66$。\n" +
            "假设 $\\eta = a + bx + \\varepsilon$（$\\varepsilon \\sim N(0, \\sigma^2)$），已知 $t_{0.025}(50) \\approx 2.0086$（近似取 $u_{0.025} = 1.96$），试求：\n" +
            "(a) $a$、$b$、$\\sigma^2$ 的无偏估计；\n" +
            "(b) 用 $t$ 检验法检验线性方程的显著性（$\\alpha = 0.05$）；\n" +
            "(c) 若要把 $\\eta$ 以约 95% 概率控制在区间 $(0, 6)$ 内，求 $x$ 的控制范围。",
          videos: [
            { platform: "Bilibili", title: "一元线性回归参数估计、t 检验与控制范围求解", url: "https://www.bilibili.com/video/BV1dC4y1z7wv/" }
          ],
          fullSolution:
            "【(a) 无偏估计】\n" +
            "  • $\\hat{b} = \\frac{l_{xy}}{l_{xx}} = \\frac{8}{4} = 2$；$\\hat{a} = \\bar{y} - \\hat{b}\\bar{x} = 3 - 2 \\times 1 = 1$（$\\hat{y} = 1 + 2x$）\n" +
            "  • 残差平方和 $Q = l_{yy} - \\hat{b}\\,l_{xy} = 66 - 2 \\times 8 = 50$\n" +
            "  • $\\hat{\\sigma}^2 = \\frac{Q}{n - 2} = \\frac{50}{50} = 1$（故 $\\hat{\\sigma} = 1$）\n\n" +
            "【(b) 回归显著性 $t$ 检验（自由度 $n - 2 = 50$）】\n" +
            "  • $H_0: b = 0$，$H_1: b \\ne 0$\n" +
            "  • $T = \\frac{\\hat{b}}{\\sqrt{\\hat{\\sigma}^2 / l_{xx}}} = \\frac{2}{\\sqrt{1 / 4}} = \\frac{2}{0.5} = 4.00$\n" +
            "  • 因为 $|T| = 4.00 > t_{0.025}(50) \\approx 2.01 \\implies$ 拒绝 $H_0$，线性回归方程高度显著！\n\n" +
            "【(c) 将 $\\eta$ 控制在 $(0, 6)$ 的 $x$ 范围（近似控制法：$\\hat{y} \\pm 2\\hat{\\sigma} \\subset (0, 6)$）】\n" +
            "  • 置信半宽 $\\Delta \\approx t_{0.025}(50) \\cdot \\hat{\\sigma} \\approx 2 \\times 1 = 2$（若用 $1.96$ 则 $\\Delta = 1.96$）\n" +
            "  • 要求 $(1 + 2x) - 2 > 0$ 且 $(1 + 2x) + 2 < 6$：\n" +
            "    $\\implies 2x - 1 > 0$ 且 $2x + 3 < 6 \\implies 0.5 < x < 1.5$\n" +
            "  （若用 $1.96$ 则 $0.48 < x < 1.52$；若严格解 $\\sqrt{1 + \\frac{1}{52} + \\frac{(x - 1)^2}{4}}$ 区间略微更紧约 $[0.50,\\; 1.50]$）。"
        },
        {
          score: 12,
          pillar: "数理统计",
          title: "【往年真题第8题】移位指数分布的矩估计、边界型极大似然估计（MLE）及无偏性",
          prompt:
            "已知总体 $\\xi$ 的密度函数为\n$$f(x) = \\begin{cases} e^{-(x - \\alpha)}, & x > \\alpha \\\\ 0, & x \\le \\alpha \\end{cases}$$\n$\\xi_1, \\ldots, \\xi_n$ 为简单随机样本。试求：\n" +
            "(a) $\\alpha$ 的矩估计量 $\\hat{\\alpha}_m$ 以及极大似然估计量 $\\hat{\\alpha}_L$；\n" +
            "(b) 讨论两者的无偏性。",
          videos: [
            { platform: "Bilibili", title: "矩估计与极大似然估计（含边界型 MLE 与无偏性）精讲", url: "https://www.bilibili.com/video/BV1w8411m7H3/" }
          ],
          fullSolution:
            "【(a) 矩估计与边界型 MLE】\n" +
            "1) 矩估计 $\\hat{\\alpha}_m$：\n" +
            "   令 $t = x - \\alpha \\ge 0$：\n" +
            "$$E(\\xi) = \\int_{\\alpha}^{\\infty} x e^{-(x - \\alpha)}\\,\\mathrm{d}x = \\int_{0}^{\\infty} (t + \\alpha) e^{-t}\\,\\mathrm{d}t = 1 + \\alpha$$\n" +
            "   令总体一阶矩等于样本均值：$1 + \\alpha = \\bar{\\xi} \\implies \\hat{\\alpha}_m = \\bar{\\xi} - 1$。\n\n" +
            "2) 极大似然估计 $\\hat{\\alpha}_L$（★ 不能盲目求导！）：\n" +
            "   似然函数 $L(\\alpha) = \\prod_{i=1}^{n} e^{-(x_i - \\alpha)} = \\exp\\left(n\\alpha - \\sum_{i=1}^{n} x_i\\right)$，前提条件是所有 $x_i > \\alpha \\iff \\alpha < \\min(x_1, \\ldots, x_n) = x_{(1)}$！\n" +
            "   因为 $L(\\alpha)$ 是关于 $\\alpha$ 的严格单调递增函数，故在可行域 $\\alpha \\le x_{(1)}$ 上于右端点取得最大值：\n" +
            "   $\\hat{\\alpha}_L = \\xi_{(1)} = \\min(\\xi_1, \\ldots, \\xi_n)$。\n\n" +
            "【(b) 无偏性讨论】\n" +
            "1) $E(\\hat{\\alpha}_m) = E(\\bar{\\xi} - 1) = (\\alpha + 1) - 1 = \\alpha \\implies$ 矩估计量 $\\hat{\\alpha}_m$ 是【无偏估计量】！\n" +
            "2) 求最小次序统计量 $\\xi_{(1)}$ 的分布：$P(\\xi_{(1)} > y) = \\left[P(\\xi_1 > y)\\right]^n = \\left[e^{-(y - \\alpha)}\\right]^n = e^{-n(y - \\alpha)}$（$y > \\alpha$），\n" +
            "   即 $\\xi_{(1)} - \\alpha \\sim \\mathrm{Exp}(n)$，故 $E(\\xi_{(1)}) = \\alpha + \\frac{1}{n} \\ne \\alpha$！\n" +
            "   因此极大似然估计量 $\\hat{\\alpha}_L = \\xi_{(1)}$ 是【有偏估计量】（但当 $n \\to \\infty$ 时 $E(\\hat{\\alpha}_L) \\to \\alpha$，为渐近无偏估计量；修正为 $\\xi_{(1)} - \\frac{1}{n}$ 即无偏）。"
        }
      ]
    },

    /* ==================== 套卷 4：2025-2026 期末复习专题（谢臻赟 PPT 5 题） ==================== */
    {
      id: "em-paper-2025-review-xie",
      shortTitle: "2025–2026 期末复习(谢)",
      badge: "2选择+3计算 · 100分",
      title: "2025–2026 学年《工程数学》期末复习精选（谢臻赟 · 5 题）",
      note: "完整收录 2025–2026 学年工程数学期末复习 PPT（谢臻赟）中的 5 道核心例题（统计量分布、无偏性评价、单总体均值 t 检验、一元线性回归、L_9(3^4) 正交试验方差分析），附标准手写体步骤。",
      choices: [
        {
          score: 10,
          stem: "设总体 $X \\sim N(0, \\sigma^2)$，取样 $X_1, X_2, X_3, X_4$，则 $\\frac{X_1^2 + X_2^2}{X_3^2 + X_4^2}$ 服从的分布是（  ）。",
          options: {
            A: "$F(1, 1)$",
            B: "$F(2, 2)$",
            C: "$\\chi^2(2)$",
            D: "$t(2)$"
          },
          answer: "B",
          explanation:
            "因为 $X_1, X_2, X_3, X_4$ 独立同分布于 $N(0, \\sigma^2)$，标准化后 $\\frac{X_i}{\\sigma} \\sim N(0, 1)$（$i = 1, 2, 3, 4$）且相互独立。记 $U = \\frac{X_1^2 + X_2^2}{\\sigma^2} \\sim \\chi^2(2)$，$V = \\frac{X_3^2 + X_4^2}{\\sigma^2} \\sim \\chi^2(2)$，且 $U$ 与 $V$ 相互独立。分子分母同除 $2\\sigma^2$ 得 $\\frac{X_1^2 + X_2^2}{X_3^2 + X_4^2} = \\frac{U / 2}{V / 2} \\sim F(2, 2)$，故选 B。"
        },
        {
          score: 10,
          stem: "设 $X_1, X_2, \\cdots, X_6$ 是来自总体 $X$ 的简单随机样本，且总体均值 $E(X) = \\mu$，记 $\\tilde{\\mu}_1 = \\frac{1}{3}(X_1 + X_2 + X_3)$，$\\tilde{\\mu}_2 = \\frac{1}{6}(X_1 + X_2 + X_3 + X_4 + X_5 + X_6)$，$\\tilde{\\mu}_3 = \\frac{1}{5}(X_1 + X_2 + X_3 + X_4 + X_5)$，$\\tilde{\\mu}_4 = \\frac{1}{4}(X_2 + X_3 + X_4)$，则以上四个统计量「不是」$\\mu$ 的无偏估计量的是（  ）。",
          options: {
            A: "$\\tilde{\\mu}_1$",
            B: "$\\tilde{\\mu}_2$",
            C: "$\\tilde{\\mu}_3$",
            D: "$\\tilde{\\mu}_4$"
          },
          answer: "D",
          explanation:
            "无偏估计量要求 $E(\\tilde{\\mu}) = \\mu$。由期望的线性性质及 $E(X_i) = \\mu$ 逐一验证：$E(\\tilde{\\mu}_1) = \\frac{1}{3}(3\\mu) = \\mu$（无偏）；$E(\\tilde{\\mu}_2) = \\frac{1}{6}(6\\mu) = \\mu$（无偏，且方差最小最有效）；$E(\\tilde{\\mu}_3) = \\frac{1}{5}(5\\mu) = \\mu$（无偏）；$E(\\tilde{\\mu}_4) = \\frac{1}{4}(3\\mu) = \\frac{3}{4}\\mu \\ne \\mu$（有偏）。故 $\\tilde{\\mu}_4$ 不是 $\\mu$ 的无偏估计量，故选 D。"
        }
      ],
      fillIns: [],
      calcQuestions: [
        {
          score: 20,
          pillar: "数理统计",
          title: "假设检验：一批保险丝平均熔化时间的单正态总体均值 $t$ 检验",
          prompt:
            "一批保险丝，抽 $16$ 根，检验通电熔化时间，得 $\\bar{x} = 62.5$，$s^2 = 121$，已知可认为熔化时间服从正态分布，则能否认为此批保险丝的平均熔化时间为 $65$？（$\\alpha = 0.05$，查表知 $t_{0.025}(15) = 2.1315$）",
          videos: [
            { platform: "Bilibili", title: "宋浩《概率论与数理统计》：单总体均值 t 检验全步骤", url: "https://www.bilibili.com/video/BV11t4y1y73n/" }
          ],
          fullSolution:
            "【规范五步法】\n" +
            "1) 提出假设（双侧检验）：\n" +
            "   $H_0: \\mu = 65$，$H_1: \\mu \\ne 65$\n\n" +
            "2) 选取检验统计量：\n" +
            "   总体服从正态分布 $N(\\mu, \\sigma^2)$ 且方差 $\\sigma^2$ 未知，由已知 $n = 16$，$\\bar{x} = 62.5$，$s = \\sqrt{s^2} = \\sqrt{121} = 11$，采用单总体均值 $t$ 检验。在 $H_0$ 成立下：\n" +
            "$$T = \\frac{\\bar{X} - \\mu_0}{S / \\sqrt{n}} \\sim t(n - 1) = t(15)$$\n\n" +
            "3) 确定拒绝域（显著性水平 $\\alpha = 0.05$，双侧检验 $\\frac{\\alpha}{2} = 0.025$）：\n" +
            "   查 $t$ 分布表得临界值 $t_{0.025}(15) = 2.1315$，拒绝域为：\n" +
            "   $W = \\left\\{\\, |T| \\ge 2.1315 \\,\\right\\}$\n\n" +
            "4) 代入样本计算统计量观测值：\n" +
            "$$t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} = \\frac{62.5 - 65}{11 / \\sqrt{16}} = \\frac{-2.5}{11 / 4} = \\frac{-2.5}{2.75} = -\\frac{10}{11} \\approx -0.9091$$\n\n" +
            "5) 做出统计推断：\n" +
            "   因为 $|t| \\approx 0.9091 < 2.1315$，未落入拒绝域，故在显著性水平 $\\alpha = 0.05$ 下【接受原假设 $H_0$（不能拒绝 $H_0$）】，可以认为此批保险丝的平均熔化时间为 $65$。"
        },
        {
          score: 30,
          pillar: "数理统计",
          title: "一元线性回归：居民人均月收入与日常支出的相关系数、拟合直线与预测",
          prompt:
            "随机抽出 $15$ 户居民进行人均月日常支出与人均月收入之间关系的调查，数据如下（单位：百元）：\n" +
            "  收入 $x$：$[102, 96, 97, 102, 91, 158, 54, 83, 123, 106, 129, 138, 81, 92, 64]$\n" +
            "  支出 $y$：$[27, 26, 25, 28, 27, 36, 19, 26, 31, 31, 34, 38, 27, 28, 20]$\n" +
            "试求：(1) 居民人均月支出与人均月收入之间的样本相关系数 $r_{xy}$；\n" +
            "(2) 最小二乘拟合直线 $\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x$；\n" +
            "(3) 根据回归方程估计人均月收入为 $1$ 万元家庭的人均月日常支出。",
          videos: [
            { platform: "Bilibili", title: "一元线性回归参数估计、相关系数与预测精讲", url: "https://www.bilibili.com/video/BV1dC4y1z7wv/" }
          ],
          fullSolution:
            "【第 1 步：计算基本统计和与样本均值】\n" +
            "  已知样本容量 $n = 15$，逐项累加得：\n" +
            "$$\\sum_{i=1}^{15} x_i = 1516,\\quad \\sum_{i=1}^{15} y_i = 423,\\quad \\sum_{i=1}^{15} x_i^2 = 163654,\\quad \\sum_{i=1}^{15} y_i^2 = 12311,\\quad \\sum_{i=1}^{15} x_i y_i = 44632$$\n" +
            "  样本均值：\n" +
            "$$\\bar{x} = \\frac{1516}{15} \\approx 101.07 \\approx 101,\\qquad \\bar{y} = \\frac{423}{15} = 28.2$$\n\n" +
            "【第 2 步：计算离均差平方和与交叉乘积和 $L_{xx}, L_{yy}, L_{xy}$】\n" +
            "$$L_{xx} = \\sum_{i=1}^{15} x_i^2 - \\frac{1}{n}\\left(\\sum_{i=1}^{15} x_i\\right)^2 = 163654 - \\frac{1516^2}{15} \\approx 10436.93 \\approx 10437$$\n" +
            "$$L_{yy} = \\sum_{i=1}^{15} y_i^2 - \\frac{1}{n}\\left(\\sum_{i=1}^{15} y_i\\right)^2 = 12311 - \\frac{423^2}{15} = 12311 - 11928.6 = 382.4$$\n" +
            "$$L_{xy} = \\sum_{i=1}^{15} x_i y_i - \\frac{1}{n}\\left(\\sum_{i=1}^{15} x_i\\right)\\left(\\sum_{i=1}^{15} y_i\\right) = 44632 - \\frac{1516 \\times 423}{15} = 1880.8 \\approx 1881$$\n\n" +
            "【第 3 步：计算样本相关系数 $r_{xy}$】\n" +
            "$$r_{xy} = \\frac{L_{xy}}{\\sqrt{L_{xx} L_{yy}}} = \\frac{1880.8}{\\sqrt{10436.93 \\times 382.4}} \\approx 0.9415 \\approx 0.94$$\n" +
            "  说明居民人均月支出与人均月收入之间存在高度正线性相关关系。\n\n" +
            "【第 4 步：求最小二乘回归系数与拟合直线】\n" +
            "$$\\hat{\\beta}_1 = \\frac{L_{xy}}{L_{xx}} \\approx \\frac{1881}{10437} \\approx 0.18,\\qquad \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x} \\approx 28.2 - 0.18 \\times 101 = 10.02 \\approx 10$$\n" +
            "  （注：按未修约值计算 $\\hat{\\beta}_1 \\approx 0.1802$，$\\hat{\\beta}_0 \\approx 9.99 \\approx 10$）\n" +
            "  故所求一元线性回归方程为：\n" +
            "$$\\hat{y} = 10 + 0.18x$$\n\n" +
            "【第 5 步：点预测（注意单位为“百元”）】\n" +
            "  人均月收入为 $1$ 万元 $= 100$ 百元，令 $x_0 = 100$ 代入回归方程：\n" +
            "$$\\hat{y}_0 = 10 + 0.18 \\times 100 = 28\\;\\text{（百元）} = 2800\\;\\text{元}$$\n" +
            "  即估计人均月收入为 $1$ 万元的家庭，其人均月日常支出约为 $28$ 百元（$2800$ 元）。"
        },
        {
          score: 30,
          pillar: "数理统计",
          title: "正交试验设计 $L_9(3^4)$：化工产品转化率方差分析与最优生产条件",
          prompt:
            "为提高某化工产品的转化率，考察三个三水平因子：$A$（反应温度：$A_1 = 80\\text{℃},\\, A_2 = 85\\text{℃},\\, A_3 = 90\\text{℃}$）、$B$（反应时间：$B_1 = 90\\;\\mathrm{min},\\, B_2 = 120\\;\\mathrm{min},\\, B_3 = 150\\;\\mathrm{min}$）、$C$（催化剂：$C_1 =$ 甲，$C_2 =$ 乙，$C_3 =$ 丙），第 4 列为空白误差列 $e$。采用 $L_9(3^4)$ 正交表安排 9 次试验，结果如下（第 8、9 次试验已由方差分析表精确还原）：\n" +
            "试验1: $(A_1, B_1, C_1, e_1) \\to y_1 = 31$\n" +
            "试验2: $(A_1, B_2, C_2, e_2) \\to y_2 = 54$\n" +
            "试验3: $(A_1, B_3, C_3, e_3) \\to y_3 = 38$\n" +
            "试验4: $(A_2, B_1, C_2, e_3) \\to y_4 = 53$\n" +
            "试验5: $(A_2, B_2, C_3, e_1) \\to y_5 = 49$\n" +
            "试验6: $(A_2, B_3, C_1, e_2) \\to y_6 = 42$\n" +
            "试验7: $(A_3, B_1, C_3, e_2) \\to y_7 = 57$\n" +
            "试验8: $(A_3, B_2, C_1, e_3) \\to y_8 = 62$\n" +
            "试验9: $(A_3, B_3, C_2, e_1) \\to y_9 = 64$\n" +
            "试完成方差分析表，判断各因子的显著性（已知 $F_{0.05}(2, 2) = 19$，$F_{0.10}(2, 2) = 9$），并找出使转化率最高的生产条件。",
          videos: [
            { platform: "Bilibili", title: "数理统计：正交试验 L_9(3^4) 方差分析表手算教程", url: "https://www.bilibili.com/video/BV1KaUUBiESC/" },
            { platform: "Bilibili", title: "正交试验方差分析显著因子例题精讲", url: "https://www.bilibili.com/video/BV1Tb42177b3/" }
          ],
          fullSolution:
            "【第 1 步：计算总和 $T$、校正项 $CT$ 与总平方和 $S_T$】\n" +
            "  • $T = 31 + 54 + 38 + 53 + 49 + 42 + 57 + 62 + 64 = 450$\n" +
            "  • $CT = \\frac{T^2}{9} = \\frac{450^2}{9} = \\frac{202500}{9} = 22500$\n" +
            "  • $\\sum_{i=1}^{9} y_i^2 = 31^2 + 54^2 + 38^2 + 53^2 + 49^2 + 42^2 + 57^2 + 62^2 + 64^2 = 23484$\n" +
            "  • $S_T = \\sum_{i=1}^{9} y_i^2 - CT = 23484 - 22500 = 984$（总自由度 $f_T = 9 - 1 = 8$）\n\n" +
            "【第 2 步：逐列计算各水平和 $T_1, T_2, T_3$（每列之和必验算等于 $450$！）与平方和 $S$】\n" +
            "  • 因子 $A$（温度）：$T_{A1} = 31 + 54 + 38 = 123$，$T_{A2} = 53 + 49 + 42 = 144$，$T_{A3} = 57 + 62 + 64 = 183$（和 $= 450\\;\\checkmark$）\n" +
            "$$S_A = \\frac{123^2 + 144^2 + 183^2}{3} - 22500 = \\frac{69354}{3} - 22500 = 23118 - 22500 = 618$$\n" +
            "  • 因子 $B$（时间）：$T_{B1} = 31 + 53 + 57 = 141$，$T_{B2} = 54 + 49 + 62 = 165$，$T_{B3} = 38 + 42 + 64 = 144$（和 $= 450\\;\\checkmark$）\n" +
            "$$S_B = \\frac{141^2 + 165^2 + 144^2}{3} - 22500 = \\frac{67842}{3} - 22500 = 22614 - 22500 = 114$$\n" +
            "  • 因子 $C$（催化剂）：$T_{C1} = 31 + 42 + 62 = 135$，$T_{C2} = 54 + 53 + 64 = 171$，$T_{C3} = 38 + 49 + 57 = 144$（和 $= 450\\;\\checkmark$）\n" +
            "$$S_C = \\frac{135^2 + 171^2 + 144^2}{3} - 22500 = \\frac{68202}{3} - 22500 = 22734 - 22500 = 234$$\n" +
            "  • 误差列 $e$：$T_{e1} = 31 + 49 + 64 = 144$，$T_{e2} = 54 + 42 + 57 = 153$，$T_{e3} = 38 + 53 + 62 = 153$（和 $= 450\\;\\checkmark$）\n" +
            "$$S_e = \\frac{144^2 + 153^2 + 153^2}{3} - 22500 = \\frac{67554}{3} - 22500 = 22518 - 22500 = 18$$\n" +
            "  ★ 黄金验算：$S_A + S_B + S_C + S_e = 618 + 114 + 234 + 18 = 984 = S_T\\;\\checkmark$\n\n" +
            "【第 3 步：计算均方和 $V = \\frac{S}{f}$ 与 $F$ 比 $F_j = \\frac{V_j}{V_e}$，填写方差分析表】\n" +
            "  各列自由度均为 $f = 3 - 1 = 2$：$V_A = \\frac{618}{2} = 309$，$V_B = \\frac{114}{2} = 57$，$V_C = \\frac{234}{2} = 117$，$V_e = \\frac{18}{2} = 9$；\n" +
            "  $F_A = \\frac{309}{9} = 34.33$，$F_B = \\frac{57}{9} = 6.33$，$F_C = \\frac{117}{9} = 13.00$。\n\n" +
            "  来源 | 平方和 S | 自由度 f | 均方和 V |  F 比  | 显著性\n" +
            "  -----+----------+----------+----------+--------+--------\n" +
            "   A   |   618    |    2     |   309    | 34.33  |   *\n" +
            "   B   |   114    |    2     |    57    |  6.33  |\n" +
            "   C   |   234    |    2     |   117    | 13.00  |  (*)\n" +
            "   e   |    18    |    2     |     9    |   —    |\n" +
            "   T   |   984    |    8     |    —     |   —    |\n\n" +
            "【第 4 步：显著性判断与最优生产条件】\n" +
            "  • 临界值：$F_{0.05}(2, 2) = 19$，$F_{0.10}(2, 2) = 9$。\n" +
            "  • 显著性：$F_A = 34.33 > 19$，因子 $A$（反应温度）在 $\\alpha = 0.05$ 水平下【显著（$*$）】；$9 < F_C = 13.00 < 19$，因子 $C$（催化剂）在 $\\alpha = 0.10$ 水平下【有一定显著影响（$(*)$）】；$F_B = 6.33 < 9$，因子 $B$（反应时间）不显著。主次影响顺序：$A > C > B$。\n" +
            "  • 选优水平（转化率越高越好，各列取最大水平和）：\n" +
            "    - 因子 $A$：$T_{A3} = 183$ 最大 $\\implies$ 选 $A_3$（反应温度 $90\\text{℃}$）\n" +
            "    - 因子 $B$：$T_{B2} = 165$ 最大 $\\implies$ 选 $B_2$（反应时间 $120\\;\\mathrm{min}$）\n" +
            "    - 因子 $C$：$T_{C2} = 171$ 最大 $\\implies$ 选 $C_2$（催化剂 乙）\n" +
            "  • 【最终结论】使转化率最高的生产条件组合为 $A_3 B_2 C_2$（即反应温度 $90\\text{℃}$、反应时间 $120\\;\\mathrm{min}$、选用催化剂乙）。"
        }
      ]
    }
  ];
})(window);
