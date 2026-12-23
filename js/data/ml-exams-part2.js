(function (global) {
  /**
   * 机器学习分章模拟卷（第 4 ~ 7 讲）
   * 严格按期末考试题型配分：选择题 10×3=30分 + 填空题 10×3=30分 + 代码题 10分 + 计算题 2×15=30分 = 100分
   */
  global.ML_MOCK_EXAMS_PART2 = [
    /* ==================== 第 4 讲 模拟卷 ==================== */
    {
      id: "ml-exam-ch4",
      chapterNum: 4,
      shortTitle: "第4讲 线性回归",
      title: "第4讲 · 线性回归 期末模拟卷",
      choices: [
        {
          stem: "关于损失函数（Loss）、代价函数（Cost）与目标函数（Objective）的区别，以下表述最准确的是（  ）。",
          options: {
            A: "三者含义完全等价，没有任何区别",
            B: "损失函数针对单个样本误差，代价函数是整个训练集上损失的汇总/均值，目标函数通常在代价函数基础上加上正则化项",
            C: "目标函数只针对单个样本，损失函数包含正则化项",
            D: "只有深度学习才有损失函数，线性回归只有目标函数"
          },
          answer: "B",
          explanation: "第 4 讲 PPT 专门辨析了三者层级：单样本→Loss，全训练集→Cost，Cost + 正则项→Objective。"
        },
        {
          stem: "线性回归采用均方误差（MSE）作为代价函数，从最优化角度看其最大优势在于（  ）。",
          options: {
            A: "对极端异常值完全不敏感",
            B: "是关于权重参数 $w$ 的凸函数，只存在唯一的全局最小值，不会陷入局部极小值",
            C: "不需要任何梯度即可自动稀疏化特征",
            D: "计算复杂度恒为 $O(1)$"
          },
          answer: "B",
          explanation: "MSE 代价函数是碗状凸二次函数，任意局部极小即全局最小，保证梯度下降能够收敛到全局最优解。"
        },
        {
          stem: "在梯度下降法（Gradient Descent）中，若学习率 $\\alpha$ 设置得过大，最可能出现什么情况？（  ）",
          options: {
            A: "收敛速度极其缓慢，需要上百万步",
            B: "参数越过最低点来回震荡甚至发散（代价函数不降反升）",
            C: "自动退化为正规方程闭式解",
            D: "模型参数全部自动归零"
          },
          answer: "B",
          explanation: "步长过大导致每次更新跨过谷底，损失不断增大直至溢出（发散）；过小则收敛极慢。"
        },
        {
          stem: "对比 BGD（全批量）、SGD（随机）与 MBGD（小批量）三种梯度下降，下列说法错误的是（  ）。",
          options: {
            A: "BGD 每次更新遍历全量数据，方向最准确但在大数据集上极慢",
            B: "SGD 每次仅用 1 个样本更新，速度快，但损失曲线剧烈震荡",
            C: "MBGD 每次取一小批样本，兼顾 GPU/矩阵并行加速与收敛稳定性，是工程主流",
            D: "SGD 一定比 BGD 更精确地停在全局最优点上且没有任何震荡"
          },
          answer: "D",
          explanation: "SGD 因单样本梯度含随机噪声，会在最优点附近持续震荡，通常需要配合学习率衰减（Learning Schedule）。"
        },
        {
          stem: "关于线性回归的「正规方程法」$w = (X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}y$ 与「梯度下降法」对比，说法正确的是（  ）。",
          options: {
            A: "正规方程法必须手动反复调试学习率 $\\alpha$ 且必须先做特征缩放",
            B: "正规方程法涉及 $n \\times n$ 矩阵求逆，时间复杂度约为 $O(n^3)$，特征数 $n$ 极大（如 $n > 10^4$）时极慢",
            C: "梯度下降法时间复杂度为 $O(n^3)$，比正规方程更怕高维特征",
            D: "无论特征是否完全共线，$X^{\\mathrm{T}}X$ 永远保证可逆"
          },
          answer: "B",
          explanation: "正规方程无需学习率也无需特征缩放，但求逆复杂度 $O(n^3)$ 使其不适用于超高维特征；且存在多重共线性或 $m < n$ 时 $X^{\\mathrm{T}}X$ 不可逆。"
        },
        {
          stem: "如果一个回归模型在训练集上的 MSE 极低（接近 $0$），但在测试集上的 MSE 极高，该现象属于（  ）。",
          options: {
            A: "欠拟合（高偏差）",
            B: "过拟合（高方差）",
            C: "数据标准化成功",
            D: "学习率过小未收敛"
          },
          answer: "B",
          explanation: "训练误差极低而测试误差高说明模型过度拟合了训练集噪声，泛化能力差，属于过拟合（高方差）。"
        },
        {
          stem: "关于岭回归（Ridge，$L_2$ 正则）与套索回归（Lasso，$L_1$ 正则）的区别，正确的是（  ）。",
          options: {
            A: "岭回归倾向产生稀疏解（大量权重精确等于 $0$），自动做特征选择",
            B: "Lasso 回归倾向产生稀疏解（部分特征权重精确缩减为 $0$），兼具特征选择功能",
            C: "岭回归与 Lasso 回归都需要重点惩罚偏置项（截距 $b$）",
            D: "使用正则化回归前不需要对特征进行尺度缩放"
          },
          answer: "B",
          explanation: "$L_1$ 菱形约束的尖角落在坐标轴上，易使不重要特征权重精确为 $0$（稀疏解）；$L_2$ 仅平滑缩小权重。二者均不惩罚偏置项，且使用前必须做特征缩放！"
        },
        {
          stem: "岭回归闭式解 $w = (X^{\\mathrm{T}}X + \\alpha A)^{-1}X^{\\mathrm{T}}y$ 中，矩阵 $A$ 是左上角元素为 $0$、其余主对角线元素为 $1$ 的矩阵。将左上角置为 $0$ 的原因是（  ）。",
          options: {
            A: "第一个样本是异常值需要剔除",
            B: "不对偏置项（截距 $w_0$）施加正则化惩罚",
            C: "为了使矩阵变为奇异不可逆矩阵",
            D: "简化矩阵乘法次数"
          },
          answer: "B",
          explanation: "增广矩阵首列对应截距 $w_0$，正则化只约束特征斜率权重而不惩罚截距，故 $A_{00} = 0$。"
        },
        {
          stem: "在弹性网络（Elastic Net）回归中，正则项为 $L_1$ 与 $L_2$ 的加权混合，由参数 $r$（sklearn 中为 l1_ratio）控制。当 $r = 0$ 与 $r = 1$ 时分别退化为（  ）。",
          options: {
            A: "Lasso 回归、Ridge 回归",
            B: "Ridge 回归、Lasso 回归",
            C: "普通最小二乘、逻辑回归",
            D: "逻辑回归、岭回归"
          },
          answer: "B",
          explanation: "正则项形式为 $r\\alpha L_1 + \\frac{1 - r}{2}\\alpha L_2$：$r = 0$ 仅剩 $L_2$（Ridge），$r = 1$ 仅剩 $L_1$（Lasso）。"
        },
        {
          stem: "在评估回归模型性能时，若数据中存在少量极大离群点，以下哪个指标相比 MSE 对异常值更鲁棒（不容易被单个大误差平方放大）？（  ）",
          options: {
            A: "MSE（均方误差）",
            B: "SSE（残差平方和）",
            C: "MAE（平均绝对误差）",
            D: "方差的平方"
          },
          answer: "C",
          explanation: "MAE 对误差取绝对值（一次方）而非平方，受极端离群点的影响远小于 MSE。"
        }
      ],
      fillIns: [
        {
          stem: "多元线性回归的基本预测函数写为向量形式是 $f(x) =$ ______。",
          displayAnswer: "$w^{\\mathrm{T}}x + b$",
          accepted: ["w^Tx+b", "w·x+b", "wx+b", "w^T x + b", "w*x+b"],
          explanation: "特征向量 $x$ 与权重向量 $w$ 做内积再加上偏置（截距）$b$。"
        },
        {
          stem: "线性回归正规方程法的闭式解析解公式为 $w =$ ______。",
          displayAnswer: "$(X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}y$",
          accepted: ["(X^TX)^(-1)X^Ty", "(X^T X)^(-1) X^T y", "(X'X)^-1X'y"],
          explanation: "令均方误差代价函数对 $w$ 的梯度等于零，解出正规方程即得该解析解。"
        },
        {
          stem: "在梯度下降算法迭代更新各个权重参数 $\\theta_0, \\theta_1, \\ldots, \\theta_n$ 时，所有参数必须采用 ______ 更新方式（不能用刚算出的新 $\\theta_0$ 去算本步的 $\\theta_1$）。",
          displayAnswer: "同步",
          accepted: ["同步", "同时", "同步更新"],
          explanation: "本步所有偏导都必须基于更新前的旧参数同时计算，然后再一起赋值。"
        },
        {
          stem: "机器学习中，模型过简单导致训练和测试误差都高称为欠拟合，对应偏差-方差分解中的高 ______；模型过复杂导致测试误差高称为过拟合，对应高 ______。",
          displayAnswer: "偏差；方差",
          accepted: ["偏差 方差", "偏差;方差", "偏差；方差"],
          explanation: "欠拟合 = 高偏差（Bias）；过拟合 = 高方差（Variance）。"
        },
        {
          stem: "岭回归（Ridge）在均方误差基础上加入权重向量的 ______ 范数平方惩罚项；Lasso 回归则加入 ______ 范数惩罚项。",
          displayAnswer: "$L_2$；$L_1$",
          accepted: ["L2 L1", "L2;L1", "L2；L1", "2 1"],
          explanation: "Ridge 使用 $L_2$ 正则（$\\sum w_j^2$），Lasso 使用 $L_1$ 正则（$\\sum |w_j|$）。"
        },
        {
          stem: "当特征之间存在严重多重共线性或特征维数 $n$ 大于样本数 $m$ 时，矩阵 $X^{\\mathrm{T}}X$ 是奇异不可逆的；加入 Ridge $L_2$ 正则项后，矩阵 $X^{\\mathrm{T}}X + \\alpha I$ 变为严格正定，从而保证了矩阵一定 ______。",
          displayAnswer: "可逆",
          accepted: ["可逆", "非奇异", "满秩"],
          explanation: "正定矩阵所有特征值大于 $0$，必可逆，这是岭回归在数值代数上的重要优点。"
        },
        {
          stem: "由于正则化直接惩罚各权重 $w_j$ 的绝对大小，不同量纲特征对应的权重大小差异巨大，因此在应用 Ridge、Lasso 或 ElasticNet 之前必须先执行 ______。",
          displayAnswer: "特征缩放（标准化）",
          accepted: ["特征缩放", "标准化", "StandardScaler", "归一化"],
          explanation: "不缩放会导致尺度小的特征对应巨大权重，从而被正则化过度误杀。"
        },
        {
          stem: "回归模型的两个最基本误差评估指标是均方误差 $\\mathrm{MSE} = \\frac{1}{m}\\sum_{i=1}^{m}(y_i - \\hat{y}_i)^2$ 和平均绝对误差 $\\mathrm{MAE} =$ ______。",
          displayAnswer: "$\\frac{1}{m}\\sum_{i=1}^{m}|y_i - \\hat{y}_i|$",
          accepted: ["(1/m)∑|y_i-ŷ_i|", "1/m∑|y_i-ŷ_i|", "绝对误差的平均值"],
          explanation: "MAE 即所有样本预测值与真实值之差的绝对值的算术平均。"
        },
        {
          stem: "在 sklearn 中，使用随机梯度下降法求解大规模线性回归问题（并可通过 penalty 参数切换 $L_1$ / $L_2$ / ElasticNet 正则）的类是 ______。",
          displayAnswer: "SGDRegressor",
          accepted: ["SGDRegressor", "sklearn.linear_model.SGDRegressor"],
          explanation: "LinearRegression 使用 SVD 解析解；大规模数据迭代优化常用 SGDRegressor。"
        },
        {
          stem: "在 sklearn 中，训练完线性回归模型 reg.fit(X, y) 后，可通过属性 ______ 查看学得的权重向量，通过 ______ 查看截距项。",
          displayAnswer: "coef_；intercept_",
          accepted: ["coef_ intercept_", "coef_;intercept_", "coef_；intercept_", "reg.coef_ reg.intercept_"],
          explanation: "sklearn 约定：训练后从数据学得的属性均以下划线结尾，coef_ 为权重，intercept_ 为截距。"
        }
      ],
      codeQuestion: {
        score: 10,
        title: "多项式特征 + 标准化 + 岭回归与 Lasso 对比流水线",
        prompt:
          "为缓解高次多项式回归带来的过拟合，请补全下方代码中的 5 处空白：构造 3 次多项式特征 → 标准化 → 分别训练 Ridge(alpha=1.0) 与 Lasso(alpha=0.1)，并在测试集上计算 MSE 指标，同时统计 Lasso 置零的特征数量。",
        starterCode:
          "import numpy as np\n" +
          "from sklearn.pipeline import make_pipeline\n" +
          "from sklearn.preprocessing import PolynomialFeatures, StandardScaler\n" +
          "from sklearn.linear_model import ___(1)___, ___(2)___\n" +
          "from sklearn.metrics import ___(3)___\n\n" +
          "ridge_pipe = make_pipeline(PolynomialFeatures(degree=3), StandardScaler(), Ridge(alpha=1.0))\n" +
          "lasso_pipe = make_pipeline(PolynomialFeatures(degree=3), StandardScaler(), Lasso(alpha=0.1))\n\n" +
          "ridge_pipe.fit(X_train, y_train)\n" +
          "lasso_pipe.fit(X_train, y_train)\n\n" +
          "mse_ridge = mean_squared_error(y_test, ridge_pipe.___(4)___(X_test))\n" +
          "mse_lasso = mean_squared_error(y_test, lasso_pipe.predict(X_test))\n" +
          "zero_cnt = np.sum(lasso_pipe.named_steps['lasso'].___(5)___ == 0)\n" +
          "print(f'Ridge MSE={mse_ridge:.3f}, Lasso MSE={mse_lasso:.3f}, Lasso置零特征数={zero_cnt}')",
        referenceCode:
          "import numpy as np\n" +
          "from sklearn.pipeline import make_pipeline\n" +
          "from sklearn.preprocessing import PolynomialFeatures, StandardScaler\n" +
          "from sklearn.linear_model import Ridge, Lasso\n" +
          "from sklearn.metrics import mean_squared_error\n\n" +
          "ridge_pipe = make_pipeline(PolynomialFeatures(degree=3), StandardScaler(), Ridge(alpha=1.0))\n" +
          "lasso_pipe = make_pipeline(PolynomialFeatures(degree=3), StandardScaler(), Lasso(alpha=0.1))\n\n" +
          "ridge_pipe.fit(X_train, y_train)\n" +
          "lasso_pipe.fit(X_train, y_train)\n\n" +
          "mse_ridge = mean_squared_error(y_test, ridge_pipe.predict(X_test))\n" +
          "mse_lasso = mean_squared_error(y_test, lasso_pipe.predict(X_test))\n" +
          "zero_cnt = np.sum(lasso_pipe.named_steps['lasso'].coef_ == 0)\n" +
          "print(f'Ridge MSE={mse_ridge:.3f}, Lasso MSE={mse_lasso:.3f}, Lasso置零特征数={zero_cnt}')",
        explanation:
          "PolynomialFeatures + StandardScaler + Ridge/Lasso 是解决非线性欠拟合与高维过拟合的标准 sklearn 组合；注意通过 .coef_ 检视 Lasso 的稀疏特征选择效果。",
        rubric: [
          { label: "(1) 正确填入 Ridge", score: 2 },
          { label: "(2) 正确填入 Lasso", score: 2 },
          { label: "(3) 正确导入 mean_squared_error", score: 2 },
          { label: "(4) 正确调用 predict 对测试集预测", score: 2 },
          { label: "(5) 正确访问属性 coef_ 统计权重为 $0$ 的个数", score: 2 }
        ]
      },
      calcQuestions: [
        {
          score: 15,
          title: "正规方程闭式解与 MSE / MAE 误差计算",
          prompt:
            "已知 4 组房价训练样本（面积 $x$ 单位百平米，房价 $y$ 单位百万元）：\n" +
            "  $(x_1 = 0,\\, y_1 = 1),\\; (x_2 = 1,\\, y_2 = 3),\\; (x_3 = 2,\\, y_3 = 4),\\; (x_4 = 3,\\, y_4 = 8)$\n" +
            "拟合一元线性模型 $\\hat{y} = wx + b$（增广矩阵 $X = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\\\ 1 & 3 \\end{bmatrix}$，参数向量 $\\theta = [b,\\, w]^{\\mathrm{T}}$）。\n\n" +
            "请计算：\n" +
            "(1)（8分）写出 $X^{\\mathrm{T}}X$ 和 $X^{\\mathrm{T}}y$，并用正规方程 $\\theta^* = (X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}y$ 求精确最优参数 $b^*$ 与 $w^*$；\n" +
            "(2)（7分）使用求得的模型计算 4 个训练样本的预测值 $\\hat{y}_i$，并求出该训练集上的 MSE 和 MAE。",
          fullSolution:
            "(1) 正规方程求解：\n" +
            "  • 计算 $X^{\\mathrm{T}}X$：\n" +
            "$$X^{\\mathrm{T}}X = \\begin{bmatrix} 4 & 0 + 1 + 2 + 3 \\\\ 0 + 1 + 2 + 3 & 0 + 1 + 4 + 9 \\end{bmatrix} = \\begin{bmatrix} 4 & 6 \\\\ 6 & 14 \\end{bmatrix}$$\n" +
            "  • 行列式 $\\det(X^{\\mathrm{T}}X) = 4 \\times 14 - 6 \\times 6 = 56 - 36 = 20$\n" +
            "  • 逆矩阵：\n" +
            "$$(X^{\\mathrm{T}}X)^{-1} = \\frac{1}{20}\\begin{bmatrix} 14 & -6 \\\\ -6 & 4 \\end{bmatrix}$$\n" +
            "  • 计算 $X^{\\mathrm{T}}y$：\n" +
            "$$X^{\\mathrm{T}}y = \\begin{bmatrix} 1 + 3 + 4 + 8 \\\\ 0 \\times 1 + 1 \\times 3 + 2 \\times 4 + 3 \\times 8 \\end{bmatrix} = \\begin{bmatrix} 16 \\\\ 35 \\end{bmatrix}$$\n" +
            "  • 求最优参数 $\\theta^*$：\n" +
            "$$\\theta^* = \\begin{bmatrix} b^* \\\\ w^* \\end{bmatrix} = \\frac{1}{20}\\begin{bmatrix} 14 \\times 16 - 6 \\times 35 \\\\ -6 \\times 16 + 4 \\times 35 \\end{bmatrix} = \\frac{1}{20}\\begin{bmatrix} 224 - 210 \\\\ -96 + 140 \\end{bmatrix} = \\frac{1}{20}\\begin{bmatrix} 14 \\\\ 44 \\end{bmatrix} = \\begin{bmatrix} 0.7 \\\\ 2.2 \\end{bmatrix}$$\n" +
            "  故最优线性回归方程为：$\\hat{y} = 2.2x + 0.7$。\n\n" +
            "(2) 预测值与误差计算：\n" +
            "  • $x = 0$：$\\hat{y}_1 = 0.7$，误差 $|0.7 - 1| = 0.3$，平方 $0.09$\n" +
            "  • $x = 1$：$\\hat{y}_2 = 2.9$，误差 $|2.9 - 3| = 0.1$，平方 $0.01$\n" +
            "  • $x = 2$：$\\hat{y}_3 = 5.1$，误差 $|5.1 - 4| = 1.1$，平方 $1.21$\n" +
            "  • $x = 3$：$\\hat{y}_4 = 7.3$，误差 $|7.3 - 8| = 0.7$，平方 $0.49$\n" +
            "  • $\\mathrm{MSE} = \\frac{0.09 + 0.01 + 1.21 + 0.49}{4} = \\frac{1.80}{4} = 0.45$\n" +
            "  • $\\mathrm{MAE} = \\frac{0.3 + 0.1 + 1.1 + 0.7}{4} = \\frac{2.2}{4} = 0.55$。",
          rubric: [
            { label: "正确算出 $X^{\\mathrm{T}}X = \\begin{bmatrix} 4 & 6 \\\\ 6 & 14 \\end{bmatrix}$ 与 $X^{\\mathrm{T}}y = \\begin{bmatrix} 16 \\\\ 35 \\end{bmatrix}$", score: 4 },
            { label: "正确求逆并得出 $b^* = 0.7$，$w^* = 2.2$", score: 4 },
            { label: "正确算出 4 个预测值 $[0.7,\\, 2.9,\\, 5.1,\\, 7.3]$", score: 3 },
            { label: "正确算出 $\\mathrm{MSE} = 0.45$ 与 $\\mathrm{MAE} = 0.55$", score: 4 }
          ]
        },
        {
          score: 15,
          title: "带 $L_2$ 正则化（岭回归）的梯度下降同步更新计算",
          prompt:
            "考虑带 $L_2$ 正则化的一元岭回归目标函数（不惩罚偏置 $b$）：\n" +
            "$$J(w, b) = \\frac{1}{2m}\\sum_{i=1}^{m}(w x_i + b - y_i)^2 + \\frac{\\lambda}{2}w^2$$\n" +
            "给定 $m = 2$ 个训练样本：$(x_1 = 1,\\, y_1 = 3)$ 和 $(x_2 = 3,\\, y_2 = 7)$，正则化系数 $\\lambda = 0.5$，学习率 $\\alpha = 0.1$，初始参数 $w^{(0)} = 1,\\, b^{(0)} = 0$。\n\n" +
            "请计算：\n" +
            "(1)（5分）写出 $\\frac{\\partial J}{\\partial w}$ 与 $\\frac{\\partial J}{\\partial b}$ 的解析表达式（体现 $L_2$ 正则对 $w$ 与 $b$ 的区别）；\n" +
            "(2)（6分）在初始点 $w^{(0)} = 1,\\, b^{(0)} = 0$ 处计算目标函数值 $J(1, 0)$ 及两个偏导数值；\n" +
            "(3)（4分）执行 1 步同步梯度下降，写出更新后的 $w^{(1)}$ 与 $b^{(1)}$。",
          fullSolution:
            "(1) 偏导表达式（注意正则项仅对 $w$ 求导产生 $+\\lambda w$，对 $b$ 偏导为 $0$）：\n" +
            "  • $\\frac{\\partial J}{\\partial w} = \\frac{1}{m}\\sum_{i=1}^{m}(w x_i + b - y_i)x_i + \\lambda w$\n" +
            "  • $\\frac{\\partial J}{\\partial b} = \\frac{1}{m}\\sum_{i=1}^{m}(w x_i + b - y_i)$\n\n" +
            "(2) 代入 $w = 1,\\, b = 0,\\, m = 2,\\, \\lambda = 0.5$：\n" +
            "  • 预测与误差：\n" +
            "    - 样本 1：$h(1) = 1$，误差 $e_1 = 1 - 3 = -2$\n" +
            "    - 样本 2：$h(3) = 3$，误差 $e_2 = 3 - 7 = -4$\n" +
            "  • 初始目标函数值：\n" +
            "    $$J(1, 0) = \\frac{1}{4}\\left[(-2)^2 + (-4)^2\\right] + \\frac{0.5}{2} \\times 1^2 = \\frac{20}{4} + 0.25 = 5.25$$\n" +
            "  • 偏导数值：\n" +
            "    - $\\frac{\\partial J}{\\partial w} = \\frac{1}{2}\\left[(-2) \\times 1 + (-4) \\times 3\\right] + 0.5 \\times 1 = \\frac{1}{2}(-14) + 0.5 = -7 + 0.5 = -6.5$\n" +
            "    - $\\frac{\\partial J}{\\partial b} = \\frac{1}{2}\\left[(-2) + (-4)\\right] = -3.0$\n\n" +
            "(3) 同步更新（$\\alpha = 0.1$）：\n" +
            "  • $w^{(1)} = 1 - 0.1 \\times (-6.5) = 1.65$\n" +
            "  • $b^{(1)} = 0 - 0.1 \\times (-3.0) = 0.30$。",
          rubric: [
            { label: "(1) 正确写出含 $+\\lambda w$ 的 $\\frac{\\partial J}{\\partial w}$ 与不含正则项的 $\\frac{\\partial J}{\\partial b}$", score: 5 },
            { label: "(2) 正确算出 $J(1, 0) = 5.25$", score: 2 },
            { label: "(2) 正确算出 $\\frac{\\partial J}{\\partial w} = -6.5$ 与 $\\frac{\\partial J}{\\partial b} = -3.0$", score: 4 },
            { label: "(3) 正确同步更新得出 $w^{(1)} = 1.65$，$b^{(1)} = 0.30$", score: 4 }
          ]
        }
      ]
    },

    /* ==================== 第 5 讲 模拟卷 ==================== */
    {
      id: "ml-exam-ch5",
      chapterNum: 5,
      shortTitle: "第5讲 感知机",
      title: "第5讲 · 感知机 期末模拟卷",
      choices: [
        {
          stem: "关于感知机（Perceptron）模型的定位，下列说法正确的是（  ）。",
          options: {
            A: "多分类非线性生成式模型，输出概率分布",
            B: "二分类线性判别模型，输出空间为 $\\{+1, -1\\}$",
            C: "无监督聚类模型，需要指定簇数 $K$",
            D: "连续值回归模型，使用均方误差损失"
          },
          answer: "B",
          explanation: "感知机 $f(x) = \\operatorname{sign}(w \\cdot x + b)$ 是经典的二分类线性判别模型，输出类别标记 $\\{+1, -1\\}$。"
        },
        {
          stem: "对于训练样本 $(x_i, y_i)$（$y_i \\in \\{+1, -1\\}$），其在分离超平面 $w \\cdot x + b = 0$ 下被「误分类」的判别条件是（  ）。",
          options: {
            A: "$y_i(w \\cdot x_i + b) > 0$",
            B: "$y_i(w \\cdot x_i + b) \\le 0$",
            C: "$w \\cdot x_i + b = 1$",
            D: "$\\|w\\| = 0$"
          },
          answer: "B",
          explanation: "正样本预测为负或负样本预测为正（含落在超平面上）时，$y_i$ 与 $w \\cdot x_i + b$ 异号或为 $0$，即 $y_i(w \\cdot x_i + b) \\le 0$。"
        },
        {
          stem: "感知机不直接采用「误分类点总数」作为损失函数，根本原因是（  ）。",
          options: {
            A: "误分类点总数太大算不出来",
            B: "误分类点总数关于参数 $(w, b)$ 不是连续可导函数，无法使用梯度下降法优化",
            C: "误分类点总数总是等于 $0$",
            D: "误分类点总数只能用于多分类"
          },
          answer: "B",
          explanation: "阶跃计数函数处处导数为 $0$ 或不存在，故感知机改用误分类点到超平面的总函数距离 $L(w, b) = -\\sum_{x_i \\in M} y_i(w \\cdot x_i + b)$。"
        },
        {
          stem: "在推导感知机损失函数时，为何可以将点到超平面几何距离中的分母 $\\frac{1}{\\|w\\|}$ 省略不写？（  ）",
          options: {
            A: "因为 $\\|w\\|$ 在迭代中始终严格等于 $1$",
            B: "因为 $\\frac{1}{\\|w\\|} > 0$ 不影响误分类符号判定，且只要无误分类点（$M$ 为空）损失即为 $0$，去掉分母后损失变为简单线性函数极易求导",
            C: "因为感知机不需要求最大值或最小值",
            D: "因为 $\\frac{1}{\\|w\\|}$ 会让超平面变成非线性曲面"
          },
          answer: "B",
          explanation: "感知机只追求将两类分开（$M = \\emptyset$）而不追求最大化几何间隔，去掉 $\\frac{1}{\\|w\\|}$ 不改变可行解判定且极大简化梯度计算。"
        },
        {
          stem: "感知机原始形式采用随机梯度下降（SGD），当选中一个误分类点 $(x_i, y_i)$ 且学习率为 $\\eta$ 时，参数更新规则是（  ）。",
          options: {
            A: "$w \\leftarrow w - \\eta y_i x_i$，$b \\leftarrow b - \\eta y_i$",
            B: "$w \\leftarrow w + \\eta y_i x_i$，$b \\leftarrow b + \\eta y_i$",
            C: "$w \\leftarrow w + \\eta x_i$，$b \\leftarrow b + \\eta$",
            D: "$w \\leftarrow \\eta y_i x_i$，$b \\leftarrow \\eta y_i$"
          },
          answer: "B",
          explanation: "因为 $\\nabla_w L = -y_i x_i$，$\\nabla_b L = -y_i$，沿负梯度方向更新即 $w \\leftarrow w - \\eta(-y_i x_i) = w + \\eta y_i x_i$，$b \\leftarrow b + \\eta y_i$。"
        },
        {
          stem: "当训练数据集线性可分时，感知机求得的分离超平面解具有什么性质？（  ）",
          options: {
            A: "存在且唯一，与初值和样本遍历顺序完全无关",
            B: "不唯一，最终解依赖于初值 $(w_0, b_0)$ 及迭代中选取误分类点的顺序",
            C: "一定经过坐标原点",
            D: "必然保证几何间隔最大"
          },
          answer: "B",
          explanation: "线性可分数据存在无穷多个分离超平面，感知机找到任意一个使 $M = \\emptyset$ 即停止，解不唯一（追求唯一最大间隔的是 SVM！）。"
        },
        {
          stem: "根据 Novikoff 收敛性定理，当训练集线性可分时，感知机原始和对偶算法的误分类次数 $k$ 存在有限上界（  ）。",
          options: {
            A: "$k \\le \\frac{R}{\\gamma}$",
            B: "$k \\le \\left(\\frac{R}{\\gamma}\\right)^2$",
            C: "$k \\le \\frac{\\gamma}{R}$",
            D: "$k \\le 2^N$"
          },
          answer: "B",
          explanation: "Novikoff 定理证明误分类次数 $k \\le \\left(\\frac{R}{\\gamma}\\right)^2$，其中 $R = \\max \\|\\hat{x}_i\\|$，$\\gamma$ 为最优超平面间隔，保证了有限步收敛。"
        },
        {
          stem: "感知机对偶形式在计算效率上的核心优势来自于（  ）。",
          options: {
            A: "把学习率 $\\eta$ 固定为 $0$",
            B: "迭代判别式中样本仅以内积 $x_j \\cdot x_i$ 形式出现，可预先计算 Gram 矩阵并直接查表加速",
            C: "不再需要任何类别标签 $y_i$",
            D: "能自动解决异或（XOR）线性不可分问题"
          },
          answer: "B",
          explanation: "预先计算 $N \\times N$ 对称 Gram 矩阵 $G = [x_i \\cdot x_j]$，每次判定直接查表乘加，尤其在样本维数高而样本数适中时速度极快。"
        },
        {
          stem: "单层感知机无法解决经典「异或（XOR）」分类问题的根本原因是（  ）。",
          options: {
            A: "XOR 问题有 4 个类别",
            B: "XOR 数据在二维输入平面上是线性不可分的，不存在一条直线能把 $(0,0),(1,1)$ 与 $(0,1),(1,0)$ 分开",
            C: "XOR 问题无法计算 Gram 矩阵",
            D: "XOR 的学习率选得太小"
          },
          answer: "B",
          explanation: "单层感知机只能产生线性超平面，无法划分线性不可分数据（XOR），需引入多层感知机（MLP）或核方法。"
        },
        {
          stem: "当数据线性不可分导致标准感知机震荡不收敛时，通过在迭代过程中始终记录并保留「在全体训练集上误分类点最少的那组历史权重」的经典改进算法称为（  ）。",
          options: {
            A: "拉普拉斯算法",
            B: "口袋算法（Pocket Algorithm）",
            C: "肘部法则",
            D: "自助采样算法"
          },
          answer: "B",
          explanation: "口袋算法（Pocket Algorithm）像把历史最好权值放进口袋一样，迭代时仅当新权值错误更少才替换，适用于线性不可分场景。"
        }
      ],
      fillIns: [
        {
          stem: "感知机的数学模型表达式为 $f(x) =$ ______，其分离超平面方程为 ______。",
          displayAnswer: "$\\operatorname{sign}(w \\cdot x + b)$；$w \\cdot x + b = 0$",
          accepted: ["sign(w·x+b) w·x+b=0", "sign(w·x+b);w·x+b=0", "sign(wx+b) wx+b=0", "sign(w·x + b)；w·x + b = 0"],
          explanation: "$\\operatorname{sign}$ 为符号函数（$\\ge 0$ 取 $+1$，$< 0$ 取 $-1$），决策边界是超平面 $w \\cdot x + b = 0$。"
        },
        {
          stem: "在分离超平面 $w \\cdot x + b = 0$ 中，向量 $w$ 称为超平面的 ______，标量 $b$ 称为超平面的 ______。",
          displayAnswer: "法向量；截距",
          accepted: ["法向量 截距", "法向量;截距", "法向量；截距", "法向量 偏置"],
          explanation: "法向量 $w$ 决定超平面的方向，截距 $b$ 决定超平面与原点的距离偏移。"
        },
        {
          stem: "任一点 $x_0$ 到超平面 $w \\cdot x + b = 0$ 的欧氏（几何）距离公式为 ______。",
          displayAnswer: "$\\frac{|w \\cdot x_0 + b|}{\\|w\\|}$",
          accepted: ["|w·x_0+b|/‖w‖", "|w·x+b|/||w||", "|wx+b|/||w||", "|w·x_0 + b| / ‖w‖"],
          explanation: "点到超平面距离等于函数值绝对值除以法向量的 $L_2$ 范数 $\\|w\\|$。"
        },
        {
          stem: "感知机最终采用的损失函数（设 $M$ 为所有误分类点的集合）是 $L(w, b) =$ ______。",
          displayAnswer: "$-\\sum_{x_i \\in M} y_i(w \\cdot x_i + b)$",
          accepted: ["-∑y_i(w·x_i+b)", "-sum y_i(w·x_i+b)", "-∑_{x_i∈M} y_i(w·x_i+b)"],
          explanation: "误分类点满足 $y_i(w \\cdot x_i + b) \\le 0$，前面加负号使损失恒非负，全分对时损失为 $0$。"
        },
        {
          stem: "在感知机对偶形式中，若第 $i$ 个样本点累计用于更新了 $n_i$ 次，令 $\\alpha_i = n_i \\eta$，则原始权重 $w$ 可写为 $w =$ ______，偏置 $b =$ ______。",
          displayAnswer: "$\\sum_{i=1}^{N} \\alpha_i y_i x_i$；$\\sum_{i=1}^{N} \\alpha_i y_i$",
          accepted: ["∑α_iy_ix_i ∑α_iy_i", "∑α_i y_i x_i;∑α_i y_i", "∑α_i y_i x_i；∑α_i y_i"],
          explanation: "从 $(0, 0)$ 出发每次更新加上 $\\eta y_i x_i$ 与 $\\eta y_i$，累加 $n_i$ 次自然得到样本的线性组合表示。"
        },
        {
          stem: "对偶形式中由所有训练样本两两内积构成的 $N \\times N$ 对称矩阵 $G = [x_i \\cdot x_j]$ 被称为 ______ 矩阵。",
          displayAnswer: "Gram（格拉姆）",
          accepted: ["Gram", "gram", "格拉姆", "Gram矩阵"],
          explanation: "Gram 矩阵预先存储了所有样本间的内积，避免在迭代中重复计算向量点积。"
        },
        {
          stem: "在感知机对偶形式中，一旦发现样本 $(x_i, y_i)$ 被误分类，对应的参数更新规则为 $\\alpha_i \\leftarrow$ ______，$b \\leftarrow$ ______。",
          displayAnswer: "$\\alpha_i + \\eta$；$b + \\eta y_i$",
          accepted: ["α_i+η b+ηy_i", "α_i+η;b+ηy_i", "α_i + η；b + η y_i"],
          explanation: "对偶形式只更新被误分样本对应的乘子 $\\alpha_i$ 和标量 $b$。"
        },
        {
          stem: "Novikoff 收敛性定理的前提条件是训练数据集必须 ______；若不满足该前提，标准感知机迭代将永远振荡不会停止。",
          displayAnswer: "线性可分",
          accepted: ["线性可分", "严格线性可分"],
          explanation: "线性可分是感知机有限步收敛的充要保证。"
        },
        {
          stem: "为了解决单层感知机无法处理异或（XOR）等非线性问题的局限，在神经网络方向上引入隐藏层与非线性激活函数发展出了 ______（简称 MLP）。",
          displayAnswer: "多层感知机",
          accepted: ["多层感知机", "MLP", "前馈神经网络"],
          explanation: "MLP 通过隐藏层的非线性变换将线性不可分数据映射到线性可分空间。"
        },
        {
          stem: "在 sklearn 中，感知机分类模型位于 sklearn.linear_model 模块，其类名为 ______。",
          displayAnswer: "Perceptron",
          accepted: ["Perceptron", "sklearn.linear_model.Perceptron"],
          explanation: "sklearn.linear_model.Perceptron 实现了感知机线性分类器，可通过 eta0 设置学习率、max_iter 设最大轮数。"
        }
      ],
      codeQuestion: {
        score: 10,
        title: "手写 NumPy 感知机原始形式训练函数",
        prompt:
          "请补全下方纯 NumPy 实现的感知机原始形式（含误分类判定、SGD 更新与提前收敛判断）中的 5 处空白 `___(1)___` ~ `___(5)___`（假设标签 $y$ 取值严格为 $+1$ 或 $-1$）。",
        starterCode:
          "import numpy as np\n\n" +
          "def fit_perceptron(X, y, eta=1.0, max_iter=100):\n" +
          "    n_samples, n_features = X.shape\n" +
          "    w = np.zeros(___(1)___)\n" +
          "    b = 0.0\n" +
          "    for _ in range(max_iter):\n" +
          "        errors = 0\n" +
          "        for i in range(n_samples):\n" +
          "            # 判断第 i 个样本是否被误分类\n" +
          "            if ___(2)___ <= 0:\n" +
          "                w = ___(3)___\n" +
          "                b = ___(4)___\n" +
          "                errors += 1\n" +
          "        # 若整轮遍历无任何误分类点，立即收敛退出\n" +
          "        if ___(5)___:\n" +
          "            break\n" +
          "    return w, b",
        referenceCode:
          "import numpy as np\n\n" +
          "def fit_perceptron(X, y, eta=1.0, max_iter=100):\n" +
          "    n_samples, n_features = X.shape\n" +
          "    w = np.zeros(n_features)\n" +
          "    b = 0.0\n" +
          "    for _ in range(max_iter):\n" +
          "        errors = 0\n" +
          "        for i in range(n_samples):\n" +
          "            # 判断第 i 个样本是否被误分类\n" +
          "            if y[i] * (np.dot(w, X[i]) + b) <= 0:\n" +
          "                w = w + eta * y[i] * X[i]\n" +
          "                b = b + eta * y[i]\n" +
          "                errors += 1\n" +
          "        # 若整轮遍历无任何误分类点，立即收敛退出\n" +
          "        if errors == 0:\n" +
          "            break\n" +
          "    return w, b",
        explanation:
          "这段代码是感知机原始算法最核心的骨架：向量维度对齐 n_features、误分类条件 $y_i(w \\cdot x_i + b) \\le 0$、正号随机梯度更新以及 errors==0 收敛早停。",
        rubric: [
          { label: "(1) $w$ 正确初始化为长度 n_features 的零向量", score: 2 },
          { label: "(2) 正确写出误分类条件 y[i] * (np.dot(w, X[i]) + b)（或 w @ X[i] + b）", score: 2 },
          { label: "(3) 正确更新 w = w + eta * y[i] * X[i]", score: 2 },
          { label: "(4) 正确更新 b = b + eta * y[i]", score: 2 },
          { label: "(5) 正确写出收敛停止条件 errors == 0", score: 2 }
        ]
      },
      calcQuestions: [
        {
          score: 15,
          title: "感知机原始形式完整迭代求解（验证收敛与超平面）",
          prompt:
            "已知二维训练数据集：\n" +
            "  • 正样本：$x_1 = (2, 3)^{\\mathrm{T}}$（$y_1 = +1$），$x_2 = (3, 2)^{\\mathrm{T}}$（$y_2 = +1$）\n" +
            "  • 负样本：$x_3 = (1, 0)^{\\mathrm{T}}$（$y_3 = -1$）\n" +
            "取初值 $w_0 = (0, 0)^{\\mathrm{T}}$，$b_0 = 0$，学习率 $\\eta = 1$，每轮按 $x_1 \\to x_2 \\to x_3$ 的顺序检查误分类点。\n\n" +
            "请完成：\n" +
            "(1)（10分）写出每一步遇到误分类点时的判断过程及更新后的 $(w, b)$，直到全部样本正确分类；\n" +
            "(2)（5分）写出最终分离超平面方程，并对 $x_1, x_2, x_3$ 逐一代入验证分类正确，同时判断新测试点 $x_{\\mathrm{new}} = (1, 1)^{\\mathrm{T}}$ 的预测类别。",
          fullSolution:
            "(1) 原始形式迭代过程（遇到 $y_i(w \\cdot x_i + b) \\le 0$ 则更新 $w \\leftarrow w + y_i x_i$，$b \\leftarrow b + y_i$）：\n" +
            "  • 初始：$w = (0, 0)$，$b = 0$\n" +
            "  • 第 1 次更新（检查 $x_1 = (2, 3),\\, y_1 = +1$）：\n" +
            "    $+1 \\cdot (0 + 0) = 0 \\le 0$（误分）$\\implies w = (0, 0) + (2, 3) = (2, 3)$，$b = 0 + 1 = 1$\n" +
            "  • 检查 $x_2 = (3, 2),\\, y_2 = +1$：$+1 \\cdot (6 + 6 + 1) = 13 > 0$（正确）\n" +
            "  • 第 2 次更新（检查 $x_3 = (1, 0),\\, y_3 = -1$）：\n" +
            "    $-1 \\cdot (2 \\times 1 + 3 \\times 0 + 1) = -3 \\le 0$（误分）$\\implies w = (2, 3) - (1, 0) = (1, 3)$，$b = 1 - 1 = 0$\n" +
            "  • 下一轮依次检查：\n" +
            "    - $x_1 = (2, 3),\\, y_1 = +1$：$+1 \\cdot (1 \\times 2 + 3 \\times 3 + 0) = +11 > 0$（正确）\n" +
            "    - $x_2 = (3, 2),\\, y_2 = +1$：$+1 \\cdot (1 \\times 3 + 3 \\times 2 + 0) = +9 > 0$（正确）\n" +
            "    - $x_3 = (1, 0),\\, y_3 = -1$：$-1 \\cdot (1 \\times 1 + 3 \\times 0 + 0) = -1 \\le 0$（误分！）\n" +
            "  • 第 3 次更新（$x_3$ 误分）：\n" +
            "    $w = (1, 3) - (1, 0) = (0, 3)$，$b = 0 - 1 = -1$\n" +
            "  • 再检查全部样本：\n" +
            "    - $x_1 = (2, 3),\\, y_1 = +1$：$+1 \\cdot (0 \\times 2 + 3 \\times 3 - 1) = +8 > 0\\;\\checkmark$\n" +
            "    - $x_2 = (3, 2),\\, y_2 = +1$：$+1 \\cdot (0 \\times 3 + 3 \\times 2 - 1) = +5 > 0\\;\\checkmark$\n" +
            "    - $x_3 = (1, 0),\\, y_3 = -1$：$-1 \\cdot (0 \\times 1 + 3 \\times 0 - 1) = +1 > 0\\;\\checkmark$\n" +
            "  共迭代更新 3 次即完全收敛！\n\n" +
            "(2) 最终超平面与测试验证：\n" +
            "  • 分离超平面方程：$3x^{(2)} - 1 = 0$（即 $w = (0, 3)^{\\mathrm{T}},\\, b = -1$）\n" +
            "  • 预测模型：$f(x) = \\operatorname{sign}(3x^{(2)} - 1)$\n" +
            "  • 代入新点 $x_{\\mathrm{new}} = (1, 1)^{\\mathrm{T}}$：$3 \\times 1 - 1 = +2 > 0 \\implies$ 预测类别为 $+1$。",
          rubric: [
            { label: "正确完成第 1 次更新（$x_1$ 误分 $\\to w = (2, 3),\\, b = 1$）", score: 3 },
            { label: "正确完成第 2 次更新（$x_3$ 误分 $\\to w = (1, 3),\\, b = 0$）", score: 3 },
            { label: "正确完成第 3 次更新（$x_3$ 误分 $\\to w = (0, 3),\\, b = -1$）并验证全部正确", score: 4 },
            { label: "正确写出超平面 $3x^{(2)} - 1 = 0$ 与全部三点检验值（$+8,\\, +5,\\, +1$）", score: 3 },
            { label: "正确预测 $x_{\\mathrm{new}} = (1, 1)$ 的类别为 $+1$", score: 2 }
          ]
        },
        {
          score: 15,
          title: "感知机对偶形式（Gram 矩阵构造与参数还原）",
          prompt:
            "沿用上一题的数据集：$x_1 = (2, 3)^{\\mathrm{T}}$（$y_1 = +1$），$x_2 = (3, 2)^{\\mathrm{T}}$（$y_2 = +1$），$x_3 = (1, 0)^{\\mathrm{T}}$（$y_3 = -1$），取初值 $\\alpha = (0, 0, 0)^{\\mathrm{T}}$，$b = 0$，学习率 $\\eta = 1$。\n\n" +
            "请使用「感知机对偶形式」完成：\n" +
            "(1)（5分）计算并写出 $3 \\times 3$ 的 Gram 矩阵 $G = [x_i \\cdot x_j]$；\n" +
            "(2)（6分）仅通过查 Gram 矩阵表执行对偶迭代（判别式 $y_i\\left(\\sum_j \\alpha_j y_j G_{ji} + b\\right) \\le 0$），写出每次更新后的 $\\alpha$ 与 $b$ 直至收敛；\n" +
            "(3)（4分）利用最终的 $\\alpha$ 还原原始参数 $w = \\sum_i \\alpha_i y_i x_i$ 与 $b = \\sum_i \\alpha_i y_i$，并验证与原始形式结果一致。",
          fullSolution:
            "(1) 计算 Gram 矩阵 $G = [x_i \\cdot x_j]$：\n" +
            "  • $x_1 \\cdot x_1 = 4 + 9 = 13$，$x_1 \\cdot x_2 = 6 + 6 = 12$，$x_1 \\cdot x_3 = 2 + 0 = 2$\n" +
            "  • $x_2 \\cdot x_2 = 9 + 4 = 13$，$x_2 \\cdot x_3 = 3 + 0 = 3$，$x_3 \\cdot x_3 = 1 + 0 = 1$\n" +
            "$$G = \\begin{bmatrix} 13 & 12 & 2 \\\\ 12 & 13 & 3 \\\\ 2 & 3 & 1 \\end{bmatrix}$$\n\n" +
            "(2) 对偶迭代（按 $x_1 \\to x_2 \\to x_3$ 顺序查表）：\n" +
            "  • 初始：$\\alpha = (0, 0, 0),\\, b = 0$\n" +
            "  • 第 1 次（$x_1$）：$+1 \\cdot (0 + 0) = 0 \\le 0$（误分）$\\to \\alpha = (1, 0, 0),\\, b = 1$\n" +
            "  • 检查 $x_2$：$+1 \\cdot (1 \\times (+1) \\times G_{12} + 1) = 12 + 1 = 13 > 0$（正确）\n" +
            "  • 第 2 次（$x_3$）：$-1 \\cdot (1 \\times (+1) \\times G_{13} + 1) = -(2 + 1) = -3 \\le 0$（误分）$\\to \\alpha = (1, 0, 1),\\, b = 0$\n" +
            "  • 新一轮检查：\n" +
            "    - $x_1$：$+1 \\cdot (1 \\times 13 - 1 \\times 2 + 0) = +11 > 0$（正确）\n" +
            "    - $x_2$：$+1 \\cdot (1 \\times 12 - 1 \\times 3 + 0) = +9 > 0$（正确）\n" +
            "    - $x_3$：$-1 \\cdot (1 \\times 2 - 1 \\times 1 + 0) = -1 \\le 0$（误分！）\n" +
            "  • 第 3 次（$x_3$）：$\\alpha = (1, 0, 2),\\, b = -1$\n" +
            "  • 最终全检：\n" +
            "    - $x_1$：$+(1 \\times 13 - 2 \\times 2 - 1) = +8 > 0\\;\\checkmark$\n" +
            "    - $x_2$：$+(1 \\times 12 - 2 \\times 3 - 1) = +5 > 0\\;\\checkmark$\n" +
            "    - $x_3$：$-(1 \\times 2 - 2 \\times 1 - 1) = +1 > 0\\;\\checkmark$\n" +
            "  收敛得 $\\alpha = (1, 0, 2)^{\\mathrm{T}}$，$b = -1$。\n\n" +
            "(3) 还原原始参数：\n" +
            "  • $w = 1 \\times (+1) \\times (2, 3) + 0 + 2 \\times (-1) \\times (1, 0) = (2, 3) - (2, 0) = (0, 3)^{\\mathrm{T}}$\n" +
            "  • $b = 1 \\times (+1) + 0 + 2 \\times (-1) = -1$\n" +
            "与原始形式结果 $w = (0, 3)^{\\mathrm{T}},\\, b = -1$ 完全一致！",
          rubric: [
            { label: "(1) 正确算出对称 Gram 矩阵 $\\begin{bmatrix} 13 & 12 & 2 \\\\ 12 & 13 & 3 \\\\ 2 & 3 & 1 \\end{bmatrix}$", score: 5 },
            { label: "(2) 正确通过查表完成 3 次更新得到 $\\alpha = (1, 0, 2),\\, b = -1$", score: 6 },
            { label: "(3) 正确代回还原 $w = (0, 3)^{\\mathrm{T}},\\, b = -1$ 并验算一致", score: 4 }
          ]
        }
      ]
    },

    /* ==================== 第 6 讲 模拟卷 ==================== */
    {
      id: "ml-exam-ch6",
      chapterNum: 6,
      shortTitle: "第6讲 逻辑回归",
      title: "第6讲 · 逻辑回归 期末模拟卷",
      choices: [
        {
          stem: "尽管名称中含有「回归」二字，逻辑回归（Logistic Regression）在机器学习中本质上是一种（  ）。",
          options: {
            A: "用于预测连续房价的非线性回归模型",
            B: "基于概率输出的线性分类（判别）模型",
            C: "基于密度的无监督聚类模型",
            D: "必须依赖决策树叶节点的集成模型"
          },
          answer: "B",
          explanation: "逻辑回归用线性模型拟合对数几率，经 Sigmoid 映射输出正类概率，默认决策边界为线性超平面 $w^{\\mathrm{T}}x + b = 0$，是经典分类算法。"
        },
        {
          stem: "对于 Sigmoid 激活函数 $\\sigma(z) = \\frac{1}{1 + e^{-z}}$，下列数学性质错误的是（  ）。",
          options: {
            A: "值域严格落在 $(0, 1)$ 区间内，天然适合解释为概率",
            B: "当 $z = 0$ 时，$\\sigma(0) = 0.5$",
            C: "其导数可以简洁表示为 $\\sigma'(z) = \\sigma(z)(1 - \\sigma(z))$",
            D: "当 $z \\to -\\infty$ 时，$\\sigma(z) \\to -1$"
          },
          answer: "D",
          explanation: "$z \\to -\\infty$ 时 $e^{-z} \\to +\\infty$，故 $\\sigma(z) \\to 0$（而不是 $-1$；趋向 $-1$ 的是 $\\tanh$ 函数）。"
        },
        {
          stem: "若某样本被逻辑回归预测为正类的概率为 $p$，则其「对数几率（Log-odds / Logit）」满足（  ）。",
          options: {
            A: "$\\ln\\frac{p}{1 - p} = w^{\\mathrm{T}}x + b$",
            B: "$\\frac{p}{1 - p} = w^{\\mathrm{T}}x + b$",
            C: "$\\ln p = w^{\\mathrm{T}}x + b$",
            D: "$p(1 - p) = w^{\\mathrm{T}}x + b$"
          },
          answer: "A",
          explanation: "由 $p = \\frac{1}{1 + e^{-z}}$ 反解得 $e^z = \\frac{p}{1 - p}$，两边取自然对数即 $\\ln\\frac{p}{1 - p} = z = w^{\\mathrm{T}}x + b$。"
        },
        {
          stem: "逻辑回归不采用均方误差（MSE）作为代价函数，而采用二元交叉熵（负对数似然），最根本的优化原因是（  ）。",
          options: {
            A: "交叉熵可以直接用正规方程一步求闭式解",
            B: "将 Sigmoid 代入 MSE 会变成非凸函数存在大量局部极小值，而二元交叉熵是严格凸函数能保证求得全局最优解",
            C: "交叉熵不需要计算任何指数运算",
            D: "MSE 只能计算整数标签"
          },
          answer: "B",
          explanation: "MSE + Sigmoid 是非凸函数且在预测极错时梯度趋近 $0$（梯度消失）；二元交叉熵严格凸且预测越错惩罚越大。"
        },
        {
          stem: "在二元交叉熵损失 $L = -\\left[y\\ln p + (1 - y)\\ln(1 - p)\\right]$ 中，若某样本真实标签 $y = 1$ 而模型预测概率 $p \\to 0$，则该样本的损失值趋近于（  ）。",
          options: {
            A: "$0$",
            B: "$0.5$",
            C: "$1$",
            D: "$+\\infty$"
          },
          answer: "D",
          explanation: "当 $y = 1$ 时 $L = -\\ln p$，$p \\to 0^+$ 时 $\\ln p \\to -\\infty$，故 $L \\to +\\infty$，对极端错误施加严厉惩罚。"
        },
        {
          stem: "利用标准二分类器处理 $K = 6$ 个类别的多分类问题时，采用 OvR（一对其余）和 OvO（一对一）策略分别需要训练多少个二分类器？（  ）",
          options: {
            A: "6 个、12 个",
            B: "6 个、15 个",
            C: "5 个、15 个",
            D: "15 个、6 个"
          },
          answer: "B",
          explanation: "OvR 需要 $K = 6$ 个分类器；OvO 两两配对需要 $\\frac{K(K - 1)}{2} = \\frac{6 \\times 5}{2} = 15$ 个分类器。"
        },
        {
          stem: "关于「单标签多分类」与「多标签分类（Multi-label）」的区别，正确的是（  ）。",
          options: {
            A: "单标签分类只能有 2 个候选类别",
            B: "单标签分类中每个样本仅属于唯一一个类别（互斥）；多标签分类中一个样本可同时拥有 0 个、1 个或多个标签",
            C: "多标签分类必须使用 Softmax 让所有标签概率和为 $1$",
            D: "两者完全相同，只是称呼不同"
          },
          answer: "B",
          explanation: "如给电影同时打「动作」「科幻」标签属于多标签分类，各类别互不排斥，不能用 Softmax 强制概率和为 $1$。"
        },
        {
          stem: "关于 Softmax 回归（多项逻辑回归）与二分类逻辑回归的关系，说法正确的是（  ）。",
          options: {
            A: "Softmax 回归只能用于无监督聚类",
            B: "Softmax 回归是逻辑回归在多分类上的自然推广，当类别数 $K = 2$ 时数学上完全等价于逻辑回归",
            C: "Softmax 输出的各个类别概率之和可以大于 $1$",
            D: "Softmax 回归不能使用交叉熵损失函数"
          },
          answer: "B",
          explanation: "Softmax 满足 $\\sum_k P(y = k \\mid x) = 1$，当 $K = 2$ 时通过上下同除 $\\exp(w_1^{\\mathrm{T}}x)$ 可化简为标准 Sigmoid 逻辑回归。"
        },
        {
          stem: "在 sklearn.linear_model.LogisticRegression 中，控制正则化强度的核心参数是 $C$（默认 1.0）。关于 $C$ 的作用，正确的是（  ）。",
          options: {
            A: "$C$ 越大，正则化惩罚越强，模型越简单",
            B: "$C$ 是正则化系数 $\\lambda$ 的倒数（$C = \\frac{1}{\\lambda}$），因此 $C$ 越小正则化越强、越能防止过拟合",
            C: "$C$ 表示多分类的类别总数",
            D: "$C$ 只能取 $0$ 或 $1$"
          },
          answer: "B",
          explanation: "与 SVM 一致，LogisticRegression 中 $C$ 越小惩罚越重（倾向欠拟合/防过拟合），$C$ 越大越接近无正则化。"
        },
        {
          stem: "在 sklearn.linear_model.LogisticRegression 的优化求解器 solver 参数中，适合大规模数据集且同时支持 $L_1$、$L_2$ 与 ElasticNet 正则化的是（  ）。",
          options: {
            A: "liblinear",
            B: "lbfgs",
            C: "saga",
            D: "newton-cg"
          },
          answer: "C",
          explanation: "第 6 讲 PPT 总结：liblinear 适合小数据（支持 $L_1$/$L_2$）；lbfgs/newton-cg 仅支持 $L_2$；saga 适合大数据且全支持 $L_1$/$L_2$/ElasticNet。"
        }
      ],
      fillIns: [
        {
          stem: "逻辑回归使用的核心非线性压缩函数是 Sigmoid 函数，其表达式为 $\\sigma(z) =$ ______。",
          displayAnswer: "$\\frac{1}{1 + e^{-z}}$",
          accepted: ["1/(1+e^(-z))", "1 / (1 + e^(-z))", "1/(1+exp(-z))"],
          explanation: "Sigmoid 将任意实数映射到 $(0, 1)$，平滑单调递增。"
        },
        {
          stem: "若事件发生的概率为 $p$，则该事件发生与不发生概率的比值 $\\frac{p}{1 - p}$ 称为 ______（英文 odds）。",
          displayAnswer: "几率",
          accepted: ["几率", "发生比", "odds"],
          explanation: "几率 $\\mathrm{odds} = \\frac{p}{1 - p}$，取自然对数即对数几率 logit。"
        },
        {
          stem: "逻辑回归估计模型参数 $(w, b)$ 所依据的核心统计学方法是 ______ 估计。",
          displayAnswer: "极大似然（最大似然 / MLE）",
          accepted: ["极大似然", "最大似然", "MLE", "极大似然估计", "最大似然估计"],
          explanation: "最大化样本联合似然函数，等价于最小化负对数似然（二元交叉熵）。"
        },
        {
          stem: "二分类逻辑回归的负对数似然损失函数在信息论中也被称为 ______ 损失。",
          displayAnswer: "二元交叉熵（交叉熵 / 对数损失）",
          accepted: ["二元交叉熵", "交叉熵", "对数损失", "log loss"],
          explanation: "$L = -\\sum\\left[y_i\\log p_i + (1 - y_i)\\log(1 - p_i)\\right]$ 即二元交叉熵损失。"
        },
        {
          stem: "二元交叉熵代价函数 $J(w) = -\\frac{1}{m}\\sum_{i=1}^{m}\\left[y_i\\ln p_i + (1 - y_i)\\ln(1 - p_i)\\right]$ 对第 $j$ 个权重 $w_j$ 的偏导数极其简洁，等于 ______。",
          displayAnswer: "$\\frac{1}{m}\\sum_{i=1}^{m}(p_i - y_i)x_i^{(j)}$",
          accepted: ["(1/m)∑(p_i-y_i)x_i^(j)", "1/m∑(p_i-y_i)x_i^(j)", "(1/m)∑(h(x_i)-y_i)x_i^(j)"],
          explanation: "利用 $\\sigma'(z) = \\sigma(z)(1 - \\sigma(z))$ 恰好与对数导数分母消去，得到与线性回归形式一致的梯度。"
        },
        {
          stem: "逻辑回归的代价函数没有类似正规方程的 ______，必须依靠梯度下降、牛顿法或拟牛顿法（L-BFGS）等迭代数值优化方法求解。",
          displayAnswer: "闭式解（解析解）",
          accepted: ["闭式解", "解析解", "显式解"],
          explanation: "由于梯度方程中包含非线性 Sigmoid 项，无法代数直接反解出 $w$。"
        },
        {
          stem: "在二分类逻辑回归中，虽然默认判定正类的概率阈值是 $0.5$，但在医疗筛查等极度重视高召回率的场景中，往往可以适当 ______ 判定阈值（填「调低」或「调高」）。",
          displayAnswer: "调低",
          accepted: ["调低", "降低", "减小"],
          explanation: "调低阈值（如从 $0.5$ 降到 $0.3$）会让更多疑似样本被判为正类，减少漏诊（提高召回率）。"
        },
        {
          stem: "在 sklearn 中，虽然多数分类器默认偏向 OvR / 多项损失处理多分类，但支持向量机（SVC）由于训练复杂度对样本量敏感，默认采用的多分类拆分策略是 ______。",
          displayAnswer: "OvO（一对一）",
          accepted: ["OvO", "ovo", "一对一", "One-vs-One"],
          explanation: "第 6 讲 PPT 明确指出：SVM 在大数据集上扩展性差，用 OvO 使每个子分类器只面对 2 个类别的小子集更高效。"
        },
        {
          stem: "Softmax 回归对第 $k$ 类的预测概率公式为 $P(y = k \\mid x) =$ ______。",
          displayAnswer: "$\\frac{\\exp(z_k)}{\\sum_{j=1}^{K} \\exp(z_j)}$",
          accepted: ["exp(z_k)/∑exp(z_j)", "e^(z_k)/∑e^(z_j)", "e^(w_k^Tx)/∑e^(w_j^Tx)"],
          explanation: "先取指数保证非负，再除以全体类别指数和进行归一化，输出合法的概率分布。"
        },
        {
          stem: "逻辑回归在面对非线性可分数据（如环形分布）时，可以通过在模型前加入 ______ 特征扩展（如 $x_1^2,\\, x_1 x_2,\\, x_2^2$）来构造非线性决策边界。",
          displayAnswer: "多项式",
          accepted: ["多项式", "多项式特征", "PolynomialFeatures", "高阶"],
          explanation: "引入多项式特征后，在扩展后的高维特征空间仍做线性划分，投影回原空间即为非线性曲线边界。"
        }
      ],
      codeQuestion: {
        score: 10,
        title: "带标准化与 L2 正则的逻辑回归多分类及 OvO 封装",
        prompt:
          "补全下方代码中的 5 处空白：对鸢尾花 3 分类数据完成标准化后，使用 L-BFGS 求解器与 C=0.5 训练逻辑回归模型并输出预测概率；同时使用 sklearn.multiclass 中的封装类显式演示基于逻辑回归的「一对一（OvO）」多分类器。",
        starterCode:
          "from sklearn.datasets import load_iris\n" +
          "from sklearn.model_selection import train_test_split\n" +
          "from sklearn.preprocessing import StandardScaler\n" +
          "from sklearn.linear_model import ___(1)___\n" +
          "from sklearn.multiclass import ___(2)___\n\n" +
          "X, y = load_iris(return_X_y=True)\n" +
          "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)\n" +
          "scaler = StandardScaler()\n" +
          "X_train_s = scaler.fit_transform(X_train)\n" +
          "X_test_s  = scaler.transform(X_test)\n\n" +
          "lr = LogisticRegression(C=0.5, solver=___(3)___, max_iter=500)\n" +
          "lr.fit(X_train_s, y_train)\n" +
          "probs = lr.___(4)___(X_test_s)\n" +
          "print('前2条样本各类概率:\\n', probs[:2])\n\n" +
          "ovo_clf = OneVsOneClassifier(LogisticRegression(max_iter=500))\n" +
          "ovo_clf.fit(X_train_s, y_train)\n" +
          "print('OvO 内部二分类器数量:', len(ovo_clf.___(5)___))",
        referenceCode:
          "from sklearn.datasets import load_iris\n" +
          "from sklearn.model_selection import train_test_split\n" +
          "from sklearn.preprocessing import StandardScaler\n" +
          "from sklearn.linear_model import LogisticRegression\n" +
          "from sklearn.multiclass import OneVsOneClassifier\n\n" +
          "X, y = load_iris(return_X_y=True)\n" +
          "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)\n" +
          "scaler = StandardScaler()\n" +
          "X_train_s = scaler.fit_transform(X_train)\n" +
          "X_test_s  = scaler.transform(X_test)\n\n" +
          "lr = LogisticRegression(C=0.5, solver='lbfgs', max_iter=500)\n" +
          "lr.fit(X_train_s, y_train)\n" +
          "probs = lr.predict_proba(X_test_s)\n" +
          "print('前2条样本各类概率:\\n', probs[:2])\n\n" +
          "ovo_clf = OneVsOneClassifier(LogisticRegression(max_iter=500))\n" +
          "ovo_clf.fit(X_train_s, y_train)\n" +
          "print('OvO 内部二分类器数量:', len(ovo_clf.estimators_))",
        explanation:
          "考查 LogisticRegression 常用求解器 'lbfgs'、概率预测方法 predict_proba 以及第 6 讲 PPT 重点展示的 OneVsOneClassifier 封装及 estimators_ 属性（3 分类生成 3 个子分类器）。",
        rubric: [
          { label: "(1) 正确导入 LogisticRegression", score: 2 },
          { label: "(2) 正确导入 OneVsOneClassifier", score: 2 },
          { label: "(3) 正确填入 solver='lbfgs'", score: 2 },
          { label: "(4) 正确调用 predict_proba 输出概率", score: 2 },
          { label: "(5) 正确访问属性 estimators_（查看内部子分类器列表）", score: 2 }
        ]
      },
      calcQuestions: [
        {
          score: 15,
          title: "二分类逻辑回归的交叉熵损失与梯度下降更新",
          prompt:
            "已知二分类逻辑回归模型当前参数 $w = (0, 0)^{\\mathrm{T}}$，$b = 0$，给定 2 个训练样本：\n" +
            "  • 样本 1：$x_1 = (2, 0)^{\\mathrm{T}}$，$y_1 = 1$\n" +
            "  • 样本 2：$x_2 = (0, 2)^{\\mathrm{T}}$，$y_2 = 0$\n" +
            "代价函数取平均二元交叉熵：\n" +
            "$$J(w, b) = -\\frac{1}{m}\\sum_{i=1}^{m}\\left[y_i\\ln p_i + (1 - y_i)\\ln(1 - p_i)\\right]$$\n" +
            "（已知 $\\ln 2 \\approx 0.693$，$e^{-1} \\approx 0.368$）。\n\n" +
            "请计算：\n" +
            "(1)（5分）在初始参数 $w = (0, 0)^{\\mathrm{T}},\\, b = 0$ 下，计算两样本的预测概率 $p_1, p_2$ 及初始代价函数值 $J(w, b)$；\n" +
            "(2)（6分）计算梯度 $\\frac{\\partial J}{\\partial w_1},\\, \\frac{\\partial J}{\\partial w_2},\\, \\frac{\\partial J}{\\partial b}$，并以学习率 $\\alpha = 2.0$ 执行一步梯度下降，求新的参数 $w_{\\mathrm{new}},\\, b_{\\mathrm{new}}$；\n" +
            "(3)（4分）用更新后的参数重新预测样本 1 的正类概率 $p_{1,\\mathrm{new}}$，验证预测是否朝正确方向改善。",
          fullSolution:
            "(1) 初始预测与代价函数：\n" +
            "  • $w = (0, 0),\\, b = 0 \\implies z_1 = 0,\\, z_2 = 0 \\implies p_1 = \\sigma(0) = 0.5$，$p_2 = \\sigma(0) = 0.5$\n" +
            "  • 样本 1 损失：$-\\ln(0.5) = \\ln 2 \\approx 0.693$\n" +
            "  • 样本 2 损失：$-\\ln(1 - 0.5) = \\ln 2 \\approx 0.693$\n" +
            "  • 平均代价 $J = \\frac{0.693 + 0.693}{2} = \\ln 2 \\approx 0.693$。\n\n" +
            "(2) 梯度计算（公式 $\\frac{\\partial J}{\\partial w} = \\frac{1}{m}\\sum(p_i - y_i)x_i$，$\\frac{\\partial J}{\\partial b} = \\frac{1}{m}\\sum(p_i - y_i)$）：\n" +
            "  • 残差：$p_1 - y_1 = 0.5 - 1 = -0.5$；$p_2 - y_2 = 0.5 - 0 = +0.5$\n" +
            "  • $\\frac{\\partial J}{\\partial w_1} = \\frac{1}{2}\\left[(-0.5) \\times 2 + (+0.5) \\times 0\\right] = -0.5$\n" +
            "  • $\\frac{\\partial J}{\\partial w_2} = \\frac{1}{2}\\left[(-0.5) \\times 0 + (+0.5) \\times 2\\right] = +0.5$\n" +
            "  • $\\frac{\\partial J}{\\partial b} = \\frac{1}{2}\\left[(-0.5) + (+0.5)\\right] = 0$\n" +
            "  • 同步更新（$\\alpha = 2.0$）：\n" +
            "    - $w_{1,\\mathrm{new}} = 0 - 2.0 \\times (-0.5) = +1.0$\n" +
            "    - $w_{2,\\mathrm{new}} = 0 - 2.0 \\times (+0.5) = -1.0$\n" +
            "    - $b_{\\mathrm{new}} = 0 - 2.0 \\times 0 = 0.0$\n" +
            "  即 $w_{\\mathrm{new}} = (1, -1)^{\\mathrm{T}},\\, b_{\\mathrm{new}} = 0$。\n\n" +
            "(3) 更新后验证样本 1：\n" +
            "  • $z_{1,\\mathrm{new}} = 1 \\times 2 + (-1) \\times 0 + 0 = 2$\n" +
            "  • $p_{1,\\mathrm{new}} = \\sigma(2) = \\frac{1}{1 + e^{-2}} = \\frac{1}{1 + 0.368^2} \\approx \\frac{1}{1.135} \\approx 0.881$\n" +
            "  预测概率从 $0.500$ 大幅提升至 $0.881$，明显向真实标签 $y_1 = 1$ 收敛！",
          rubric: [
            { label: "(1) 正确算出 $p_1 = p_2 = 0.5$ 及初始代价 $J = \\ln 2 \\approx 0.693$", score: 5 },
            { label: "(2) 正确算出 $\\frac{\\partial J}{\\partial w_1} = -0.5$，$\\frac{\\partial J}{\\partial w_2} = +0.5$，$\\frac{\\partial J}{\\partial b} = 0$", score: 4 },
            { label: "(2) 正确更新得出 $w_{\\mathrm{new}} = (1, -1)^{\\mathrm{T}}$，$b_{\\mathrm{new}} = 0$", score: 2 },
            { label: "(3) 正确算出 $z_{1,\\mathrm{new}} = 2$ 及 $p_{1,\\mathrm{new}} \\approx 0.881$ 并说明改善方向", score: 4 }
          ]
        },
        {
          score: 15,
          title: "对数几率反解与 3 分类 Softmax 概率与交叉熵计算",
          prompt:
            "(1)（6分）某二分类逻辑回归学得模型为 $\\ln\\frac{p}{1 - p} = 2x_1 - x_2 - 1$。若某样本经模型预测为正类的概率恰好为 $p = 0.8$（已知 $\\ln 4 \\approx 1.386$），求该样本对应的线性得分 $z$ 及其几率 $\\mathrm{odds}$；若另一样本特征为 $(1, 1)$，判断其预测类别。\n" +
            "(2)（9分）某 3 分类 Softmax 回归对输入样本 $x$ 计算出 3 个类别的原始得分 $z = [0, 1, 1]$（已知 $e^0 = 1$，$e^1 \\approx 2.718$，$\\ln(0.422) \\approx -0.863$）。求该样本属于 3 个类别的预测概率；若其真实标签为第 2 类（索引从 1 计），计算多元交叉熵损失；并说明若把 $z$ 全部同时加上常数 $10$ 变成 $[10, 11, 11]$，预测概率是否会变化（给出推导）。",
          fullSolution:
            "(1) 对数几率与判定：\n" +
            "  • 当 $p = 0.8$ 时，几率 $\\mathrm{odds} = \\frac{p}{1 - p} = \\frac{0.8}{0.2} = 4$\n" +
            "  • 线性得分 $z = \\ln(\\mathrm{odds}) = \\ln 4 \\approx 1.386$\n" +
            "  • 样本 $(1, 1)$：$z = 2 \\times 1 - 1 - 1 = 0 \\implies p = \\sigma(0) = 0.5$（恰好位于决策边界上，按常规 $\\ge 0.5$ 判为正类）。\n\n" +
            "(2) Softmax 计算与平移不变性：\n" +
            "  • 分母 $Z = e^0 + e^1 + e^1 = 1 + 2.718 + 2.718 = 6.436$\n" +
            "  • $P(y = 1 \\mid x) = \\frac{1.000}{6.436} \\approx 0.155$\n" +
            "  • $P(y = 2 \\mid x) = \\frac{2.718}{6.436} \\approx 0.422$\n" +
            "  • $P(y = 3 \\mid x) = \\frac{2.718}{6.436} \\approx 0.422$（总和 $\\approx 1.000$）\n" +
            "  • 多元交叉熵损失（真实为第 2 类）：$L = -\\ln P(y = 2 \\mid x) = -\\ln(0.422) \\approx 0.863$\n" +
            "  • 平移不变性证明：将 $z$ 全部加上常数 $c$（如 $10$），分子分母同乘 $e^c$：\n" +
            "$$\\frac{\\exp(z_k + c)}{\\sum_j \\exp(z_j + c)} = \\frac{e^c \\cdot \\exp(z_k)}{e^c \\cdot \\sum_j \\exp(z_j)} = \\frac{\\exp(z_k)}{\\sum_j \\exp(z_j)}$$\n" +
            "    因此预测概率「完全不变」！（工程上常减去 $\\max(z)$ 以防 $\\exp$ 溢出）。",
          rubric: [
            { label: "(1) 正确算出 $\\mathrm{odds} = 4$，$z = \\ln 4 \\approx 1.386$，及 $(1, 1)$ 处 $z = 0,\\, p = 0.5$", score: 6 },
            { label: "(2) 正确算出 Softmax 三类概率 $\\approx [0.155,\\, 0.422,\\, 0.422]$", score: 4 },
            { label: "(2) 正确算出多元交叉熵损失 $\\approx 0.863$", score: 2 },
            { label: "(2) 准确证明 Softmax 平移不变性（分子分母约去 $e^c$，概率不变）", score: 3 }
          ]
        }
      ]
    },

    /* ==================== 第 7 讲 模拟卷 ==================== */
    {
      id: "ml-exam-ch7",
      chapterNum: 7,
      shortTitle: "第7讲 决策树",
      title: "第7讲 · 决策树 期末模拟卷",
      choices: [
        {
          stem: "在决策树算法中，衡量样本集合不确定性的信息熵 $H(D)$ 在二分类问题中达到最大值 $1$ 的条件是（  ）。",
          options: {
            A: "所有样本都属于同一类别（100% : 0%）",
            B: "两类样本数量完全相等（50% : 50%）",
            C: "正类占 80%、负类占 20%",
            D: "样本总数为 $1$"
          },
          answer: "B",
          explanation: "二分类熵 $H(p) = -p\\log_2 p - (1 - p)\\log_2(1 - p)$，当 $p = 0.5$ 时不确定性最大，$H(0.5) = 1$；全纯时 $H = 0$。"
        },
        {
          stem: "ID3 算法采用「信息增益」作为特征选择准则，其最著名的理论缺陷是（  ）。",
          options: {
            A: "偏向于选择取值数目较少的特征",
            B: "偏向于选择取值数目较多的特征（如学号、ID），容易产生无泛化能力的过拟合树",
            C: "只能生成二叉树，无法生成多叉树",
            D: "必须先对连续特征做 Z-score 标准化"
          },
          answer: "B",
          explanation: "若将唯一「编号 ID」作为候选特征，划分后每个分支仅含 1 条样本，条件熵为 $0$、信息增益最大，却毫无泛化能力。"
        },
        {
          stem: "为了克服 ID3 信息增益偏向多取值特征的问题，C4.5 算法引入了「信息增益比」$g_R(D, A) = \\frac{g(D, A)}{H_A(D)}$。其中分母 $H_A(D)$ 是（  ）。",
          options: {
            A: "数据集关于类别标签 $Y$ 的经验熵",
            B: "数据集关于特征 $A$ 自身取值分布的熵（固有值）",
            C: "特征 $A$ 的基尼指数",
            D: "树中叶节点的个数"
          },
          answer: "B",
          explanation: "特征取值越多，其自身分布熵 $H_A(D)$ 越大，除以 $H_A(D)$ 即可有效惩罚多取值特征。"
        },
        {
          stem: "关于 CART（分类与回归树）算法的特点，以下说法错误的是（  ）。",
          options: {
            A: "无论离散特征还是连续特征，CART 每次划分都只做二值分裂，生成严格二叉树",
            B: "CART 既可以用于分类任务（基尼指数最小化），也可以用于回归任务（平方误差最小化）",
            C: "同一离散特征一旦在父节点被用过，在 CART 子树中就绝对不能再次使用",
            D: "scikit-learn 的 DecisionTreeClassifier 底层实现基于优化的 CART 算法"
          },
          answer: "C",
          explanation: "因为 CART 是按「$A = a$ 还是 $A \\ne a$」做二分，剩余「$A \\ne a$」分支中可能还有其他取值，因此同一离散特征在 CART 中可以多次复用！"
        },
        {
          stem: "对比信息熵与基尼指数（Gini Index），关于两者的共性与差异，正确的是（  ）。",
          options: {
            A: "基尼指数越大表示节点样本越纯",
            B: "两者都衡量节点不纯度（越小越纯），但基尼指数无需计算对数 $\\log$，计算速度通常略快",
            C: "信息熵只能用于回归，基尼指数只能用于分类",
            D: "基尼指数的值域为 $(-\\infty, +\\infty)$"
          },
          answer: "B",
          explanation: "$\\operatorname{Gini}(D) = 1 - \\sum p_k^2$ 与熵曲线形状高度相似，均为 $0$ 最纯、均匀分布最大，但基尼指数只涉及平方加减，避开了昂贵的对数计算。"
        },
        {
          stem: "关于决策树的「预剪枝（Pre-pruning）」与「后剪枝（Post-pruning）」，以下对比正确的是（  ）。",
          options: {
            A: "预剪枝训练开销大、欠拟合风险小；后剪枝训练快、欠拟合风险大",
            B: "预剪枝基于贪心策略提前停枝，训练快但欠拟合风险大；后剪枝自底向上评估，训练开销大但泛化性能往往优于预剪枝",
            C: "预剪枝不需要验证集，后剪枝不能用于 CART",
            D: "剪枝的唯一目的是让训练集准确率达到 100%"
          },
          answer: "B",
          explanation: "预剪枝可能因当前一步划分未立刻提高验证精度而过早截断，错失后续组合增益；后剪枝保留分支更多，泛化通常更好。"
        },
        {
          stem: "在基于训练集的决策树剪枝损失函数 $C_\\alpha(T) = C(T) + \\alpha|T|$ 中，当正则化参数 $\\alpha$ 增大时，剪枝后的最优子树会如何变化？（  ）",
          options: {
            A: "子树变得越复杂（叶节点数 $|T|$ 越多）",
            B: "子树变得越简单（叶节点数 $|T|$ 越少，更倾向剪枝）",
            C: "子树结构完全不受 $\\alpha$ 影响",
            D: "训练误差 $C(T)$ 必然下降到 $0$"
          },
          answer: "B",
          explanation: "$\\alpha$ 是对叶节点个数 $|T|$（复杂度）的惩罚权重，$\\alpha$ 越大对复杂树惩罚越重，剪枝后子树越精简。"
        },
        {
          stem: "对于决策树模型，预处理阶段是否必须使用 StandardScaler 进行特征缩放？（  ）",
          options: {
            A: "必须，否则决策树无法计算信息增益",
            B: "不需要，因为决策树每次仅按单个特征的大小阈值切分，对特征的单调线性缩放不敏感",
            C: "只有 ID3 需要，CART 不需要",
            D: "必须做 Min-Max 归一化到 $[0, 1]$"
          },
          answer: "B",
          explanation: "决策树基于单特征排序阈值划分（轴平行切分），不计算跨特征欧氏距离或内积，天然对特征尺度缩放不敏感。"
        },
        {
          stem: "在 sklearn.tree.DecisionTreeClassifier 中，如果将默认参数 max_depth=None 保持不变且不限制叶节点最小样本数，极易出现什么问题？（  ）",
          options: {
            A: "树深固定为 1 层（欠拟合）",
            B: "决策树不断分裂直至所有叶子节点完全纯净，极易发生严重过拟合",
            C: "模型自动切换为线性回归",
            D: "代码直接报 ValueError 异常"
          },
          answer: "B",
          explanation: "不限深度会让决策树把训练集每个噪声点都单独包进叶节点，训练准确率 100% 但泛化急剧恶化。"
        },
        {
          stem: "在 sklearn.tree.DecisionTreeClassifier 中，当训练数据存在严重类别不平衡时，为了防止决策树过度偏向多数类，可将 class_weight 参数设为（  ）。",
          options: {
            A: "'uniform'",
            B: "'balanced'",
            C: "'entropy'",
            D: "'best'"
          },
          answer: "B",
          explanation: "第 7 讲 PPT 参数说明（6）：设置 class_weight='balanced' 会按样本频次反比自动调高少数类权重。"
        }
      ],
      fillIns: [
        {
          stem: "决策树学习通常包含三个核心步骤：特征选择、______ 和 ______。",
          displayAnswer: "决策树生成；决策树剪枝",
          accepted: ["决策树生成 决策树剪枝", "树生成 树剪枝", "生成 剪枝", "决策树生成;决策树剪枝", "决策树生成；决策树剪枝"],
          explanation: "生成过程只考虑局部最优容易过拟合，因此必须配合剪枝提升泛化能力。"
        },
        {
          stem: "从几何视角看，决策树对特征空间的划分方式是一系列 ______（填「轴平行」或「任意斜向」）的超矩形区域划分。",
          displayAnswer: "轴平行",
          accepted: ["轴平行", "坐标轴平行", "平行于坐标轴"],
          explanation: "每个内部节点仅测试单个特征（如 $x_1 \\le t$），切分面必然垂直于该特征坐标轴。"
        },
        {
          stem: "由于从根节点到每个叶节点的路径都可以直接翻译成一组直观的 ______ 规则，决策树属于典型的「白盒」高可解释性模型。",
          displayAnswer: "if-then",
          accepted: ["if-then", "IF-THEN", "如果-那么"],
          explanation: "每一条根到叶的路径都构成一条互斥且完备的 if-then 逻辑判定规则。"
        },
        {
          stem: "信息增益的定义为：集合 $D$ 的经验熵减去特征 $A$ 条件下的经验条件熵，公式写作 $g(D, A) =$ ______。",
          displayAnswer: "$H(D) - H(D \\mid A)$",
          accepted: ["H(D)-H(D|A)", "H(D) - H(D|A)"],
          explanation: "信息增益直观表示得知特征 $A$ 的信息后，使类别 $Y$ 的不确定性减少的程度。"
        },
        {
          stem: "对于二分类集合（正类比例为 $p$），基尼指数 $\\operatorname{Gini}(p)$ 的化简公式为 ______。",
          displayAnswer: "$2p(1 - p)$",
          accepted: ["2p(1-p)", "2p(1 - p)", "1-p^2-(1-p)^2"],
          explanation: "$\\operatorname{Gini}(p) = 1 - \\left[p^2 + (1 - p)^2\\right] = 2p - 2p^2 = 2p(1 - p)$，当 $p = 0.5$ 时取最大值 $0.5$。"
        },
        {
          stem: "CART 回归树（最小二乘回归树）在确定最优切分变量与切分点后，每个叶节点输出的回归预测值是落入该区域所有训练样本目标值的 ______。",
          displayAnswer: "均值（平均值）",
          accepted: ["均值", "平均值", "算术平均"],
          explanation: "在平方误差准则下，使区域内误差平方和最小的常值预测恰好就是该区域 $y$ 值的均值。"
        },
        {
          stem: "在 C4.5 算法中，虽然信息增益比克服了偏向多取值特征的缺点，但又引入了轻微偏向 ______ 特征的倾向。",
          displayAnswer: "取值数目较少",
          accepted: ["取值较少", "取值数目较少", "取值少", "少取值"],
          explanation: "取值越少则分母 $H_A(D)$ 越小，从而容易把增益比拉高；C4.5 常用启发式先筛选增益高于平均的属性。"
        },
        {
          stem: "如果验证集上预剪枝导致根节点根本不展开任何分支、整棵树退化为单个节点（或仅 1 层切分），深度为 1 的最简决策树常被称为 ______。",
          displayAnswer: "决策树桩",
          accepted: ["决策树桩", "树桩", "Decision Stump"],
          explanation: "决策树桩（Decision Stump）在预剪枝及 AdaBoost 弱学习器中经常出现。"
        },
        {
          stem: "在 sklearn.tree.DecisionTreeClassifier 中，criterion 参数默认值为 ______（对应 CART 算法），也可手动修改为 ______ 使用信息熵准则。",
          displayAnswer: "'gini'；'entropy'",
          accepted: ["gini entropy", "'gini' 'entropy'", "gini;entropy", "'gini'；'entropy'"],
          explanation: "sklearn 默认 criterion='gini'，设为 'entropy' 则基于信息增益进行二分。"
        },
        {
          stem: "在 sklearn.tree.DecisionTreeClassifier 中，用来限制「内部节点再划分所需最小样本数」的参数名是 ______（默认值为 2）。",
          displayAnswer: "min_samples_split",
          accepted: ["min_samples_split"],
          explanation: "当节点样本数小于 min_samples_split 时停止继续分裂，起到预剪枝防过拟合作用。"
        }
      ],
      codeQuestion: {
        score: 10,
        title: "决策树分类器（预剪枝控深）与树结构可视化",
        prompt:
          "根据第 7 讲 sklearn 决策树 PPT，补全下方代码中的 5 处空白：构建一棵以信息熵（entropy）为准则、最大深度限制为 3、内部节点最小分裂样本数为 5 且自动平衡类别权重的决策树分类器，完成训练评估并调用内置函数绘制决策树图。",
        starterCode:
          "import matplotlib.pyplot as plt\n" +
          "from sklearn.tree import ___(1)___, ___(2)___\n" +
          "from sklearn.metrics import accuracy_score\n\n" +
          "clf = DecisionTreeClassifier(\n" +
          "    criterion=___(3)___,\n" +
          "    max_depth=3,\n" +
          "    min_samples_split=5,\n" +
          "    class_weight=___(4)___,\n" +
          "    random_state=42\n" +
          ")\n" +
          "clf.fit(X_train, y_train)\n" +
          "print('测试准确率:', accuracy_score(y_test, clf.predict(X_test)))\n" +
          "print('各特征重要性:', clf.___(5)___)\n\n" +
          "plt.figure(figsize=(10, 6))\n" +
          "plot_tree(clf, filled=True)\n" +
          "plt.show()",
        referenceCode:
          "import matplotlib.pyplot as plt\n" +
          "from sklearn.tree import DecisionTreeClassifier, plot_tree\n" +
          "from sklearn.metrics import accuracy_score\n\n" +
          "clf = DecisionTreeClassifier(\n" +
          "    criterion='entropy',\n" +
          "    max_depth=3,\n" +
          "    min_samples_split=5,\n" +
          "    class_weight='balanced',\n" +
          "    random_state=42\n" +
          ")\n" +
          "clf.fit(X_train, y_train)\n" +
          "print('测试准确率:', accuracy_score(y_test, clf.predict(X_test)))\n" +
          "print('各特征重要性:', clf.feature_importances_)\n\n" +
          "plt.figure(figsize=(10, 6))\n" +
          "plot_tree(clf, filled=True)\n" +
          "plt.show()",
        explanation:
          "第 7 讲 PPT 最后重点介绍了 DecisionTreeClassifier 参数说明及 sklearn.tree.plot_tree 可视化接口；feature_importances_ 是决策树评估特征贡献的核心属性。",
        rubric: [
          { label: "(1) 正确导入 DecisionTreeClassifier", score: 2 },
          { label: "(2) 正确导入 plot_tree", score: 2 },
          { label: "(3) 正确设置 criterion='entropy'", score: 2 },
          { label: "(4) 正确设置 class_weight='balanced'", score: 2 },
          { label: "(5) 正确访问属性 feature_importances_", score: 2 }
        ]
      },
      calcQuestions: [
        {
          score: 15,
          title: "ID3 信息增益、C4.5 增益比与 CART 基尼指数综合选根手算",
          prompt:
            "某「是否外出打球」精简数据集共有 $|D| = 8$ 条样本（其中打球「是」4 条，不打「否」4 条）：\n" +
            "  • 按特征 $A$（天气 $\\in \\{\\text{晴},\\, \\text{雨}\\}$）划分：\n" +
            "    - $D_1$（晴，4 条）：3 是，1 否\n" +
            "    - $D_2$（雨，4 条）：1 是，3 否\n" +
            "  • 按特征 $B$（风速 $\\in \\{\\text{弱},\\, \\text{强}\\}$）划分：\n" +
            "    - $D_3$（弱，6 条）：4 是，2 否\n" +
            "    - $D_4$（强，2 条）：0 是，2 否\n" +
            "（已知 $\\log_2\\frac{1}{4} = -2$，$\\log_2\\frac{3}{4} \\approx -0.415$，$\\log_2\\frac{1}{3} \\approx -1.585$，$\\log_2\\frac{2}{3} \\approx -0.585$）\n\n" +
            "请计算：\n" +
            "(1)（6分）分别计算特征 $A$ 和特征 $B$ 的信息增益 $g(D, A)$ 与 $g(D, B)$，判断 ID3 应选哪个特征作为根节点；\n" +
            "(2)（4分）计算特征 $A$ 和特征 $B$ 的信息增益比 $g_R(D, A)$ 与 $g_R(D, B)$（已知 $H_B(D) \\approx 0.811$），判断 C4.5 的选择；\n" +
            "(3)（5分）分别计算特征 $A$ 和特征 $B$ 的基尼指数 $\\operatorname{Gini}(D, A)$ 与 $\\operatorname{Gini}(D, B)$，判断 CART 应选哪个特征作为根节点。",
          fullSolution:
            "(1) ID3 信息增益：\n" +
            "  • 总经验熵 $H(D) = -\\left(\\frac{4}{8}\\log_2\\frac{4}{8} + \\frac{4}{8}\\log_2\\frac{4}{8}\\right) = 1.000$\n" +
            "  • 特征 $A$（晴 4 条 [3是, 1否]；雨 4 条 [1是, 3否]）：\n" +
            "    $H(D_1) = H(D_2) = -\\left[\\frac{3}{4}(-0.415) + \\frac{1}{4}(-2)\\right] = 0.311 + 0.500 = 0.811$\n" +
            "    $H(D \\mid A) = \\frac{4}{8} \\times 0.811 + \\frac{4}{8} \\times 0.811 = 0.811$\n" +
            "    $\\implies g(D, A) = 1.000 - 0.811 = 0.189$\n" +
            "  • 特征 $B$（弱 6 条 [4是, 2否]；强 2 条 [0是, 2否]）：\n" +
            "    $H(D_3) = -\\left[\\frac{2}{3}(-0.585) + \\frac{1}{3}(-1.585)\\right] = 0.390 + 0.528 = 0.918$\n" +
            "    $H(D_4) = 0$（全为否，完全纯净！）\n" +
            "    $H(D \\mid B) = \\frac{6}{8} \\times 0.918 + \\frac{2}{8} \\times 0 = 0.689$\n" +
            "    $\\implies g(D, B) = 1.000 - 0.689 = 0.311$\n" +
            "  • 比较：$0.311 > 0.189 \\implies$ ID3 选择特征 $B$（风速）作为根节点。\n\n" +
            "(2) C4.5 信息增益比：\n" +
            "  • $H_A(D) = -\\left(\\frac{4}{8}\\log_2\\frac{4}{8} + \\frac{4}{8}\\log_2\\frac{4}{8}\\right) = 1.000$\n" +
            "    $\\implies g_R(D, A) = \\frac{0.189}{1.000} = 0.189$\n" +
            "  • $H_B(D) \\approx 0.811$\n" +
            "    $\\implies g_R(D, B) = \\frac{0.311}{0.811} \\approx 0.383$\n" +
            "  • 比较：$0.383 > 0.189 \\implies$ C4.5 同样选择特征 $B$（风速）。\n\n" +
            "(3) CART 基尼指数（越小越优）：\n" +
            "  • 特征 $A$：\n" +
            "    $\\operatorname{Gini}(D_1) = \\operatorname{Gini}(D_2) = 1 - \\left(\\frac{3}{4}\\right)^2 - \\left(\\frac{1}{4}\\right)^2 = 1 - \\frac{10}{16} = \\frac{3}{8} = 0.375$\n" +
            "    $\\operatorname{Gini}(D, A) = \\frac{4}{8} \\times 0.375 + \\frac{4}{8} \\times 0.375 = 0.375$\n" +
            "  • 特征 $B$：\n" +
            "    $\\operatorname{Gini}(D_3) = 1 - \\left(\\frac{4}{6}\\right)^2 - \\left(\\frac{2}{6}\\right)^2 = 1 - \\frac{4}{9} - \\frac{1}{9} = \\frac{4}{9} \\approx 0.444$\n" +
            "    $\\operatorname{Gini}(D_4) = 1 - 0 - 1^2 = 0$\n" +
            "    $\\operatorname{Gini}(D, B) = \\frac{6}{8} \\times \\frac{4}{9} + \\frac{2}{8} \\times 0 = \\frac{1}{3} \\approx 0.333$\n" +
            "  • 比较：$0.333 < 0.375 \\implies$ CART 同样选择特征 $B$（风速）作为根节点！",
          rubric: [
            { label: "(1) 正确算出 $H(D) = 1.0$，$g(D, A) \\approx 0.189$ 与 $g(D, B) \\approx 0.311$ 并选 $B$", score: 6 },
            { label: "(2) 正确算出 $g_R(D, A) \\approx 0.189$ 与 $g_R(D, B) \\approx 0.383$ 并选 $B$", score: 4 },
            { label: "(3) 正确算出 $\\operatorname{Gini}(D, A) = 0.375$ 与 $\\operatorname{Gini}(D, B) = \\frac{1}{3} \\approx 0.333$ 并选 $B$", score: 5 }
          ]
        },
        {
          score: 15,
          title: "CART 最小二乘回归树生成 + 预剪枝验证集精度决策",
          prompt:
            "(1)（8分）已知 5 个一维回归训练样本：$x = [1, 2, 3, 4, 5]$，对应目标值 $y = [2, 2, 4, 8, 8]$。在候选切分点 $s \\in \\{2.5,\\, 3.5\\}$ 中，分别计算两者的总平方误差（SSE），选出最优切分点并写出该回归树桩的完整分段预测函数 $f(x)$。\n" +
            "(2)（7分，PPT 西瓜数据集预剪枝同源）假设某分类树根节点在训练集上多数类为「好瓜」。现有 7 条验证集样本（其中 3 条真实为好瓜、4 条真实为坏瓜）。\n" +
            "  • 若不划分（直接作为叶节点预测「好瓜」），验证集精度是多少？\n" +
            "  • 若按特征「脐部」划分为 3 个分支，划分后各分支在训练集上确定的多数类分别为：凹陷→好瓜、稍凹→好瓜、平坦→坏瓜。验证集 7 条样本落入各分支的真实情况为：凹陷（2好, 1坏）、稍凹（1好, 1坏）、平坦（0好, 2坏）。计算划分后的验证集精度，并判断「预剪枝」是否允许执行本次划分。",
          fullSolution:
            "(1) CART 回归树切分点选择：\n" +
            "  • 候选 $s = 2.5$：\n" +
            "    - 左 $R_1 = \\{1, 2\\}$，$y = [2, 2] \\implies c_1 = 2$，$\\mathrm{SSE}_1 = 0 + 0 = 0$\n" +
            "    - 右 $R_2 = \\{3, 4, 5\\}$，$y = [4, 8, 8] \\implies c_2 = \\frac{20}{3} \\approx 6.67$\n" +
            "      $\\mathrm{SSE}_2 = \\left(4 - \\frac{20}{3}\\right)^2 + \\left(8 - \\frac{20}{3}\\right)^2 + \\left(8 - \\frac{20}{3}\\right)^2 = \\frac{64}{9} + \\frac{16}{9} + \\frac{16}{9} = \\frac{96}{9} \\approx 10.67$\n" +
            "    - 总 $\\mathrm{SSE}(2.5) = 10.67$\n" +
            "  • 候选 $s = 3.5$：\n" +
            "    - 左 $R_1 = \\{1, 2, 3\\}$，$y = [2, 2, 4] \\implies c_1 = \\frac{8}{3} \\approx 2.67$\n" +
            "      $\\mathrm{SSE}_1 = \\left(2 - \\frac{8}{3}\\right)^2 + \\left(2 - \\frac{8}{3}\\right)^2 + \\left(4 - \\frac{8}{3}\\right)^2 = \\frac{4}{9} + \\frac{4}{9} + \\frac{16}{9} = \\frac{24}{9} \\approx 2.67$\n" +
            "    - 右 $R_2 = \\{4, 5\\}$，$y = [8, 8] \\implies c_2 = 8$，$\\mathrm{SSE}_2 = 0$\n" +
            "    - 总 $\\mathrm{SSE}(3.5) = 2.67 < 10.67$ ← 最优！\n" +
            "  • 回归树桩函数：\n" +
            "$$f(x) = \\begin{cases} \\frac{8}{3}, & x \\le 3.5 \\\\ 8, & x > 3.5 \\end{cases}$$\n\n" +
            "(2) 预剪枝验证集精度决策：\n" +
            "  • 划分前（全预测好瓜）：7 条验证集中 3 条好瓜预测正确 $\\implies$ 精度 $= \\frac{3}{7} \\approx 42.9\\%$\n" +
            "  • 划分后各分支预测正确数：\n" +
            "    - 凹陷（判好瓜）：答对 2 条\n" +
            "    - 稍凹（判好瓜）：答对 1 条\n" +
            "    - 平坦（判坏瓜）：答对 2 条\n" +
            "    合计答对 $2 + 1 + 2 = 5$ 条 $\\implies$ 划分后验证集精度 $= \\frac{5}{7} \\approx 71.4\\%$\n" +
            "  • 决策结论：因为 $71.4\\% > 42.9\\%$，划分显著提升了验证集精度，预剪枝「允许」按脐部执行该次划分！",
          rubric: [
            { label: "(1) 正确算出 $\\mathrm{SSE}(2.5) = \\frac{96}{9} \\approx 10.67$ 与 $\\mathrm{SSE}(3.5) = \\frac{24}{9} \\approx 2.67$", score: 5 },
            { label: "(1) 正确选出 $s^* = 3.5$ 并写出分段均值输出 $\\frac{8}{3}$ 与 $8$", score: 3 },
            { label: "(2) 正确算出划分前验证集精度 $\\frac{3}{7} \\approx 42.9\\%$", score: 2 },
            { label: "(2) 正确算出划分后验证集精度 $\\frac{5}{7} \\approx 71.4\\%$ 并得出「允许划分」结论", score: 5 }
          ]
        }
      ]
    }
  ];
})(window);
