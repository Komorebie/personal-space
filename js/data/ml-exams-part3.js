(function (global) {
  /**
   * 机器学习分章模拟卷（第 8 ~ 10 讲）
   * 严格按期末考试题型配分：选择题 10×3=30分 + 填空题 10×3=30分 + 代码题 10分 + 计算题 2×15=30分 = 100分
   */
  global.ML_MOCK_EXAMS_PART3 = [
    /* ==================== 第 8 讲 模拟卷 ==================== */
    {
      id: "ml-exam-ch8",
      chapterNum: 8,
      shortTitle: "第8讲 支持向量机",
      title: "第8讲 · 支持向量机（SVM）期末模拟卷",
      choices: [
        {
          stem: "对于线性可分的二分类数据集，与感知机相比，硬间隔支持向量机（SVM）的核心改进在于（  ）。",
          options: {
            A: "允许误分类任意数量的训练样本",
            B: "在所有可行分离超平面中寻找几何间隔最大的唯一最优分离超平面",
            C: "不需要使用类别标签即可完成训练",
            D: "将二分类改为回归预测"
          },
          answer: "B",
          explanation: "感知机解不唯一；硬间隔 SVM 最小化 $\\frac{1}{2}\\|w\\|^2$ 寻找最大间隔超平面，线性可分时解存在且唯一，泛化性能显著更强。"
        },
        {
          stem: "如果将分离超平面的参数 $(w, b)$ 同时放大为 $(2w, 2b)$，则同一样本点到该超平面的「函数间隔」和「几何间隔」将分别如何变化？（  ）",
          options: {
            A: "两者都变为原来的 2 倍",
            B: "两者都保持不变",
            C: "函数间隔变为原来的 2 倍，几何间隔保持不变",
            D: "函数间隔保持不变，几何间隔变为原来的 $\\frac{1}{2}$"
          },
          answer: "C",
          explanation: "函数间隔 $\\hat{\\gamma} = y(w \\cdot x + b)$ 随参数成比例放大；几何间隔 $\\gamma = \\frac{y(w \\cdot x + b)}{\\|w\\|}$ 分子分母同时乘 $2$ 约掉，严格不变！"
        },
        {
          stem: "在硬间隔 SVM 中，若删掉训练集中所有「非支持向量」的样本点，再重新训练硬间隔 SVM，最终得到的最优分离超平面会（  ）。",
          options: {
            A: "发生剧烈偏移",
            B: "完全保持不变",
            C: "退化为经过原点的直线",
            D: "无法求解凸二次规划"
          },
          answer: "B",
          explanation: "由 KKT 互补松弛条件可知，非支持向量对应的拉格朗日乘子 $\\alpha_i = 0$，在 $w^* = \\sum \\alpha_i y_i x_i$ 中贡献为 $0$，仅支持向量决定超平面！"
        },
        {
          stem: "硬间隔 SVM 原始最优化问题中，约束条件为 $y_i(w \\cdot x_i + b) \\ge 1$，两类间隔边界（正/负支持向量所在超平面）之间的总间隔宽度等于（  ）。",
          options: {
            A: "$\\frac{1}{\\|w\\|}$",
            B: "$\\frac{2}{\\|w\\|}$",
            C: "$\\frac{\\|w\\|}{2}$",
            D: "$\\|w\\|^2$"
          },
          answer: "B",
          explanation: "单侧支持向量到超平面的几何距离为 $\\frac{1}{\\|w\\|}$，正负两侧支持向量边界之间的总间隔宽度为 $\\frac{2}{\\|w\\|}$。"
        },
        {
          stem: "在软间隔 SVM 目标函数 $\\min \\frac{1}{2}\\|w\\|^2 + C\\sum_i \\xi_i$ 中，关于惩罚参数 $C$ 的调节效果，说法正确的是（  ）。",
          options: {
            A: "$C$ 越大，对误分类惩罚越重，间隔越窄，容易过拟合；$C$ 越小，容忍更多间隔违背，间隔越宽，容易欠拟合",
            B: "$C$ 越大，间隔越宽，越容易欠拟合",
            C: "$C$ 只影响训练速度，不影响决策边界位置",
            D: "$C = 0$ 时等价于硬间隔 SVM"
          },
          answer: "A",
          explanation: "$C \\to +\\infty$ 时严禁任何 $\\xi_i > 0$，退化为硬间隔 SVM（易对噪声过拟合）；$C$ 较小时优先追求宽间隔，容忍更多噪声。"
        },
        {
          stem: "在软间隔 SVM 的拉格朗日对偶问题中，每个拉格朗日乘子 $\\alpha_i$ 必须满足的盒式约束条件是（  ）。",
          options: {
            A: "$\\alpha_i \\ge 0$（无上界）",
            B: "$0 \\le \\alpha_i \\le C$",
            C: "$-C \\le \\alpha_i \\le C$",
            D: "$\\alpha_i = C$"
          },
          answer: "B",
          explanation: "引入松弛变量 $\\xi_i \\ge 0$ 与乘子 $\\mu_i \\ge 0$ 后，求导得 $C - \\alpha_i - \\mu_i = 0$，结合 $\\alpha_i \\ge 0,\\, \\mu_i \\ge 0$ 得 $0 \\le \\alpha_i \\le C$。"
        },
        {
          stem: "非线性 SVM 引入「核技巧（Kernel Trick）」的核心奥妙在于（  ）。",
          options: {
            A: "先显式把每个样本映射到无穷维空间并存储所有坐标，再做点积",
            B: "无需显式计算高维特征映射 $\\phi(x)$，只需在原始低维输入空间直接计算核函数 $K(x, z) = \\phi(x) \\cdot \\phi(z)$ 来替代内积",
            C: "通过随机丢弃一半特征降低维度",
            D: "用 Sigmoid 替换掉所有线性约束"
          },
          answer: "B",
          explanation: "对偶问题和预测函数只依赖样本内积，核技巧直接在低维求内积结果，巧妙避开了高维（甚至无穷维 RBF）映射的计算灾难。"
        },
        {
          stem: "高斯径向基核函数（RBF 核）$K(x, z) = \\exp(-\\gamma\\|x - z\\|^2)$ 中，若超参数 $\\gamma$ 设置得过大（等价于带宽 $\\sigma$ 过小），模型通常会出现（  ）。",
          options: {
            A: "决策边界近似退化为一条直线（严重欠拟合）",
            B: "每个样本的影响范围极窄，决策边界围绕单个样本形成尖锐孤岛（严重过拟合）",
            C: "所有支持向量自动消失",
            D: "模型退化为多项式核"
          },
          answer: "B",
          explanation: "$\\gamma$ 越大，高斯钟形曲线越瘦窄，模型越局部化、支持向量越多，极易记住训练噪声导致过拟合。"
        },
        {
          stem: "关于支持向量回归（SVR），其损失函数引入「$\\varepsilon$-不敏感间隔带」所带来的最核心优势是（  ）。",
          options: {
            A: "落入中间间隔带（$|f(x) - y| \\le \\varepsilon$）内的样本不计算损失，从而使模型获得稀疏性（仅带外/边界样本成为支持向量）",
            B: "可以对任意误差都施加无限大惩罚",
            C: "无需特征缩放即可达到最优",
            D: "把回归强制变成二分类"
          },
          answer: "A",
          explanation: "第 8 讲 PPT（p.57）专门强调：落入中间 $\\varepsilon$-间隔带的样本不计损失，从而赋予 SVR 珍贵的稀疏性。"
        },
        {
          stem: "在 sklearn.svm 模块中，若面对大规模线性可分/近似线性可分数据集且只需使用线性核，相比 SVC(kernel='linear')，哪个类底层基于 liblinear、训练速度显著更快？（  ）",
          options: {
            A: "LinearSVC",
            B: "NuSVC",
            C: "SVR",
            D: "GaussianNB"
          },
          answer: "A",
          explanation: "LinearSVC 底层采用 liblinear 求解器，复杂度近似随样本数线性扩展（而非 SVC 的 $O(N^2) \\sim O(N^3)$），大规模线性任务首选。"
        }
      ],
      fillIns: [
        {
          stem: "在硬间隔支持向量机中，直接决定最优分离超平面位置、落在间隔边界 $w \\cdot x + b = \\pm 1$ 上的少数训练样本被称为 ______。",
          displayAnswer: "支持向量",
          accepted: ["支持向量", "Support Vectors", "support vectors"],
          explanation: "仅支持向量对应的 $\\alpha_i > 0$，非支持向量对超平面毫无影响。"
        },
        {
          stem: "硬间隔 SVM 求解最大间隔超平面的标准凸二次规划目标函数是 $\\min_{w,b}$ ______，约束条件为 $y_i(w \\cdot x_i + b) \\ge 1$。",
          displayAnswer: "$\\frac{1}{2}\\|w\\|^2$",
          accepted: ["(1/2)‖w‖²", "1/2||w||^2", "0.5||w||^2", "1/2*||w||^2", "(1/2)||w||^2"],
          explanation: "最大化 $\\frac{2}{\\|w\\|}$ 等价于最小化 $\\|w\\|$，为了求导方便等价写成最小化 $\\frac{1}{2}\\|w\\|^2$。"
        },
        {
          stem: "在软间隔 SVM 中，为了允许某些样本违背函数间隔 $\\ge 1$ 的约束，对每个样本引入了一个非负变量 $\\xi_i \\ge 0$，它被称为 ______ 变量。",
          displayAnswer: "松弛",
          accepted: ["松弛", "松弛变量", "slack"],
          explanation: "松弛变量 $\\xi_i$ 度量该样本违背间隔边界的程度，等价于合页损失 $\\max(0,\\, 1 - y_i(w \\cdot x_i + b))$。"
        },
        {
          stem: "在 SVM 拉格朗日对偶问题中，若求得最优解 $\\alpha^* = (\\alpha_1^*, \\ldots, \\alpha_N^*)^{\\mathrm{T}}$，则原始法向量 $w^* =$ ______。",
          displayAnswer: "$\\sum_{i=1}^{N} \\alpha_i^* y_i x_i$",
          accepted: ["∑α_iy_ix_i", "∑α_i*y_ix_i", "∑α_i y_i x_i"],
          explanation: "由拉格朗日函数对 $w$ 求偏导令 $0$ 直接推得 $w^* = \\sum_i \\alpha_i^* y_i x_i$。"
        },
        {
          stem: "一个对称函数 $K(x, z)$ 成为有效正定核函数的充要条件是：对任意输入集合构造出的核（Gram）矩阵都是 ______ 矩阵（这对应著名的 Mercer 定理）。",
          displayAnswer: "半正定",
          accepted: ["半正定", "对称半正定", "正半定"],
          explanation: "Mercer 定理保证了存在高维希尔伯特空间映射 $\\phi$ 使得 $K(x, z) = \\phi(x) \\cdot \\phi(z)$。"
        },
        {
          stem: "SVM 四大常用核函数中，最通用且能将数据隐式映射到无穷维特征空间的核函数是 ______（写中文名或英文缩写）。",
          displayAnswer: "高斯核（RBF / 径向基核）",
          accepted: ["高斯核", "RBF", "rbf", "径向基核", "径向基函数核", "RBF核"],
          explanation: "RBF 核 $K(x, z) = \\exp(-\\gamma\\|x - z\\|^2)$ 泰勒展开包含无穷多项，对应无穷维特征空间，是 sklearn SVC 默认核。"
        },
        {
          stem: "由于 SVM 高度依赖点到超平面的几何间隔与核函数中的欧氏距离 $\\|x - z\\|^2$，在训练 SVM 之前，对连续特征必须执行的预处理操作是 ______。",
          displayAnswer: "特征缩放（标准化）",
          accepted: ["特征缩放", "标准化", "StandardScaler", "归一化"],
          explanation: "若不缩放特征，量纲大的特征会完全主导核距离与间隔边界的方向。"
        },
        {
          stem: "从损失函数视角看，软间隔 SVM 等价于最小化「$L_2$ 正则项 + ______ 损失」（英文名或中文名）。",
          displayAnswer: "合页（Hinge）",
          accepted: ["合页", "Hinge", "hinge", "合页损失", "铰链"],
          explanation: "$\\text{Hinge Loss} = \\max(0,\\, 1 - y_i(w \\cdot x_i + b))$，当样本正确分类且函数间隔 $\\ge 1$ 时损失为 $0$。"
        },
        {
          stem: "在 sklearn.svm.SVC 中，默认的核函数参数 kernel 取值为 ______；如果要将 SVC 强行改为线性 SVM，需设置 kernel = ______。",
          displayAnswer: "'rbf'；'linear'",
          accepted: ["rbf linear", "'rbf' 'linear'", "rbf;linear", "'rbf'；'linear'"],
          explanation: "SVC 默认使用 'rbf' 高斯核，线性分类可设 'linear'（或大数据集改用 LinearSVC）。"
        },
        {
          stem: "在 sklearn 的 SVC 中，当样本训练完成后，可通过属性 ______ 获取全部支持向量的坐标数组。",
          displayAnswer: "support_vectors_",
          accepted: ["support_vectors_", "clf.support_vectors_"],
          explanation: "support_vectors_ 存储支持向量坐标，n_support_ 存储每个类别的支持向量个数。"
        }
      ],
      codeQuestion: {
        score: 10,
        title: "RBF 核支持向量机流水线、超参数网格搜索与支持向量查看",
        prompt:
          "根据第 8 讲 sklearn SVM PPT，补全下方代码中的 5 处空白：用 Pipeline 将 StandardScaler 与 RBF 核 SVC 串联，在训练集上用 GridSearchCV 对惩罚参数 $C$ 和核带宽 gamma 进行 5 折交叉验证调优，并输出最优模型各类别的支持向量个数。",
        starterCode:
          "from sklearn.pipeline import Pipeline\n" +
          "from sklearn.preprocessing import StandardScaler\n" +
          "from sklearn.svm import ___(1)___\n" +
          "from sklearn.model_selection import GridSearchCV\n\n" +
          "pipe = Pipeline([\n" +
          "    ('scaler', StandardScaler()),\n" +
          "    ('svc', SVC(kernel=___(2)___))\n" +
          "])\n\n" +
          "param_grid = {\n" +
          "    'svc__C': [0.1, 1, 10],\n" +
          "    ___(3)___: [0.01, 0.1, 1]\n" +
          "}\n\n" +
          "grid = GridSearchCV(pipe, param_grid, cv=5)\n" +
          "grid.fit(X_train, y_train)\n\n" +
          "best_svc = grid.best_estimator_.named_steps['svc']\n" +
          "print('最优超参数:', grid.___(4)___)\n" +
          "print('测试准确率:', grid.score(X_test, y_test))\n" +
          "print('支持向量总数:', len(best_svc.___(5)___))",
        referenceCode:
          "from sklearn.pipeline import Pipeline\n" +
          "from sklearn.preprocessing import StandardScaler\n" +
          "from sklearn.svm import SVC\n" +
          "from sklearn.model_selection import GridSearchCV\n\n" +
          "pipe = Pipeline([\n" +
          "    ('scaler', StandardScaler()),\n" +
          "    ('svc', SVC(kernel='rbf'))\n" +
          "])\n\n" +
          "param_grid = {\n" +
          "    'svc__C': [0.1, 1, 10],\n" +
          "    'svc__gamma': [0.01, 0.1, 1]\n" +
          "}\n\n" +
          "grid = GridSearchCV(pipe, param_grid, cv=5)\n" +
          "grid.fit(X_train, y_train)\n\n" +
          "best_svc = grid.best_estimator_.named_steps['svc']\n" +
          "print('最优超参数:', grid.best_params_)\n" +
          "print('测试准确率:', grid.score(X_test, y_test))\n" +
          "print('支持向量总数:', len(best_svc.support_vectors_))",
        explanation:
          "SVM 调优黄金组合：Pipeline 中使用「步骤名__参数名」（如 'svc__C' 与 'svc__gamma'）传入 GridSearchCV，确保每一折验证的标准化都在各自训练折内独立拟合，零数据泄露。",
        rubric: [
          { label: "(1) 正确导入 SVC", score: 2 },
          { label: "(2) 正确设置 kernel='rbf'", score: 2 },
          { label: "(3) 正确写出 Pipeline 双下划线参数键名 'svc__gamma'", score: 2 },
          { label: "(4) 正确访问 grid.best_params_", score: 2 },
          { label: "(5) 正确访问 best_svc.support_vectors_（或 support_）", score: 2 }
        ]
      },
      calcQuestions: [
        {
          score: 15,
          title: "硬间隔 SVM 最大间隔分离超平面与对偶求解",
          prompt:
            "已知二维空间有 3 个训练样本点：\n" +
            "  • 正例：$x_1 = (2, 2)^{\\mathrm{T}}$（$y_1 = +1$），$x_2 = (4, 2)^{\\mathrm{T}}$（$y_2 = +1$）\n" +
            "  • 负例：$x_3 = (0, 0)^{\\mathrm{T}}$（$y_3 = -1$）\n\n" +
            "请计算：\n" +
            "(1)（8分）通过几何最大间隔法或拉格朗日对偶法，求最优分离超平面 $w^* \\cdot x + b^* = 0$ 的法向量 $w^*$ 与截距 $b^*$（满足支持向量处 $y_i(w^* \\cdot x_i + b^*) = 1$）；\n" +
            "(2)（4分）指出哪几个样本点是支持向量，并求出对应的拉格朗日乘子 $\\alpha^* = (\\alpha_1^*,\\, \\alpha_2^*,\\, \\alpha_3^*)^{\\mathrm{T}}$；\n" +
            "(3)（3分）计算该最优超平面的总间隔宽度 $\\frac{2}{\\|w^*\\|}$，并说明若删除样本 $x_2$，超平面是否改变。",
          fullSolution:
            "(1) 对偶法求解：\n" +
            "  • 内积表：$x_1 \\cdot x_1 = 8,\\, x_2 \\cdot x_2 = 20,\\, x_3 \\cdot x_3 = 0,\\, x_1 \\cdot x_2 = 12,\\, x_1 \\cdot x_3 = 0,\\, x_2 \\cdot x_3 = 0$\n" +
            "  • 约束：$\\alpha_1 + \\alpha_2 - \\alpha_3 = 0 \\implies \\alpha_3 = \\alpha_1 + \\alpha_2$，且 $\\alpha_1, \\alpha_2, \\alpha_3 \\ge 0$\n" +
            "  • 对偶极小化目标：\n" +
            "$$s(\\alpha_1, \\alpha_2) = \\frac{1}{2}\\left(8\\alpha_1^2 + 20\\alpha_2^2 + 24\\alpha_1\\alpha_2 + 0\\right) - (\\alpha_1 + \\alpha_2 + \\alpha_1 + \\alpha_2) = 4\\alpha_1^2 + 10\\alpha_2^2 + 12\\alpha_1\\alpha_2 - 2\\alpha_1 - 2\\alpha_2$$\n" +
            "  • 令偏导为 $0$：$8\\alpha_1 + 12\\alpha_2 - 2 = 0$；$12\\alpha_1 + 20\\alpha_2 - 2 = 0$\n" +
            "    解得 $\\alpha_1 = 1,\\, \\alpha_2 = -0.5$（违背 $\\alpha_2 \\ge 0$，最优解必在边界上！）。\n" +
            "  • 检验边界 $\\alpha_2 = 0$：$s(\\alpha_1, 0) = 4\\alpha_1^2 - 2\\alpha_1 \\implies 8\\alpha_1 - 2 = 0 \\implies \\alpha_1^* = \\frac{1}{4}$，目标值 $= -\\frac{1}{4}$。\n" +
            "  • 检验边界 $\\alpha_1 = 0$：$s(0, \\alpha_2) = 10\\alpha_2^2 - 2\\alpha_2 \\implies 20\\alpha_2 - 2 = 0 \\implies \\alpha_2 = \\frac{1}{10}$，目标值 $= -\\frac{1}{10} > -\\frac{1}{4}$（更差）。\n" +
            "  • 故最优对偶解为 $\\alpha^* = \\left(\\frac{1}{4},\\, 0,\\, \\frac{1}{4}\\right)^{\\mathrm{T}}$。\n" +
            "  • 还原参数：\n" +
            "    $w^* = \\frac{1}{4}(+1)(2, 2) + 0 + \\frac{1}{4}(-1)(0, 0) = \\left(\\frac{1}{2},\\, \\frac{1}{2}\\right)^{\\mathrm{T}}$\n" +
            "    代入支持向量 $x_3 = (0, 0)$（$y_3 = -1$）：$b^* = -1 - w^* \\cdot (0, 0) = -1$\n" +
            "    （校验 $x_1 = (2, 2)$：$0.5 \\times 2 + 0.5 \\times 2 - 1 = +1\\;\\checkmark$；$x_2 = (4, 2)$：$2 + 1 - 1 = +2 > 1\\;\\checkmark$）\n" +
            "  • 最优分离超平面：$0.5x^{(1)} + 0.5x^{(2)} - 1 = 0$（即 $x^{(1)} + x^{(2)} - 2 = 0$）。\n\n" +
            "(2) 支持向量与乘子：\n" +
            "  • 支持向量为 $x_1 = (2, 2)^{\\mathrm{T}}$ 与 $x_3 = (0, 0)^{\\mathrm{T}}$（满足等号且 $\\alpha_1^* = \\alpha_3^* = \\frac{1}{4} > 0$）；\n" +
            "  • $x_2$ 不是支持向量（$\\alpha_2^* = 0$）。\n\n" +
            "(3) 总间隔宽度与稀疏性：\n" +
            "  • $\\|w^*\\| = \\sqrt{0.5^2 + 0.5^2} = \\frac{\\sqrt{2}}{2}$\n" +
            "  • 总间隔宽度 $= \\frac{2}{\\|w^*\\|} = 2\\sqrt{2} \\approx 2.828$（恰等于 $x_1 = (2, 2)$ 与 $x_3 = (0, 0)$ 的欧氏距离 $\\sqrt{8} = 2\\sqrt{2}$！）。\n" +
            "  • 因为 $x_2$ 不是支持向量（$\\alpha_2^* = 0$），删除 $x_2$ 后最优超平面「完全不变」。",
          rubric: [
            { label: "(1) 正确建立对偶目标或几何中垂线关系并求得 $w^* = (0.5, 0.5)^{\\mathrm{T}},\\, b^* = -1$", score: 8 },
            { label: "(2) 准确指出支持向量为 $x_1$ 和 $x_3$，并给出 $\\alpha^* = (0.25, 0, 0.25)^{\\mathrm{T}}$", score: 4 },
            { label: "(3) 正确算出总间隔宽度 $2\\sqrt{2} \\approx 2.828$，并说明删 $x_2$ 超平面不变", score: 3 }
          ]
        },
        {
          score: 15,
          title: "软间隔合页损失计算 + 高斯 RBF 核与多项式核计算",
          prompt:
            "(1)（7分）已知某软间隔线性 SVM 的超平面参数为 $w = (1, 0)^{\\mathrm{T}},\\, b = -2$（惩罚参数 $C = 1$）。现有 3 个训练样本：\n" +
            "  • $x_1 = (4, 1)^{\\mathrm{T}},\\, y_1 = +1$\n" +
            "  • $x_2 = (2.5, 0)^{\\mathrm{T}},\\, y_2 = +1$\n" +
            "  • $x_3 = (3, -1)^{\\mathrm{T}},\\, y_3 = -1$\n" +
            "计算每个样本的函数间隔 $y_i(w \\cdot x_i + b)$、对应的松弛变量（合页损失）$\\xi_i = \\max\\left(0,\\, 1 - y_i(w \\cdot x_i + b)\\right)$，并求出软间隔总目标函数值 $\\frac{1}{2}\\|w\\|^2 + C\\sum_i \\xi_i$。\n" +
            "(2)（8分）已知两个二维样本点 $x = (1, 2)^{\\mathrm{T}}$，$z = (2, 0)^{\\mathrm{T}}$。\n" +
            "  • 计算 2 次多项式核 $K_{\\mathrm{poly}}(x, z) = (x \\cdot z + 1)^2$ 的值；\n" +
            "  • 计算高斯 RBF 核 $K_{\\mathrm{rbf}}(x, z) = \\exp(-\\gamma\\|x - z\\|^2)$ 在 $\\gamma = 0.2$ 时的值（已知 $e^{-1} \\approx 0.368$）；\n" +
            "  • 说明若两样本完全重合（$x = z$），$K_{\\mathrm{rbf}}(x, x)$ 恒等于多少，体现什么几何意义。",
          fullSolution:
            "(1) 软间隔松弛变量与目标函数计算：\n" +
            "  • $x_1 = (4, 1),\\, y_1 = +1$：$w \\cdot x_1 + b = 4 - 2 = 2$；函数间隔 $= (+1) \\times 2 = 2 \\ge 1 \\implies \\xi_1 = 0$（正确且在间隔外）\n" +
            "  • $x_2 = (2.5, 0),\\, y_2 = +1$：$w \\cdot x_2 + b = 2.5 - 2 = 0.5$；函数间隔 $= (+1) \\times 0.5 = 0.5 \\implies \\xi_2 = 1 - 0.5 = 0.5$（分对但在间隔带内）\n" +
            "  • $x_3 = (3, -1),\\, y_3 = -1$：$w \\cdot x_3 + b = 3 - 2 = 1$；函数间隔 $= (-1) \\times 1 = -1 \\implies \\xi_3 = 1 - (-1) = 2.0$（被误分类！）\n" +
            "  • 正则项 $\\frac{1}{2}\\|w\\|^2 = \\frac{1}{2}(1^2 + 0^2) = 0.5$\n" +
            "  • 总目标函数值 $= 0.5 + 1 \\times (0 + 0.5 + 2.0) = 3.0$。\n\n" +
            "(2) 核函数计算：\n" +
            "  • 内积 $x \\cdot z = 1 \\times 2 + 2 \\times 0 = 2 \\implies K_{\\mathrm{poly}}(x, z) = (2 + 1)^2 = 9$\n" +
            "  • 欧氏距离平方 $\\|x - z\\|^2 = (1 - 2)^2 + (2 - 0)^2 = 1 + 4 = 5$\n" +
            "    $\\implies K_{\\mathrm{rbf}}(x, z) = \\exp(-0.2 \\times 5) = e^{-1} \\approx 0.368$\n" +
            "  • 当 $x = z$ 时，$\\|x - x\\|^2 = 0 \\implies K_{\\mathrm{rbf}}(x, x) = e^0 = 1$。几何意义：RBF 核衡量两样本的局部相似度，范围在 $(0, 1]$，完全相同时相似度取最大值 $1$，距离越远指数衰减趋近 $0$。",
          rubric: [
            { label: "(1) 正确算出 3 个样本的松弛变量 $\\xi_1 = 0$，$\\xi_2 = 0.5$，$\\xi_3 = 2.0$", score: 5 },
            { label: "(1) 正确算出总目标函数值 $0.5 + 2.5 = 3.0$", score: 2 },
            { label: "(2) 正确算出多项式核 $K_{\\mathrm{poly}} = 9$", score: 3 },
            { label: "(2) 正确算出 $\\|x - z\\|^2 = 5$ 及 $K_{\\mathrm{rbf}} = e^{-1} \\approx 0.368$", score: 3 },
            { label: "(2) 正确指出 $K_{\\mathrm{rbf}}(x, x) = 1$ 及局部相似度几何意义", score: 2 }
          ]
        }
      ]
    },

    /* ==================== 第 9 讲 模拟卷 ==================== */
    {
      id: "ml-exam-ch9",
      chapterNum: 9,
      shortTitle: "第9讲 集成学习",
      title: "第9讲 · 集成学习 期末模拟卷",
      choices: [
        {
          stem: "为了使集成学习获得显著优于单个学习器的泛化性能，个体学习器必须满足的核心原则是（  ）。",
          options: {
            A: "越复杂越好、预测结果完全一致",
            B: "「好而不同」（个体有一定准确性，且相互之间存在显著多样性）",
            C: "全部使用线性模型且不采样",
            D: "单个模型准确率必须低于 50%"
          },
          answer: "B",
          explanation: "第 9 讲 PPT 核心名言：个体学习器应「好而不同」——既要有一定准确性（好），错误又不能高度重叠（不同）。"
        },
        {
          stem: "从偏差-方差分解（Bias-Variance Decomposition）的角度看，Bagging（及随机森林）与 Boosting 分别主要致力于降低（  ）。",
          options: {
            A: "Bagging 主要降偏差；Boosting 主要降方差",
            B: "Bagging 主要降方差（抗过拟合）；Boosting 主要降偏差（提升拟合精度）",
            C: "两者都只能降低不可约噪声",
            D: "两者都完全不影响偏差和方差"
          },
          answer: "B",
          explanation: "Bagging 对强而高方差的基学习器（深树）做并行平均降方差；Boosting 对弱而高偏差的学习器（树桩）做串行纠错降偏差。"
        },
        {
          stem: "在 Bagging 的自助采样法（Bootstrap，有放回抽样 $m$ 次）中，当样本总数 $m$ 足够大时，一个样本始终没有被抽中（即成为包外样本 OOB）的概率极限约等于（  ）。",
          options: {
            A: "50.0%",
            B: "63.2%",
            C: "36.8%（即 $\\frac{1}{e}$）",
            D: "10.0%"
          },
          answer: "C",
          explanation: "$\\lim_{m \\to \\infty} \\left(1 - \\frac{1}{m}\\right)^m = \\frac{1}{e} \\approx 0.368$（36.8% 未被抽中做 OOB 验证，63.2% 进入训练集）。"
        },
        {
          stem: "随机森林（Random Forest）相比标准决策树 Bagging，除了对训练样本进行自助采样外，还引入了哪一重关键随机扰动？（  ）",
          options: {
            A: "随机翻转 50% 的样本类别标签",
            B: "在决策树每个节点划分时，先从所有特征中随机抽取一个含 $k$ 个属性的子集，再从中选最优划分特征",
            C: "随机删除测试集特征",
            D: "串行调整样本权重"
          },
          answer: "B",
          explanation: "随机森林 = 样本扰动（Bootstrap）+ 属性扰动（节点随机特征子集，常取 $k = \\sqrt{d}$ 或 $\\log_2 d$），大幅降低树间相关性。"
        },
        {
          stem: "在 AdaBoost 算法每一轮迭代结束更新样本权重时，对本轮「被分类错误」的样本，其权重将如何变化？（  ）",
          options: {
            A: "权重保持不变",
            B: "权重减小，使下一轮忽略它",
            C: "权重增大，迫使下一轮弱学习器重点关注这些难分样本",
            D: "直接从训练集中剔除"
          },
          answer: "C",
          explanation: "AdaBoost 对错分样本乘以 $\\exp(+\\alpha_m)$ 提高权重，对分对样本乘以 $\\exp(-\\alpha_m)$ 降低权重。"
        },
        {
          stem: "与 AdaBoost 通过修改样本权重驱动串行迭代不同，梯度提升决策树（GBDT）中每一棵新加入的树用于拟合的目标是（  ）。",
          options: {
            A: "原始标签的随机排列",
            B: "前面所有树累加模型的「残差」（回归平方损失）或损失函数的负梯度（伪残差）",
            C: "自助采样后的包外样本编号",
            D: "核矩阵的最大特征向量"
          },
          answer: "B",
          explanation: "GBDT 通过让每棵新回归树沿着负梯度方向拟合前序集成的残差/伪残差，逐步逼近真实值。"
        },
        {
          stem: "关于 Stacking（堆叠泛化）集成策略，以下描述正确的是（  ）。",
          options: {
            A: "只允许组合同一种决策树基学习器",
            B: "属于「学习法」结合策略：先训练多个初级学习器，再将其预测结果作为特征输入给次级元学习器（Meta-learner）做最终融合",
            C: "直接对所有初级学习器预测值取简单算术平均",
            D: "直接在原训练集上预测初级输出喂给次级学习器，绝对不会过拟合"
          },
          answer: "B",
          explanation: "Stacking 是典型的两层学习法，且为了防止严重过拟合，必须通过交叉验证（如 $K$ 折 out-of-fold 预测）来生成次级训练集！"
        },
        {
          stem: "关于多样性增强中的「数据样本扰动」（如 Bagging 自助采样），它对以下哪类基学习器最有效，而对另一类效果很有限？（  ）",
          options: {
            A: "对决策树、神经网络等「不稳定基学习器」最有效；对线性模型、SVM、朴素贝叶斯、KNN 等「稳定基学习器」效果有限",
            B: "对 KNN 和线性回归最有效；对决策树完全无效",
            C: "对所有模型效果都完全相同",
            D: "只对无监督 K-means 有效"
          },
          answer: "A",
          explanation: "第 9 讲 PPT（p.61）重点强调：数据样本微变就会让决策树/神经网络结构大变（不稳定），因而采样能带来巨大多样性；稳定学习器变化极小。"
        },
        {
          stem: "在二分类多样性联立表中，若两个分类器 $h_1$ 与 $h_2$ 的预测结果完全一模一样（没有任何分歧样本，即 $b = c = 0$），则它们的「不合度量（Disagreement）」和「Kappa 统计量」分别是（  ）。",
          options: {
            A: "$1$、$0$",
            B: "$0$、$1$",
            C: "$0.5$、$0.5$",
            D: "$1$、$-1$"
          },
          answer: "B",
          explanation: "不合度量 $\\mathrm{dis} = \\frac{b + c}{m} = 0$（毫无多样性）；Kappa 统计量在完全一致时等于 $1$。"
        },
        {
          stem: "在分类任务的三种投票结合策略中，「若某类别得票超过总票数的一半则输出该类，否则拒绝预测」称为（  ）。",
          options: {
            A: "绝对多数投票法（Majority Voting）",
            B: "相对多数投票法（Plurality Voting）",
            C: "加权平均法",
            D: "随机子空间法"
          },
          answer: "A",
          explanation: "绝对多数要求严格过半（超过 50%），否则拒识；相对多数只取得票最高者；加权投票按基学习器权重加总。"
        }
      ],
      fillIns: [
        {
          stem: "集成学习的三大经典范式是并行训练的 ______、串行训练的 ______ 以及两层元学习的 ______。",
          displayAnswer: "Bagging；Boosting；Stacking",
          accepted: ["Bagging Boosting Stacking", "Bagging;Boosting;Stacking", "Bagging；Boosting；Stacking", "bagging boosting stacking"],
          explanation: "Bagging（装袋法）、Boosting（提升法）与 Stacking（堆叠法）构成集成学习三大支柱。"
        },
        {
          stem: "Bagging 每次从含 $m$ 个样本的数据集中「有放回」随机抽取 $m$ 次的采样技术称为 ______（中文或英文）。",
          displayAnswer: "自助采样法（Bootstrap）",
          accepted: ["自助采样", "自助采样法", "Bootstrap", "bootstrap"],
          explanation: "Bootstrap 采样使每个基学习器看到约 63.2% 的不同训练样本，剩余约 36.8% 做包外估计。"
        },
        {
          stem: "在随机森林中，若原始输入特征总数为 $d$，传统推荐在每个节点随机挑选的特征子集大小 $k$ 通常取 ______ 或 $\\log_2 d$。",
          displayAnswer: "$\\sqrt{d}$（sqrt(d)）",
          accepted: ["√d", "sqrt(d)", "d^(1/2)", "根号d"],
          explanation: "sklearn 的 RandomForestClassifier 默认 max_features='sqrt'，即每节点随机选 $\\sqrt{d}$ 个候选特征。"
        },
        {
          stem: "在 AdaBoost 算法中，给定第 $m$ 个弱分类器的加权分类误差率 $e_m$（$e_m < 0.5$），该弱分类器在最终强分类器中的话语权系数 $\\alpha_m =$ ______。",
          displayAnswer: "$\\frac{1}{2}\\ln\\frac{1 - e_m}{e_m}$",
          accepted: ["(1/2)ln((1-e_m)/e_m)", "0.5ln((1-e_m)/e_m)", "1/2*ln((1-e_m)/e_m)", "(1/2) ln((1 - e_m) / e_m)"],
          explanation: "当 $e_m < 0.5$ 时 $\\alpha_m > 0$，且误差率越低 $\\alpha_m$ 越大。"
        },
        {
          stem: "在梯度提升树的基础上，通过引入二阶泰勒展开、树结构复杂度正则项、列采样和并行优化成为表格数据竞赛 SOTA 的著名第三方库是 ______。",
          displayAnswer: "XGBoost",
          accepted: ["XGBoost", "xgboost", "eXtreme Gradient Boosting"],
          explanation: "第 9 讲 PPT 专门介绍了 XGBoost（eXtreme Gradient Boosting）及其安装与核心思想。"
        },
        {
          stem: "在集成学习结合策略中，回归任务最常用简单平均法与加权平均法；PPT 特别指出，加权平均法 ______（填「一定」或「未必一定」）优于简单平均法。",
          displayAnswer: "未必一定",
          accepted: ["未必一定", "未必", "不一定"],
          explanation: "权重参数多时若数据量不足反而容易在估计权重时过拟合，因此加权平均未必总是优于简单平均。"
        },
        {
          stem: "利用 Bagging 采样时天然留下的约 36.8% 未被抽中的样本对基学习器进行无偏泛化评估，称为 ______ 估计（英文缩写 OOB）。",
          displayAnswer: "包外（Out-of-Bag）",
          accepted: ["包外", "包外估计", "Out-of-Bag", "out-of-bag"],
          explanation: "sklearn 中在 RandomForestClassifier 设置 oob_score=True 即可自动计算包外验证分数。"
        },
        {
          stem: "常见增强个体学习器多样性的四大扰动机制为：数据样本扰动、______ 扰动、输出表示扰动和算法参数扰动。",
          displayAnswer: "输入属性（特征）",
          accepted: ["输入属性", "特征", "属性", "输入特征"],
          explanation: "如随机子空间（Random Subspace）就是典型的输入属性扰动；翻转法属于输出表示扰动。"
        },
        {
          stem: "在「输出表示扰动」中，通过随机改变一部分训练样本的类标记来制造不同基学习器的方法称为 ______ 法。",
          displayAnswer: "翻转（Flipping Output）",
          accepted: ["翻转", "翻转法", "Flipping Output"],
          explanation: "第 9 讲 PPT（p.63）：翻转法随机改变部分训练样本类别标签以增强基学习器多样性。"
        },
        {
          stem: "在 sklearn.ensemble 模块中，实现随机森林分类器和梯度提升分类器的类名分别是 ______ 和 ______。",
          displayAnswer: "RandomForestClassifier；GradientBoostingClassifier",
          accepted: ["RandomForestClassifier GradientBoostingClassifier", "RandomForestClassifier;GradientBoostingClassifier", "RandomForestClassifier；GradientBoostingClassifier"],
          explanation: "同时 AdaBoostClassifier 与 StackingClassifier 也均位于 sklearn.ensemble 模块。"
        }
      ],
      codeQuestion: {
        score: 10,
        title: "随机森林（开启 OOB 评估）与 Stacking 两层异质集成代码实现",
        prompt:
          "根据第 9 讲 sklearn.ensemble PPT，补全下方代码中的 5 处空白：构建含 100 棵树且启用包外（OOB）验证的随机森林，并与 KNN、SVM 作为初级学习器、逻辑回归作为次级元学习器共同组建 5 折交叉验证 Stacking 分类器。",
        starterCode:
          "from sklearn.ensemble import ___(1)___, ___(2)___\n" +
          "from sklearn.neighbors import KNeighborsClassifier\n" +
          "from sklearn.svm import SVC\n" +
          "from sklearn.linear_model import LogisticRegression\n\n" +
          "# 1. 开启包外评估（OOB）的随机森林\n" +
          "rf = RandomForestClassifier(n_estimators=100, ___(3)___=True, random_state=42)\n" +
          "rf.fit(X_train, y_train)\n" +
          "print('随机森林 OOB 分数:', rf.___(4)___)\n\n" +
          "# 2. 两层 Stacking 异质集成（用 5 折交叉验证防过拟合）\n" +
          "base_learners = [\n" +
          "    ('rf', RandomForestClassifier(n_estimators=50, random_state=42)),\n" +
          "    ('knn', KNeighborsClassifier(n_neighbors=5)),\n" +
          "    ('svc', SVC(probability=True))\n" +
          "]\n" +
          "stack = StackingClassifier(\n" +
          "    estimators=base_learners,\n" +
          "    ___(5)___=LogisticRegression(),\n" +
          "    cv=5\n" +
          ")\n" +
          "stack.fit(X_train, y_train)\n" +
          "print('Stacking 测试准确率:', stack.score(X_test, y_test))",
        referenceCode:
          "from sklearn.ensemble import RandomForestClassifier, StackingClassifier\n" +
          "from sklearn.neighbors import KNeighborsClassifier\n" +
          "from sklearn.svm import SVC\n" +
          "from sklearn.linear_model import LogisticRegression\n\n" +
          "# 1. 开启包外评估（OOB）的随机森林\n" +
          "rf = RandomForestClassifier(n_estimators=100, oob_score=True, random_state=42)\n" +
          "rf.fit(X_train, y_train)\n" +
          "print('随机森林 OOB 分数:', rf.oob_score_)\n\n" +
          "# 2. 两层 Stacking 异质集成（用 5 折交叉验证防过拟合）\n" +
          "base_learners = [\n" +
          "    ('rf', RandomForestClassifier(n_estimators=50, random_state=42)),\n" +
          "    ('knn', KNeighborsClassifier(n_neighbors=5)),\n" +
          "    ('svc', SVC(probability=True))\n" +
          "]\n" +
          "stack = StackingClassifier(\n" +
          "    estimators=base_learners,\n" +
          "    final_estimator=LogisticRegression(),\n" +
          "    cv=5\n" +
          ")\n" +
          "stack.fit(X_train, y_train)\n" +
          "print('Stacking 测试准确率:', stack.score(X_test, y_test))",
        explanation:
          "考查随机森林启用 OOB 的参数 oob_score=True 与训练后属性 oob_score_，以及 StackingClassifier 指定次级元学习器的核心参数 final_estimator。",
        rubric: [
          { label: "(1) 正确导入 RandomForestClassifier", score: 2 },
          { label: "(2) 正确导入 StackingClassifier", score: 2 },
          { label: "(3) 正确设置参数 oob_score=True", score: 2 },
          { label: "(4) 正确访问训练后属性 oob_score_（注意末尾下划线）", score: 2 },
          { label: "(5) 正确设置次级元学习器参数名 final_estimator", score: 2 }
        ]
      },
      calcQuestions: [
        {
          score: 15,
          title: "AdaBoost 完整一轮迭代计算与强分类器组合",
          prompt:
            "已知 10 个二分类训练样本，第 1 轮初始样本权重均相等（$w_{1,i} = 0.1$，$i = 1, \\ldots, 10$）。\n" +
            "现第 1 个弱分类器 $G_1$ 在这 10 个样本上对其中 8 个分类正确，对第 9、第 10 号共 2 个样本分类错误。\n" +
            "（已知 $\\ln 4 \\approx 1.386$，$e^{0.693} = 2$，$e^{-0.693} = 0.5$）\n\n" +
            "请计算：\n" +
            "(1)（3分）$G_1$ 的加权分类误差率 $e_1$；\n" +
            "(2)（4分）$G_1$ 的话语权权重系数 $\\alpha_1$；\n" +
            "(3)（5分）求出归一化因子 $Z_1$ 及更新后全部 10 个样本的新权值（8 个分对样本与 2 个分错样本各为多少）；\n" +
            "(4)（3分）若第 2 轮弱分类器 $G_2$ 仅对第 1 号样本分类错误（其余 9 个全对），求第 2 轮的加权分类误差率 $e_2$。",
          fullSolution:
            "(1) 第 1 轮加权分类误差率：\n" +
            "  • 分错样本为 #9 和 #10 $\\implies e_1 = 0.1 + 0.1 = 0.2$\n\n" +
            "(2) 基分类器权重 $\\alpha_1$：\n" +
            "  • $\\alpha_1 = \\frac{1}{2}\\ln\\frac{1 - 0.2}{0.2} = \\frac{1}{2}\\ln 4 = \\ln 2 \\approx 0.693$\n\n" +
            "(3) 样本权值更新与归一化：\n" +
            "  • 分对的 8 个样本（$i = 1, \\ldots, 8$）：未归一化权值 $= 0.1 \\times e^{-\\alpha_1} = 0.1 \\times 0.5 = 0.05$\n" +
            "  • 分错的 2 个样本（$i = 9, 10$）：未归一化权值 $= 0.1 \\times e^{+\\alpha_1} = 0.1 \\times 2.0 = 0.20$\n" +
            "  • 归一化因子 $Z_1 = 8 \\times 0.05 + 2 \\times 0.20 = 0.40 + 0.40 = 0.80$\n" +
            "  • 更新后新权值：\n" +
            "    - 分对的 8 个样本（$i = 1, \\ldots, 8$）：$w_{2,i} = \\frac{0.05}{0.80} = \\frac{1}{16} = 0.0625$\n" +
            "    - 分错的 2 个样本（$i = 9, 10$）：$w_{2,9} = w_{2,10} = \\frac{0.20}{0.80} = \\frac{1}{4} = 0.2500$\n" +
            "  （验算：$8 \\times 0.0625 + 2 \\times 0.25 = 0.5 + 0.5 = 1.000\\;\\checkmark$）\n\n" +
            "(4) 第 2 轮加权误差率 $e_2$：\n" +
            "  • 第 2 轮仅错分第 1 号样本（其新权值已降为 $0.0625$），故 $e_2 = w_{2,1} = 0.0625$。",
          rubric: [
            { label: "(1) 正确算出 $e_1 = 0.2$", score: 3 },
            { label: "(2) 正确算出 $\\alpha_1 = \\frac{1}{2}\\ln 4 = \\ln 2 \\approx 0.693$", score: 4 },
            { label: "(3) 正确算出 $Z_1 = 0.80$，分对新权值 $0.0625$、分错新权值 $0.25$", score: 5 },
            { label: "(4) 正确利用新权重算出 $e_2 = 0.0625$（而非 $0.1$！）", score: 3 }
          ]
        },
        {
          score: 15,
          title: "GBDT 回归残差迭代 + 集成多样性度量（不合度量与 $Q$ 统计量）",
          prompt:
            "(1)（8分）已知 4 个回归训练样本：$x = [1, 2, 3, 4]$，真实值 $y = [2, 4, 8, 10]$。使用平方误差损失的梯度提升回归树（学习率 $\\nu = 0.5$，初始模型 $f_0(x) = \\bar{y}$）：\n" +
            "  • 求初始模型 $f_0(x)$ 及第 1 轮残差 $r_1$；\n" +
            "  • 若第 1 棵树 $T_1(x)$ 以 $s = 2.5$ 切分拟合残差 $r_1$（左叶输出左区残差均值，右叶输出右区残差均值），写出更新后的集成预测 $f_1(x) = f_0(x) + 0.5\\,T_1(x)$ 在 4 个点上的预测值，并计算第 1 轮迭代后的新残差 $r_2$。\n" +
            "(2)（7分，PPT 多样性联立表同源）在 $m = 100$ 条测试样本上，两个二分类器 $h_1$ 与 $h_2$ 的预测结果联立表为：\n" +
            "  • 同对 $a = 60$，$h_1$ 对 $h_2$ 错 $b = 20$，$h_1$ 错 $h_2$ 对 $c = 10$，同错 $d = 10$。\n" +
            "  计算两个分类器的不合度量 $\\mathrm{dis} = \\frac{b + c}{m}$ 与 $Q$ 统计量 $Q = \\frac{ad - bc}{ad + bc}$，并判断两者的相关性方向。",
          fullSolution:
            "(1) GBDT 带学习率 $\\nu = 0.5$ 的残差迭代：\n" +
            "  • $f_0(x) = \\frac{2 + 4 + 8 + 10}{4} = \\frac{24}{4} = 6.0$\n" +
            "  • 第 1 轮残差 $r_1 = y - f_0(x) = [-4,\\, -2,\\, +2,\\, +4]$\n" +
            "  • 树 $T_1(x)$ 按 $s = 2.5$ 切分拟合 $r_1$：\n" +
            "    - 左区（$x \\le 2.5$，含 $x = 1, 2$）：$c_1 = \\frac{-4 + (-2)}{2} = -3.0$\n" +
            "    - 右区（$x > 2.5$，含 $x = 3, 4$）：$c_2 = \\frac{+2 + 4}{2} = +3.0$\n" +
            "  • 带学习率更新 $f_1(x) = f_0(x) + 0.5\\,T_1(x)$：\n" +
            "    - $x \\le 2.5$（$x = 1, 2$）：$f_1 = 6.0 + 0.5 \\times (-3.0) = 4.5$\n" +
            "    - $x > 2.5$（$x = 3, 4$）：$f_1 = 6.0 + 0.5 \\times (+3.0) = 7.5$\n" +
            "    故 4 点预测值为 $[4.5,\\, 4.5,\\, 7.5,\\, 7.5]$\n" +
            "  • 新的残差 $r_2 = y - f_1(x) = [-2.5,\\, -0.5,\\, +0.5,\\, +2.5]$。\n\n" +
            "(2) 多样性度量计算（$a = 60,\\, b = 20,\\, c = 10,\\, d = 10,\\, m = 100$）：\n" +
            "  • 不合度量 $\\mathrm{dis} = \\frac{b + c}{m} = \\frac{20 + 10}{100} = 0.30$（表示两模型在 30% 样本上判断不一致）\n" +
            "  • $Q$ 统计量 $Q = \\frac{ad - bc}{ad + bc} = \\frac{60 \\times 10 - 20 \\times 10}{60 \\times 10 + 20 \\times 10} = \\frac{600 - 200}{600 + 200} = \\frac{400}{800} = +0.50$\n" +
            "  • 相关性判断：因为 $Q = +0.50 > 0$（与相关系数同号），说明两个分类器的预测呈正相关（倾向同时分对或同时分错）。",
          rubric: [
            { label: "(1) 正确算出 $f_0 = 6.0$，初始残差 $r_1 = [-4,\\, -2,\\, 2,\\, 4]$", score: 3 },
            { label: "(1) 正确算出树 $T_1$ 输出 $(-3,\\, +3)$，应用学习率 $0.5$ 得 $f_1 = [4.5,\\, 4.5,\\, 7.5,\\, 7.5]$ 及 $r_2 = [-2.5,\\, -0.5,\\, 0.5,\\, 2.5]$", score: 5 },
            { label: "(2) 正确算出不合度量 $\\mathrm{dis} = 0.30$", score: 3 },
            { label: "(2) 正确算出 $Q$ 统计量 $= +0.50$ 并指出呈正相关", score: 4 }
          ]
        }
      ]
    },

    /* ==================== 第 10 讲 模拟卷 ==================== */
    {
      id: "ml-exam-ch10",
      chapterNum: 10,
      shortTitle: "第10讲 无监督学习",
      title: "第10讲 · 无监督学习（聚类与 PCA 降维）期末模拟卷",
      choices: [
        {
          stem: "K-means 聚类算法的核心局限性不包括以下哪一项？（  ）",
          options: {
            A: "必须预先手动指定簇的个数 $K$",
            B: "对初始质心的随机选择非常敏感，容易陷入局部最优",
            C: "能够完美发现非凸环状（如同心圆、月牙形）的任意形状簇并自动剔除噪声点",
            D: "对极端离群点（异常值）较为敏感，因为质心取算术均值"
          },
          answer: "C",
          explanation: "K-means 基于欧氏距离最小化，只能发现凸/球形簇，无法识别同心圆/月牙形非凸簇，也不能剔除噪声点（这是 DBSCAN 的强项！）。"
        },
        {
          stem: "为了克服标准 K-means 初始质心随机性大、易陷局部最优的问题，K-means++（sklearn 默认初始化策略）在选取下一个初始质心时的核心思想是（  ）。",
          options: {
            A: "把所有初始质心都放在坐标原点附近",
            B: "按与「当前已选最近质心的距离平方 $D(x)^2$ 成正比」的概率选取，使初始质心彼此尽可能远离",
            C: "永远选择样本编号前 $K$ 个点",
            D: "先做 PCA 降到 1 维再均匀切分"
          },
          answer: "B",
          explanation: "距离已选质心越远的点被选为新质心的概率越大，大幅提升收敛速度与聚类质量。"
        },
        {
          stem: "在使用「肘部法则（Elbow Method）」选择 K-means 最佳簇数 $K$ 时，随着 $K$ 不断增大，簇内误差平方和（SSE / Inertia）的变化规律是（  ）。",
          options: {
            A: "单调递增，选最大值点",
            B: "单调递减，寻找下降速率骤然变缓的「手肘拐点」作为较优 $K$",
            C: "先升后降，选最高峰",
            D: "始终恒定不变"
          },
          answer: "B",
          explanation: "$K$ 越大 SSE 必然越小（$K = N$ 时 $\\mathrm{SSE} = 0$），但在真实簇数之后继续增大 $K$ 带来的 SSE 收益骤减，形成手肘拐点。"
        },
        {
          stem: "关于基于密度的 DBSCAN 聚类算法，以下表述错误的是（  ）。",
          options: {
            A: "不需要预先指定簇的个数 $K$，而是依赖邻域半径 eps（$R$）和最小点数 MinPoints",
            B: "能够发现任意形状（非凸）的簇，并自动识别出噪声点",
            C: "「密度直达」与「密度可达」关系均满足对称性，而「密度相连」不满足对称性",
            D: "边界点本身不是核心点，但落在至少一个核心点的 $R$ 邻域内"
          },
          answer: "C",
          explanation: "刚好说反了！密度直达与密度可达通常「不对称」（边界点可由核心点直达，但反之不行），只有「密度相连」是对称关系！"
        },
        {
          stem: "关于层次聚类中的 AGNES 与 DIANA 两种经典算法，区别在于（  ）。",
          options: {
            A: "AGNES 是自底向上不断聚合（凝聚），DIANA 是自顶向下不断分裂",
            B: "AGNES 只能做降维，DIANA 只能做分类",
            C: "AGNES 必须先指定 $K$，DIANA 不需要",
            D: "AGNES 是软聚类，DIANA 是硬聚类"
          },
          answer: "A",
          explanation: "AGNES（Agglomerative Nesting）自底向上逐层合并最近簇；DIANA（Divisive Analysis）自顶向下逐层分裂最异质簇。"
        },
        {
          stem: "在无真实类别标签的情况下，使用轮廓系数 $s(i) = \\frac{b(i) - a(i)}{\\max(a(i),\\, b(i))}$ 评估聚类质量。若某样本的 $s(i) < 0$（为负值），说明（  ）。",
          options: {
            A: "该样本聚类效果极佳，完美贴合所在簇中心",
            B: "该样本到同簇内其他点的平均距离 $a(i)$ 大于到最近异簇的平均距离 $b(i)$，说明它很可能被分错了簇",
            C: "计算公式出错，轮廓系数不可能小于 $0$",
            D: "簇数 $K$ 一定设成了 $1$"
          },
          answer: "B",
          explanation: "轮廓系数取值 $[-1, 1]$：接近 $+1$ 最好，接近 $0$ 在两簇边界，负值表明 $a(i) > b(i)$，即离别的簇比离自己簇还近，属于误分！"
        },
        {
          stem: "当拥有外部真实类别标签时，相比普通兰德系数（RI），调整兰德系数（ARI）的核心改进在于（  ）。",
          options: {
            A: "把值域放大到 $[0, 100]$",
            B: "扣除了随机聚类所产生的期望一致性基线，使随机聚类的 ARI 期望值接近 $0$（范围 $[-1, 1]$）",
            C: "不需要真实标签即可计算",
            D: "只能用于 2 簇评估"
          },
          answer: "B",
          explanation: "RI 的缺陷是即使纯随机乱分也能拿到较高分数；ARI 引入期望校正，随机分配得分接近 $0$，完全一致为 $1$。"
        },
        {
          stem: "关于主成分分析（PCA）降维的本质，下列说法正确的是（  ）。",
          options: {
            A: "PCA 是从原始特征中直接删掉若干列，保留原特征不做任何变换（特征选择）",
            B: "PCA 是完全无损的数据压缩，降维后不会丢失任何信息",
            C: "PCA 通过正交线性变换构造全新的两两正交主成分，依次最大化投影后数据的方差（有损特征提取）",
            D: "PCA 必须依赖样本类别标签 $Y$ 才能计算协方差矩阵"
          },
          answer: "C",
          explanation: "PCA 是无监督的有损特征提取方法，通过线性组合构造方差最大的正交主成分坐标轴。"
        },
        {
          stem: "在第 10 讲 PPT 的「基于特征值分解协方差矩阵实现 PCA」算法中，计算样本协方差矩阵时除以 $(n - 1)$ 而不是 $n$，其统计学目的是（  ）。",
          options: {
            A: "避免除以 $0$ 错误",
            B: "得到总体方差与协方差的无偏估计（贝塞尔校正）",
            C: "强制让所有特征值等于 $1$",
            D: "加快 SVD 分解速度"
          },
          answer: "B",
          explanation: "第 10 讲 PPT（p.57）明确强调：方差和协方差除数是 $n - 1$，目的是得到无偏估计。"
        },
        {
          stem: "在 sklearn 的 PCA 实现中，底层默认使用奇异值分解（SVD）而非显式构造特征协方差矩阵 $X^{\\mathrm{T}}X$ 再做特征值分解，主要原因不包括（  ）。",
          options: {
            A: "SVD 无需显式计算高维协方差矩阵 $X^{\\mathrm{T}}X$，在高维特征下更省内存和算力",
            B: "SVD 避免了 $X^{\\mathrm{T}}X$ 平方导致条件数恶化，数值计算更稳定",
            C: "对零均值数据矩阵 $X_c = U\\Sigma V^{\\mathrm{T}}$，右奇异向量矩阵 $V$ 的前 $k$ 列即前 $k$ 个主成分方向",
            D: "SVD 可以使 PCA 自动变成非线性核降维"
          },
          answer: "D",
          explanation: "基于 SVD 的 PCA 在数学上仍是严格的线性正交投影降维，并不会变为非线性降维（非线性需用 KernelPCA / t-SNE 等）。"
        }
      ],
      fillIns: [
        {
          stem: "在 K-means 聚类中，选择簇数 $K$ 的经验上限通常不超过样本总数的平方根，即 $K_{\\max} \\le$ ______。",
          displayAnswer: "$\\sqrt{N}$",
          accepted: ["√N", "sqrt(N)", "N^(1/2)", "根号N"],
          explanation: "第 10 讲 PPT 经验法则：$K_{\\max} \\le \\sqrt{N}$，并结合肘部法则或轮廓系数细选最优 $K$。"
        },
        {
          stem: "每个样本仅严格属于某一个簇（如 K-means）称为 ______ 聚类；每个样本给出属于各个簇的概率分布（如高斯混合模型 GMM）称为 ______ 聚类。",
          displayAnswer: "硬；软",
          accepted: ["硬 软", "硬;软", "硬；软", "硬聚类 软聚类"],
          explanation: "第 10 讲 PPT 明确区分了硬聚类（Hard Clustering）与软聚类（Soft Clustering）。"
        },
        {
          stem: "DBSCAN 算法依据邻域半径 $R$（eps）和最小点数 MinPoints 将所有数据点划分为三类：______、边界点和 ______。",
          displayAnswer: "核心点；噪声点",
          accepted: ["核心点 噪声点", "核心点;噪声点", "核心点；噪声点", "核心点 离群点"],
          explanation: "核心点邻域内点数 $\\ge \\mathrm{MinPoints}$；边界点非核心但在某核心点邻域内；其余皆为噪声点。"
        },
        {
          stem: "在 DBSCAN 的四种密度关系中，同一簇内任意两个点（即便都是边界点）之间必然满足的对称关系是 ______。",
          displayAnswer: "密度相连",
          accepted: ["密度相连", "density-connected"],
          explanation: "若存在某个核心点 $o$ 使得 $p$ 和 $q$ 均由 $o$ 密度可达，则 $p$ 与 $q$ 密度相连，构成同一密度簇。"
        },
        {
          stem: "轮廓系数（Silhouette Coefficient）的定义公式为 $s(i) =$ ______，其取值范围为 ______。",
          displayAnswer: "$\\frac{b(i) - a(i)}{\\max(a(i),\\, b(i))}$；$[-1, 1]$",
          accepted: ["(b(i)-a(i))/max(a(i),b(i)) [-1,1]", "(b-a)/max(a,b) [-1,1]", "(b(i) - a(i)) / max(a(i), b(i))；[-1, 1]"],
          explanation: "$a(i)$ 衡量簇内凝聚度，$b(i)$ 衡量最近异簇分离度，$s(i)$ 越靠近 $+1$ 聚类越理想。"
        },
        {
          stem: "在 PCA 算法的第一步预处理中，为了使协方差矩阵计算正确且主成分轴过数据中心，必须先对每个特征列执行 ______（即每列减去各自均值）。",
          displayAnswer: "零均值化（中心化）",
          accepted: ["零均值化", "中心化", "去均值", "均值归零"],
          explanation: "若未零均值化，直接算 $X^{\\mathrm{T}}X$ 得到的不是协方差矩阵，第一主成分会被均值方向严重拖偏。"
        },
        {
          stem: "PCA 降维选择新坐标轴的核心数学原则是：所选出的 $k$ 个新坐标轴必须两两 ______，且数据投影到这些轴上的 ______ 依次达到最大。",
          displayAnswer: "正交；方差",
          accepted: ["正交 方差", "正交;方差", "正交；方差", "垂直 方差"],
          explanation: "正交消除特征间线性相关性（冗余），最大方差保留最多信息量。"
        },
        {
          stem: "若协方差矩阵 $C$ 的 $d$ 个特征值从大到小排列为 $\\lambda_1 \\ge \\lambda_2 \\ge \\cdots \\ge \\lambda_d$，则保留前 $k$ 个主成分时的累计方差贡献率（保留信息比例）为 ______。",
          displayAnswer: "$\\frac{\\sum_{i=1}^{k} \\lambda_i}{\\sum_{i=1}^{d} \\lambda_i}$",
          accepted: ["∑_{i=1}^k λ_i / ∑_{i=1}^d λ_i", "前k个特征值之和除以所有特征值之和"],
          explanation: "在 sklearn.decomposition.PCA 中，可通过 explained_variance_ratio_ 直接读取各主成分的方差贡献率。"
        },
        {
          stem: "对零均值数据矩阵 $X_c$ 做奇异值分解 $X_c = U\\Sigma V^{\\mathrm{T}}$，若第 $i$ 个奇异值为 $\\sigma_i$，则样本无偏协方差矩阵 $C = \\frac{1}{n - 1}X_c^{\\mathrm{T}}X_c$ 对应的第 $i$ 个特征值 $\\lambda_i =$ ______。",
          displayAnswer: "$\\frac{\\sigma_i^2}{n - 1}$",
          accepted: ["σ_i²/(n-1)", "σ_i^2/(n-1)", "σ_i² / (n - 1)"],
          explanation: "因为 $X_c^{\\mathrm{T}}X_c = V\\Sigma^{\\mathrm{T}}\\Sigma V^{\\mathrm{T}}$，其非零特征值恰好等于奇异值的平方 $\\sigma_i^2$，再除以 $(n - 1)$ 即得协方差特征值。"
        },
        {
          stem: "在 sklearn 中，若希望 PCA 自动选择主成分数量 $k$ 使得累计保留至少 95% 的方差信息，只需在实例化时传入参数 n_components = ______。",
          displayAnswer: "0.95",
          accepted: ["0.95"],
          explanation: "当 PCA 的 n_components 为 $(0, 1)$ 之间的小数时，sklearn 自动选出累计方差贡献率 $\\ge$ 该比例的最小维度 $k$。"
        }
      ],
      codeQuestion: {
        score: 10,
        title: "PCA 降维（保留 95% 方差）+ K-means++ 聚类与轮廓系数评估",
        prompt:
          "补全下方代码中的 5 处空白：先对无标签特征矩阵 $X$ 做标准化，再用 PCA 自动保留 95% 方差进行降维并打印各主成分方差贡献率，随后在降维后特征上运行 $K = 3$ 的 K-means++ 聚类，最后计算内部评估指标轮廓系数。",
        starterCode:
          "from sklearn.preprocessing import StandardScaler\n" +
          "from sklearn.decomposition import ___(1)___\n" +
          "from sklearn.cluster import ___(2)___\n" +
          "from sklearn.metrics import ___(3)___\n\n" +
          "X_scaled = StandardScaler().fit_transform(X)\n\n" +
          "# 1. PCA 自动保留 95% 累计方差\n" +
          "pca = PCA(n_components=0.95)\n" +
          "X_pca = pca.fit_transform(X_scaled)\n" +
          "print('各主成分方差贡献率:', pca.___(4)___)\n\n" +
          "# 2. K-means++ 聚类与轮廓系数评估\n" +
          "km = KMeans(n_clusters=3, init=___(5)___, random_state=42)\n" +
          "labels = km.fit_predict(X_pca)\n" +
          "score = silhouette_score(X_pca, labels)\n" +
          "print(f'K=3 聚类轮廓系数: {score:.4f}')",
        referenceCode:
          "from sklearn.preprocessing import StandardScaler\n" +
          "from sklearn.decomposition import PCA\n" +
          "from sklearn.cluster import KMeans\n" +
          "from sklearn.metrics import silhouette_score\n\n" +
          "X_scaled = StandardScaler().fit_transform(X)\n\n" +
          "# 1. PCA 自动保留 95% 累计方差\n" +
          "pca = PCA(n_components=0.95)\n" +
          "X_pca = pca.fit_transform(X_scaled)\n" +
          "print('各主成分方差贡献率:', pca.explained_variance_ratio_)\n\n" +
          "# 2. K-means++ 聚类与轮廓系数评估\n" +
          "km = KMeans(n_clusters=3, init='k-means++', random_state=42)\n" +
          "labels = km.fit_predict(X_pca)\n" +
          "score = silhouette_score(X_pca, labels)\n" +
          "print(f'K=3 聚类轮廓系数: {score:.4f}')",
        explanation:
          "串联无监督学习两大核心模块：StandardScaler → PCA(n_components=0.95) 降维并查 explained_variance_ratio_ → KMeans(init='k-means++') 聚类 → silhouette_score 无标签内部评估。",
        rubric: [
          { label: "(1) 正确导入 PCA", score: 2 },
          { label: "(2) 正确导入 KMeans", score: 2 },
          { label: "(3) 正确导入 silhouette_score", score: 2 },
          { label: "(4) 正确访问属性 explained_variance_ratio_", score: 2 },
          { label: "(5) 正确设置初始化策略 init='k-means++'", score: 2 }
        ]
      },
      calcQuestions: [
        {
          score: 15,
          title: "K-means 二维聚类迭代 + 轮廓系数与 DBSCAN 点分类判别",
          prompt:
            "已知二维平面上 4 个样本点：$A = (0, 0)$，$B = (0, 2)$，$C = (4, 0)$，$D = (4, 2)$。\n\n" +
            "请计算：\n" +
            "(1)（6分）运行 $K = 2$ 的 K-means 聚类，初始质心取 $\\mu_1^{(0)} = (0, 0)$、$\\mu_2^{(0)} = (0, 2)$。写出第 1 轮簇分配与更新后的新质心 $\\mu_1^{(1)},\\, \\mu_2^{(1)}$，并验证第 2 轮是否收敛（说明最终划分结果）；\n" +
            "(2)（5分）基于最终划分，计算样本 $A = (0, 0)$ 的簇内平均距离 $a(A)$、最近异簇平均距离 $b(A)$ 以及轮廓系数 $s(A)$（已知 $\\sqrt{20} \\approx 4.472$）；\n" +
            "(3)（4分）若对这 4 个点另加一个孤立点 $E = (10, 10)$ 运行 DBSCAN，参数设为 $R = 2.5$，$\\mathrm{MinPoints} = 2$（统计 $R$ 邻域点数包含点自身）。指出 $A, B, C, D, E$ 各自属于核心点、边界点还是噪声点，最终形成几个簇？",
          fullSolution:
            "(1) K-means 迭代（注意初值选在纵向两个点上，将自然分成上下两簇！）：\n" +
            "  • 第 1 轮分配（$\\mu_1 = (0, 0),\\, \\mu_2 = (0, 2)$）：\n" +
            "    - $A(0, 0)$：$d_1 = 0,\\, d_2 = 2 \\implies$ 归 $C_1$\n" +
            "    - $B(0, 2)$：$d_1 = 2,\\, d_2 = 0 \\implies$ 归 $C_2$\n" +
            "    - $C(4, 0)$：$d_1 = 4,\\, d_2 = \\sqrt{20} \\approx 4.47 \\implies$ 归 $C_1$\n" +
            "    - $D(4, 2)$：$d_1 = \\sqrt{20} \\approx 4.47,\\, d_2 = 4 \\implies$ 归 $C_2$\n" +
            "  • 更新质心：\n" +
            "    - $C_1 = \\{A(0, 0),\\, C(4, 0)\\} \\implies \\mu_1^{(1)} = (2, 0)$\n" +
            "    - $C_2 = \\{B(0, 2),\\, D(4, 2)\\} \\implies \\mu_2^{(1)} = (2, 2)$\n" +
            "  • 第 2 轮校验（$\\mu_1 = (2, 0),\\, \\mu_2 = (2, 2)$）：\n" +
            "    $A, C$ 到 $(2, 0)$ 距离均为 $2$、到 $(2, 2)$ 为 $\\sqrt{8} \\approx 2.83 \\implies$ 仍归 $C_1$；$B, D$ 仍归 $C_2$。\n" +
            "    质心不变，算法收敛！（这也直观展示了 K-means 初值敏感导致陷入非最优的横向切分局部最优！）。\n\n" +
            "(2) 样本 $A = (0, 0)$ 的轮廓系数：\n" +
            "  • 同簇 $C_1$ 中另一点为 $C(4, 0)$：$a(A) = d(A, C) = 4.000$\n" +
            "  • 异簇 $C_2 = \\{B(0, 2),\\, D(4, 2)\\}$：$d(A, B) = 2$，$d(A, D) = \\sqrt{16 + 4} = \\sqrt{20} \\approx 4.472$\n" +
            "    $\\implies b(A) = \\frac{2 + 4.472}{2} = 3.236$\n" +
            "  • 轮廓系数 $s(A) = \\frac{b(A) - a(A)}{\\max(a(A),\\, b(A))} = \\frac{3.236 - 4.000}{4.000} = \\frac{-0.764}{4} = -0.191$\n" +
            "  （为负值！轮廓系数精准诊断出了这组初值陷入了较差的局部最优划分！）\n\n" +
            "(3) DBSCAN 点分类（$R = 2.5$，$\\mathrm{MinPoints} = 2$，含自身）：\n" +
            "  • $A(0, 0)$ 的 $2.5$ 邻域含 $\\{A, B\\}$（$d(A, B) = 2 \\le 2.5$，点数 $2 \\ge 2$）$\\implies$ 核心点\n" +
            "  • $B(0, 2)$ 的 $2.5$ 邻域含 $\\{A, B\\}$（点数 $2 \\ge 2$）$\\implies$ 核心点\n" +
            "  • $C(4, 0)$ 的 $2.5$ 邻域含 $\\{C, D\\}$（$d(C, D) = 2 \\le 2.5$，点数 $2 \\ge 2$）$\\implies$ 核心点\n" +
            "  • $D(4, 2)$ 的 $2.5$ 邻域含 $\\{C, D\\}$（点数 $2 \\ge 2$）$\\implies$ 核心点\n" +
            "  • $E(10, 10)$ 距其余各点均 $> 10$，$2.5$ 邻域仅含 $\\{E\\}$（点数 $1 < 2$，且不在任何核心点邻域内）$\\implies$ 噪声点\n" +
            "  • 因为 $d(A, C) = 4 > 2.5$，$\\{A, B\\}$ 与 $\\{C, D\\}$ 不密度相连，最终形成 2 个簇 $\\{A, B\\}$ 与 $\\{C, D\\}$，并自动剔除噪声点 $E$。",
          rubric: [
            { label: "(1) 正确完成 K-means 迭代并得出收敛划分 $C_1 = \\{A, C\\}\\,(\\mu_1 = (2, 0))$，$C_2 = \\{B, D\\}\\,(\\mu_2 = (2, 2))$", score: 6 },
            { label: "(2) 正确算出 $a(A) = 4$，$b(A) \\approx 3.236$ 及 $s(A) \\approx -0.191$（负值）", score: 5 },
            { label: "(3) 正确判定 $A, B, C, D$ 为核心点、$E$ 为噪声点，最终得 2 个簇 $\\{A, B\\}$ 和 $\\{C, D\\}$", score: 4 }
          ]
        },
        {
          score: 15,
          title: "PCA 主成分分析完整手算（零均值、无偏协方差、特征分解与投影）",
          prompt:
            "已知 4 个二维原始样本构成的数据矩阵 $X_{\\mathrm{raw}}$（每行一个样本，$n = 4$）：\n" +
            "  $x_1 = (1, 2)$，$x_2 = (2, 1)$，$x_3 = (4, 5)$，$x_4 = (5, 4)$\n\n" +
            "请完成以下 PCA 降维计算：\n" +
            "(1)（4分）计算两列特征均值并写出零均值化（中心化）后的数据矩阵 $X_c$；\n" +
            "(2)（4分）按无偏估计公式 $C = \\frac{1}{n - 1}X_c^{\\mathrm{T}}X_c$ 计算 $2 \\times 2$ 协方差矩阵 $C$；\n" +
            "(3)（7分）求 $C$ 的两个特征值 $\\lambda_1, \\lambda_2$ 及对应的单位特征向量 $v_1, v_2$；计算将样本降维至 $k = 1$ 维后的投影坐标 $Y = X_c v_1$ 以及第 1 主成分的方差贡献率。",
          fullSolution:
            "(1) 零均值化（中心化）：\n" +
            "  • 第 1 列均值 $\\mu_1 = \\frac{1 + 2 + 4 + 5}{4} = 3$\n" +
            "  • 第 2 列均值 $\\mu_2 = \\frac{2 + 1 + 5 + 4}{4} = 3$\n" +
            "  • 每行减去 $(3, 3)$ 得中心化矩阵 $X_c$：\n" +
            "$$X_c = \\begin{bmatrix} -2 & -1 \\\\ -1 & -2 \\\\ 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$$\n" +
            "    （即 $x_{1,c} = (-2, -1)$，$x_{2,c} = (-1, -2)$，$x_{3,c} = (+1, +2)$，$x_{4,c} = (+2, +1)$）\n\n" +
            "(2) 无偏样本协方差矩阵（$n - 1 = 3$）：\n" +
            "  • $\\sum x_{c1}^2 = 4 + 1 + 1 + 4 = 10$\n" +
            "  • $\\sum x_{c2}^2 = 1 + 4 + 4 + 1 = 10$\n" +
            "  • $\\sum x_{c1} x_{c2} = (-2)(-1) + (-1)(-2) + (1)(2) + (2)(1) = 2 + 2 + 2 + 2 = 8$\n" +
            "  • 协方差矩阵：\n" +
            "$$C = \\frac{1}{3}\\begin{bmatrix} 10 & 8 \\\\ 8 & 10 \\end{bmatrix}$$\n\n" +
            "(3) 特征值分解、方差贡献率与一维投影：\n" +
            "  • 特征方程：\n" +
            "$$\\begin{vmatrix} \\frac{10}{3} - \\lambda & \\frac{8}{3} \\\\ \\frac{8}{3} & \\frac{10}{3} - \\lambda \\end{vmatrix} = \\left(\\frac{10}{3} - \\lambda\\right)^2 - \\left(\\frac{8}{3}\\right)^2 = 0 \\implies \\frac{10}{3} - \\lambda = \\pm\\frac{8}{3}$$\n" +
            "    解得：$\\lambda_1 = \\frac{18}{3} = 6$，$\\lambda_2 = \\frac{2}{3} \\approx 0.667$\n" +
            "  • 第 1 主成分方差贡献率 $= \\frac{\\lambda_1}{\\lambda_1 + \\lambda_2} = \\frac{6}{6 + \\frac{2}{3}} = \\frac{18}{20} = 90.0\\%$！\n" +
            "  • 对应 $\\lambda_1 = 6$ 解 $(C - 6I)v = 0$：\n" +
            "    $-\\frac{8}{3}v_1 + \\frac{8}{3}v_2 = 0 \\implies v_1 = v_2$，单位化得 $v_1 = \\left(\\frac{1}{\\sqrt{2}},\\, \\frac{1}{\\sqrt{2}}\\right)^{\\mathrm{T}}$（$\\approx (0.707,\\, 0.707)^{\\mathrm{T}}$）\n" +
            "  • 对应 $\\lambda_2 = \\frac{2}{3}$ 得正交单位特征向量 $v_2 = \\left(\\frac{1}{\\sqrt{2}},\\, -\\frac{1}{\\sqrt{2}}\\right)^{\\mathrm{T}}$\n" +
            "  • 降维至 $k = 1$ 维的投影坐标 $Y = X_c v_1$：\n" +
            "    - $y_1 = \\frac{-2 - 1}{\\sqrt{2}} = -\\frac{3}{\\sqrt{2}} \\approx -2.121$\n" +
            "    - $y_2 = \\frac{-1 - 2}{\\sqrt{2}} = -\\frac{3}{\\sqrt{2}} \\approx -2.121$\n" +
            "    - $y_3 = \\frac{+1 + 2}{\\sqrt{2}} = +\\frac{3}{\\sqrt{2}} \\approx +2.121$\n" +
            "    - $y_4 = \\frac{+2 + 1}{\\sqrt{2}} = +\\frac{3}{\\sqrt{2}} \\approx +2.121$\n" +
            "  （验算：一维投影样本无偏方差 $= \\frac{4 \\times \\frac{9}{2}}{3} = \\frac{18}{3} = 6 = \\lambda_1$，完美吻合！）",
          rubric: [
            { label: "(1) 正确算出均值 $(3, 3)$ 与中心化矩阵 $X_c = \\begin{bmatrix} -2 & -1 \\\\ -1 & -2 \\\\ 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$", score: 4 },
            { label: "(2) 正确除以 $n - 1 = 3$ 算出无偏协方差矩阵 $C = \\frac{1}{3}\\begin{bmatrix} 10 & 8 \\\\ 8 & 10 \\end{bmatrix}$", score: 4 },
            { label: "(3) 正确解出特征值 $\\lambda_1 = 6$，$\\lambda_2 = \\frac{2}{3}$ 及方差贡献率 $90.0\\%$", score: 3 },
            { label: "(3) 正确求出单位主成分方向 $v_1 = \\left(\\frac{1}{\\sqrt{2}},\\, \\frac{1}{\\sqrt{2}}\\right)^{\\mathrm{T}}$ 并算出投影 $\\left[-\\frac{3}{\\sqrt{2}},\\, -\\frac{3}{\\sqrt{2}},\\, +\\frac{3}{\\sqrt{2}},\\, +\\frac{3}{\\sqrt{2}}\\right]$", score: 4 }
          ]
        }
      ]
    }
  ];
})(window);
