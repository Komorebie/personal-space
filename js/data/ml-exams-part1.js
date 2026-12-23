(function (global) {
  /**
   * 机器学习分章模拟卷（第 1 ~ 3 讲）
   * 严格按期末考试题型配分：选择题 10×3=30分 + 填空题 10×3=30分 + 代码题 10分 + 计算题 2×15=30分 = 100分
   */
  global.ML_MOCK_EXAMS_PART1 = [
    /* ==================== 第 1 讲 模拟卷 ==================== */
    {
      id: "ml-exam-ch1",
      chapterNum: 1,
      shortTitle: "第1讲 机器学习概述",
      title: "第1讲 · 机器学习概述 期末模拟卷",
      choices: [
        {
          stem: "与传统经典编程范式相比，机器学习范式的输入与输出关系是（  ）。",
          options: {
            A: "输入：规则 + 数据 → 输出：答案",
            B: "输入：数据 + 答案 → 输出：规则（模型）",
            C: "输入：规则 + 答案 → 输出：数据",
            D: "输入：超参数 + 规则 → 输出：特征矩阵"
          },
          answer: "B",
          explanation: "经典编程由人工写死规则并输入数据得出答案；机器学习则向计算机输入历史数据与对应答案（标签），由算法自动学出映射规则（模型）。"
        },
        {
          stem: "下列关于人工智能（AI）、机器学习（ML）与深度学习（DL）包含关系的表述，正确的是（  ）。",
          options: {
            A: "$\\mathrm{DL} \\supset \\mathrm{ML} \\supset \\mathrm{AI}$",
            B: "$\\mathrm{ML} \\supset \\mathrm{AI} \\supset \\mathrm{DL}$",
            C: "$\\mathrm{AI} \\supset \\mathrm{ML} \\supset \\mathrm{DL}$",
            D: "AI 与 DL 并列，共同包含于 ML"
          },
          answer: "C",
          explanation: "人工智能是最宏大的领域，机器学习是实现人工智能的核心方法，深度学习则是机器学习中基于深层神经网络的强大分支。"
        },
        {
          stem: "以下实际应用中，属于「无监督学习」任务的是（  ）。",
          options: {
            A: "根据历史房屋面积和地段预测房价",
            B: "根据带标注的邮件库判断新邮件是否为垃圾邮件",
            C: "在无任何预先类别标签的情况下，依据消费行为自动发现客户群体结构",
            D: "AlphaGo 通过自我对弈根据胜负奖励学习落子策略"
          },
          answer: "C",
          explanation: "A 为监督回归，B 为监督分类，D 为强化学习；C 无标签自动分群，属于无监督聚类。"
        },
        {
          stem: "在鸢尾花（Iris）数据集划分中，调用 train_test_split 时设置 stratify=y 的核心作用是（  ）。",
          options: {
            A: "对特征矩阵自动执行 Z-score 标准化",
            B: "确保训练集与测试集中各类别的样本比例与原数据集保持一致",
            C: "将随机种子固定，使每次划分结果完全相同",
            D: "剔除特征中的极端异常值"
          },
          answer: "B",
          explanation: "stratify=y 启动分层抽样，保证划分后各类别占比一致；固定划分结果依靠 random_state 参数。"
        },
        {
          stem: "关于数据预处理中的标准化（Standardization）与归一化（Min-Max Scaling），下列说法错误的是（  ）。",
          options: {
            A: "Z-score 标准化后，特征均值为 $0$、标准差为 $1$",
            B: "Min-Max 归一化通常将数据线性压缩到 $[0, 1]$ 区间",
            C: "Min-Max 归一化对数据中的极端异常值（outliers）非常鲁棒",
            D: "对基于距离的算法（如 KNN），特征缩放能防止大尺度特征主导距离计算"
          },
          answer: "C",
          explanation: "Min-Max 归一化依赖最大值和最小值，一旦出现极大/极小异常值，会把正常数据严重挤压到狭窄区间，因此对异常值非常敏感。"
        },
        {
          stem: "在机器学习项目中，为避免「数据泄露（Data Leakage）」，使用 StandardScaler 对训练/测试集进行缩放的正确做法是（  ）。",
          options: {
            A: "先对完整数据集 $X$ 调用 fit_transform，再划分训练集和测试集",
            B: "先划分数据，对 X_train 调用 fit_transform，再对 X_test 调用 transform",
            C: "先划分数据，对 X_train 和 X_test 分别独立调用 fit_transform",
            D: "仅对 X_test 调用 fit_transform，X_train 保持原始数值"
          },
          answer: "B",
          explanation: "只能用训练集统计均值与标准差（fit_transform），再将该变换原样应用于测试集（transform），防止测试集分布信息泄露。"
        },
        {
          stem: "下列变量中，属于「模型参数（Parameters）」而非「超参数（Hyperparameters）」的是（  ）。",
          options: {
            A: "KNN 算法中的近邻数 $K$",
            B: "决策树允许的最大深度 max_depth",
            C: "线性回归在训练结束后学得的权重 $w$ 与截距 $b$",
            D: "交叉验证的折数 cv"
          },
          answer: "C",
          explanation: "模型参数是训练过程中由算法从数据自动学习得到的（如权重和偏置）；$K$、max_depth、cv 均为训练前人为设定的超参数。"
        },
        {
          stem: "关于「验证集（Validation Set）」与「测试集（Testing Set）」的分工，正确的是（  ）。",
          options: {
            A: "应反复利用测试集性能来挑选模型和微调超参数",
            B: "验证集用于模型选择与超参数调优，测试集仅用于最终客观评估泛化能力",
            C: "验证集直接参与权重梯度的反向更新",
            D: "只要训练集准确率达到 100%，就不需要测试集"
          },
          answer: "B",
          explanation: "测试集相当于期末考试，绝对不能用来调参或选模型，否则会污染评估；模型选择和调参应在验证集或交叉验证中完成。"
        },
        {
          stem: "在一个罕见病筛查任务中，阳性患病率仅占 1%，阴性健康人占 99%。若一个愚蠢的模型将所有人一律预测为「阴性」，其准确率高达 99% 但毫无医疗价值。这对应 PPT 中提到的哪类常见陷阱？（  ）",
          options: {
            A: "数据泄露",
            B: "维度灾难",
            C: "不合适的评估指标",
            D: "混淆相关性与因果性"
          },
          answer: "C",
          explanation: "在极度类别不平衡场景下，单纯使用准确率（Accuracy）会产生严重误导，需结合召回率、精确率、$F_1$ 等更贴合业务目标的指标。"
        },
        {
          stem: "「没有免费午餐定理（No Free Lunch Theorem, NFL）」告诉我们（  ）。",
          options: {
            A: "深度学习在所有表格和小样本任务上都严格优于传统算法",
            B: "不存在一种在所有可能问题上都绝对最优的万能算法",
            C: "只要免费获取更多算力，特征工程就不再重要",
            D: "模型参数越多，泛化误差一定越小"
          },
          answer: "B",
          explanation: "NFL 定理指出：在所有可能的问题空间上平均而言，任何算法期望性能相同，没有放之四海而皆准的万能算法，必须结合具体问题和数据特性选型。"
        }
      ],
      fillIns: [
        {
          stem: "在「万物皆矩阵」的表示下，经典的鸢尾花（Iris）数据集特征矩阵 $X$ 的维度为 ______（填写行数×列数）。",
          displayAnswer: "$150 \\times 4$",
          accepted: ["150×4", "150*4", "150x4", "(150,4)", "(150, 4)"],
          explanation: "鸢尾花数据集共有 150 个样本（3 类各 50 条），每个样本包含花萼长/宽、花瓣长/宽共 4 个特征。"
        },
        {
          stem: "机器学习的四大核心范式是监督学习、无监督学习、______ 和强化学习。",
          displayAnswer: "半监督学习",
          accepted: ["半监督学习", "半监督", "semi-supervised learning"],
          explanation: "半监督学习利用少量有标签样本和大量无标签样本协同训练，能显著降低人工标注成本。"
        },
        {
          stem: "监督学习按输出目标类型可分为两类：预测离散类别的称为分类，预测连续数值的称为 ______。",
          displayAnswer: "回归",
          accepted: ["回归", "回归任务", "regression"],
          explanation: "分类输出离散标签，回归输出连续实数（如房价、股票价格、气温）。"
        },
        {
          stem: "在 train_test_split 函数中，为了保证实验结果在不同机器和不同时间运行时的可复现性，需设置 ______ 参数为固定整数。",
          displayAnswer: "random_state",
          accepted: ["random_state", "随机种子"],
          explanation: "固定 random_state（如 42）可确保伪随机划分结果每次完全一致。"
        },
        {
          stem: "模型在从未见过的新数据上准确预测的能力，称为模型的 ______ 能力。",
          displayAnswer: "泛化",
          accepted: ["泛化", "泛化能力", "generalization"],
          explanation: "机器学习的核心追求不是死记训练集，而是提升对未见样本的泛化能力。"
        },
        {
          stem: "标准化（Z-score 规范化）的计算公式为 $x' =$ ______（用 $x$、均值 $\\mu$、标准差 $\\sigma$ 表示）。",
          displayAnswer: "$\\frac{x - \\mu}{\\sigma}$",
          accepted: ["(x-μ)/σ", "(x - μ) / σ", "(x-u)/σ", "(x-mean)/std"],
          explanation: "减去均值再除以标准差，使变换后数据均值为 $0$、标准差为 $1$。"
        },
        {
          stem: "在自动超参数调优中，通过穷举参数网格所有组合并结合交叉验证寻找最优超参数的常用 sklearn 工具是 ______。",
          displayAnswer: "GridSearchCV",
          accepted: ["GridSearchCV", "网格搜索", "gridsearchcv"],
          explanation: "GridSearchCV 会在指定参数网格上执行 $K$ 折交叉验证，自动选出最优超参数组合。"
        },
        {
          stem: "「若两个模型在测试集上性能相当，应优先选择结构更简单的那一个」，这一经典哲学原则被称为 ______。",
          displayAnswer: "奥卡姆剃刀原则",
          accepted: ["奥卡姆剃刀", "奥卡姆剃刀原则", "奥卡姆剃刀原理", "occam's razor"],
          explanation: "奥卡姆剃刀（如无必要，勿增实体）鼓励在保持性能的同时降低模型复杂度，减少过拟合风险。"
        },
        {
          stem: "PPT 强调了数据与算法关系的经典名言：______ 决定了机器学习的上限，而模型和算法只是逼近这个上限而已。",
          displayAnswer: "数据和特征",
          accepted: ["数据和特征", "数据与特征", "特征和数据", "数据"],
          explanation: "Garbage in, garbage out——高质量的数据清洗与特征工程往往比单纯换模型更关键。"
        },
        {
          stem: "在 sklearn 中，训练模型统一调用 ______ 方法，对新样本执行预测统一调用 predict 方法。",
          displayAnswer: "fit",
          accepted: ["fit", "fit()"],
          explanation: "scikit-learn 的估计器（Estimator）遵循统一的 fit / predict / score 接口规范。"
        }
      ],
      codeQuestion: {
        score: 10,
        title: "鸢尾花分类标准流程与 GridSearchCV 调优代码补全",
        prompt:
          "根据第 1 讲鸢尾花实战 PPT，请补全下方代码中的 5 处空白 `___(1)___` ~ `___(5)___`，要求：按 8:2 分层划分训练/测试集（随机种子 42），避免数据泄露地完成 Z-score 标准化，利用 5 折网格搜索挑选 KNN 最优超参数并在测试集评估准确率。",
        starterCode:
          "from sklearn.datasets import load_iris\n" +
          "from sklearn.model_selection import train_test_split, ___(1)___\n" +
          "from sklearn.preprocessing import StandardScaler\n" +
          "from sklearn.neighbors import KNeighborsClassifier\n" +
          "from sklearn.metrics import accuracy_score\n\n" +
          "X, y = load_iris(return_X_y=True)\n" +
          "X_train, X_test, y_train, y_test = train_test_split(\n" +
          "    X, y, test_size=0.2, ___(2)___, random_state=42\n" +
          ")\n\n" +
          "scaler = StandardScaler()\n" +
          "X_train_s = scaler.___(3)___(X_train)\n" +
          "X_test_s  = scaler.___(4)___(X_test)\n\n" +
          "param_grid = {'n_neighbors': [3, 5, 7, 9]}\n" +
          "grid = GridSearchCV(KNeighborsClassifier(), param_grid, cv=5)\n" +
          "grid.fit(X_train_s, y_train)\n\n" +
          "y_pred = grid.best_estimator_.predict(X_test_s)\n" +
          "print('最优超参数:', grid.best_params_)\n" +
          "print('测试集准确率:', ___(5)___(y_test, y_pred))",
        referenceCode:
          "from sklearn.datasets import load_iris\n" +
          "from sklearn.model_selection import train_test_split, GridSearchCV\n" +
          "from sklearn.preprocessing import StandardScaler\n" +
          "from sklearn.neighbors import KNeighborsClassifier\n" +
          "from sklearn.metrics import accuracy_score\n\n" +
          "X, y = load_iris(return_X_y=True)\n" +
          "X_train, X_test, y_train, y_test = train_test_split(\n" +
          "    X, y, test_size=0.2, stratify=y, random_state=42\n" +
          ")\n\n" +
          "scaler = StandardScaler()\n" +
          "X_train_s = scaler.fit_transform(X_train)\n" +
          "X_test_s  = scaler.transform(X_test)\n\n" +
          "param_grid = {'n_neighbors': [3, 5, 7, 9]}\n" +
          "grid = GridSearchCV(KNeighborsClassifier(), param_grid, cv=5)\n" +
          "grid.fit(X_train_s, y_train)\n\n" +
          "y_pred = grid.best_estimator_.predict(X_test_s)\n" +
          "print('最优超参数:', grid.best_params_)\n" +
          "print('测试集准确率:', accuracy_score(y_test, y_pred))",
        explanation:
          "这 5 处覆盖第 1 讲全部核心编码考点：网格搜索类导入、分层抽样参数、无数据泄露标准化（训练集 fit_transform、测试集仅 transform）以及最终准确率评估函数调用。",
        rubric: [
          { label: "(1) 正确填入 GridSearchCV", score: 2 },
          { label: "(2) 正确填入 stratify=y（分层抽样）", score: 2 },
          { label: "(3) 训练集正确调用 fit_transform", score: 2 },
          { label: "(4) 测试集正确仅调用 transform（不重新 fit，防止数据泄露）", score: 2 },
          { label: "(5) 正确调用 accuracy_score 计算测试集准确率", score: 2 }
        ]
      },
      calcQuestions: [
        {
          score: 15,
          title: "特征缩放计算与防数据泄露实战",
          prompt:
            "某数据集只有一个特征「年龄」，划分后：\n" +
            "• 训练集 4 个样本为 X_train $= [20, 30, 40, 50]$\n" +
            "• 测试集 2 个样本为 X_test $= [35, 65]$\n" +
            "（标准差按 sklearn StandardScaler 默认的总体标准差 $\\sigma = \\sqrt{\\frac{1}{N}\\sum_{i=1}^{N}(x_i - \\mu)^2}$ 计算，已知 $\\sqrt{125} \\approx 11.18$）\n\n" +
            "请计算：\n" +
            "(1)（5分）训练集 X_train 的均值 $\\mu$、标准差 $\\sigma$，以及 X_train 经 Z-score 标准化后的结果；\n" +
            "(2)（5分）严格遵循「防止数据泄露」原则，写出测试集 X_test 经同一个 StandardScaler 变换后的结果；\n" +
            "(3)（5分）若改用 Min-Max 归一化（按训练集最小/最大值映射到 $[0, 1]$），分别求出 X_train 和 X_test 的变换结果，并解释为何测试集样本 $65$ 的归一化值会超过 $1$。",
          fullSolution:
            "(1) 训练集 Z-score 标准化：\n" +
            "  • 均值 $\\mu_{\\mathrm{train}} = \\frac{20 + 30 + 40 + 50}{4} = 35$\n" +
            "  • 总体方差 $\\sigma_{\\mathrm{train}}^2 = \\frac{(-15)^2 + (-5)^2 + 5^2 + 15^2}{4} = \\frac{225 + 25 + 25 + 225}{4} = 125$\n" +
            "  • 标准差 $\\sigma_{\\mathrm{train}} = \\sqrt{125} \\approx 11.18$\n" +
            "  • X_train_scaled $= \\left[\\frac{20 - 35}{11.18},\\, \\frac{30 - 35}{11.18},\\, \\frac{40 - 35}{11.18},\\, \\frac{50 - 35}{11.18}\\right] \\approx [-1.34,\\, -0.45,\\, +0.45,\\, +1.34]$\n\n" +
            "(2) 测试集防泄露 Z-score 变换（必须沿用训练集的 $\\mu = 35,\\, \\sigma = 11.18$！）：\n" +
            "  • $x = 35 \\to \\frac{35 - 35}{11.18} = 0.00$\n" +
            "  • $x = 65 \\to \\frac{65 - 35}{11.18} = \\frac{30}{11.18} \\approx +2.68$\n" +
            "  即 X_test_scaled $\\approx [0.00,\\, 2.68]$。\n\n" +
            "(3) Min-Max 归一化（使用训练集的 $x_{\\min} = 20,\\, x_{\\max} = 50$，极差 $= 30$）：\n" +
            "  • X_train_norm $= \\left[\\frac{20 - 20}{30},\\, \\frac{30 - 20}{30},\\, \\frac{40 - 20}{30},\\, \\frac{50 - 20}{30}\\right] = [0.00,\\, 0.33,\\, 0.67,\\, 1.00]$\n" +
            "  • X_test_norm $= \\left[\\frac{35 - 20}{30},\\, \\frac{65 - 20}{30}\\right] = [0.50,\\, 1.50]$\n" +
            "  • 原因说明：为了不泄露测试集信息，MinMaxScaler 只能记录训练集的极值 $[20, 50]$，当未见测试样本 $65$ 超出训练区间上限 $50$ 时，其归一化结果就会自然大于 $1$（这在工程上完全正常）。",
          rubric: [
            { label: "正确算出训练集均值 $35$ 与总体标准差 $\\sqrt{125} \\approx 11.18$", score: 3 },
            { label: "正确算出训练集标准化结果 $[-1.34,\\, -0.45,\\, 0.45,\\, 1.34]$", score: 2 },
            { label: "测试集正确沿用训练集 $\\mu, \\sigma$ 算出 $[0.00,\\, 2.68]$（未重新用测试集统计）", score: 5 },
            { label: "正确算出训练集与测试集 Min-Max 结果 $[0,\\, 0.33,\\, 0.67,\\, 1]$ 与 $[0.5,\\, 1.5]$", score: 3 },
            { label: "清晰解释测试集超过 $1$ 的原因是沿用训练集极值且样本超界", score: 2 }
          ]
        },
        {
          score: 15,
          title: "分层抽样数量计算与不平衡数据评估指标陷阱分析",
          prompt:
            "某医疗机构收集了 1000 名体检者数据用于疾病分类，其中 A 类（健康）950 人、B 类（患病）50 人。\n\n" +
            "请回答并计算：\n" +
            "(1)（5分）若按 test_size=0.2 执行分层抽样（stratify=y），划分后的训练集与测试集中，A 类和 B 类各有多少人？\n" +
            "(2)（5分）假设模型 $M_1$ 在该 200 人的测试集上预测结果如下：将全部 190 名健康人预测为健康，将 10 名患病者中的 2 人预测为患病、8 人漏诊为健康。计算 $M_1$ 的准确率（Accuracy）与患病类查全率（召回率 $\\mathrm{Recall} = \\frac{\\mathrm{TP}}{\\mathrm{TP} + \\mathrm{FN}}$）。\n" +
            "(3)（5分）假设「偷懒模型」$M_2$ 将全部 200 人都预测为健康，分别计算 $M_2$ 的准确率与患病类召回率，并结合第 1 讲 PPT 说明为何在此任务中仅看准确率会掉入陷阱。",
          fullSolution:
            "(1) 分层抽样（8:2 保持 95% : 5% 比例）：\n" +
            "  • 训练集（共 800 人）：A 类（健康）$= 950 \\times 0.8 = 760$ 人；B 类（患病）$= 50 \\times 0.8 = 40$ 人。\n" +
            "  • 测试集（共 200 人）：A 类（健康）$= 950 \\times 0.2 = 190$ 人；B 类（患病）$= 50 \\times 0.2 = 10$ 人。\n\n" +
            "(2) 模型 $M_1$ 评估（以患病为正类）：\n" +
            "  • $\\mathrm{TP} = 2$，$\\mathrm{FN} = 8$，$\\mathrm{TN} = 190$，$\\mathrm{FP} = 0$\n" +
            "  • $\\mathrm{Accuracy} = \\frac{\\mathrm{TP} + \\mathrm{TN}}{200} = \\frac{2 + 190}{200} = \\frac{192}{200} = 96.0\\%$\n" +
            "  • $\\mathrm{Recall} = \\frac{\\mathrm{TP}}{\\mathrm{TP} + \\mathrm{FN}} = \\frac{2}{2 + 8} = 20.0\\%$\n\n" +
            "(3) 偷懒模型 $M_2$（全预测健康）：\n" +
            "  • $\\mathrm{TP} = 0$，$\\mathrm{FN} = 10$，$\\mathrm{TN} = 190$，$\\mathrm{FP} = 0$\n" +
            "  • $\\mathrm{Accuracy} = \\frac{190}{200} = 95.0\\%$，$\\mathrm{Recall} = \\frac{0}{10} = 0\\%$\n" +
            "  • 陷阱说明：由于正负样本极度不平衡（19:1），完全没有诊断能力的模型 $M_2$ 仅靠盲猜多数类就能拿到 95% 的高准确率，却把所有患者全部漏诊（召回率为 $0$）。这正是「不合适的评估指标」陷阱：医疗诊断更重视不漏诊，应重点考察召回率、$F_1$、AUC 等指标。",
          rubric: [
            { label: "正确算出分层划分人数：训练 $(760, 40)$、测试 $(190, 10)$", score: 5 },
            { label: "正确算出 $M_1$ 准确率 $96.0\\%$ 与召回率 $20.0\\%$", score: 5 },
            { label: "正确算出 $M_2$ 准确率 $95.0\\%$ 与召回率 $0\\%$", score: 3 },
            { label: "准确指出类别不平衡导致准确率失效的陷阱本质", score: 2 }
          ]
        }
      ]
    },

    /* ==================== 第 2 讲 模拟卷 ==================== */
    {
      id: "ml-exam-ch2",
      chapterNum: 2,
      shortTitle: "第2讲 K近邻法",
      title: "第2讲 · K近邻法（KNN）期末模拟卷",
      choices: [
        {
          stem: "$K$ 近邻算法（KNN）的核心三要素是（  ）。",
          options: {
            A: "损失函数、学习率、正则化项",
            B: "距离度量、$K$ 值选择、分类决策规则",
            C: "信息增益、树剪枝、特征随机采样",
            D: "先验概率、似然函数、平滑系数"
          },
          answer: "B",
          explanation: "KNN 模型由距离度量、$K$ 值的选择以及分类决策规则（如多数表决）三个基本要素完全决定。"
        },
        {
          stem: "关于闵可夫斯基距离（Minkowski Distance）$L_p$，当 $p$ 分别取 $1$、$2$、$\\infty$ 时，依次对应（  ）。",
          options: {
            A: "欧氏距离、曼哈顿距离、余弦距离",
            B: "曼哈顿距离、欧氏距离、切比雪夫距离",
            C: "切比雪夫距离、欧氏距离、曼哈顿距离",
            D: "马氏距离、欧氏距离、汉明距离"
          },
          answer: "B",
          explanation: "$p = 1$ 为曼哈顿距离（各维差绝对值之和），$p = 2$ 为欧氏距离，$p \\to \\infty$ 为切比雪夫距离（各维差绝对值的最大值）。"
        },
        {
          stem: "在 KNN 分类中，若选择的 $K$ 值过小（例如 $K = 1$），模型通常会出现什么现象？（  ）",
          options: {
            A: "近似误差增大、估计误差减小，容易欠拟合",
            B: "近似误差减小、估计误差增大，对噪声敏感且容易过拟合",
            C: "决策边界变得极其平滑，所有样本都会被判为多数类",
            D: "训练时间会成倍暴增"
          },
          answer: "B",
          explanation: "$K$ 越小意味着只参考极少数近邻，训练误差（近似误差）小但方差（估计误差）大，噪声点会直接扭曲决策边界，导致过拟合。"
        },
        {
          stem: "极端情况下，若在含 $N$ 个训练样本的二分类任务中直接令 $K = N$（使用等权多数表决），则对于任意测试样本，KNN 的预测结果是（  ）。",
          options: {
            A: "距离它最近的那个样本的类别",
            B: "永远预测训练集中样本数量最多的那个类别",
            C: "随机输出一个类别",
            D: "计算速度会降为 $O(\\log N)$"
          },
          answer: "B",
          explanation: "当 $K = N$ 时，无论测试点在哪，它的 $N$ 个近邻都是全体训练集，等权投票永远输出训练集的全局多数类，严重欠拟合。"
        },
        {
          stem: "使用平衡 KD 树对大规模低维数据集进行最近邻查找，可将朴素线性扫描的平均时间复杂度从 $O(N)$ 优化至（  ）。",
          options: {
            A: "$O(1)$",
            B: "$O(\\log N)$",
            C: "$O(N^2)$",
            D: "$O(2^N)$"
          },
          answer: "B",
          explanation: "平衡 KD 树通过空间二分剪枝，在低维场景（$N \\gg 2^D$）下可将平均查找复杂度降至 $O(\\log N)$。"
        },
        {
          stem: "在 KD 树回溯搜索最近邻的过程中，检查当前节点对应的切分超平面是否需要进入「另一子树」继续搜索的判定条件是（  ）。",
          options: {
            A: "目标点到另一子树根节点的距离大于当前最近距离",
            B: "以目标点为球心、当前最近距离为半径的超球体与该节点的切分超平面相交",
            C: "另一子树包含的样本节点数多于当前子树",
            D: "当前节点的深度是偶数"
          },
          answer: "B",
          explanation: "只有当超球体穿过切分超平面（即目标点到切分面的垂直距离小于当前最近半径 $r$）时，另一侧子空间才可能存在更近的点，必须进入搜索；否则剪枝。"
        },
        {
          stem: "为什么当特征维度 $D$ 非常高（如成百上千维文本或图像特征）时，KD 树往往不再高效？（  ）",
          options: {
            A: "高维空间无法计算欧氏距离",
            B: "维度灾难导致查询超球体几乎与所有切分超平面相交，剪枝失效，退化为接近 $O(N)$ 的线性扫描",
            C: "KD 树只能处理二维数据，无法构造 3 维以上节点",
            D: "高维下无法求中位数"
          },
          answer: "B",
          explanation: "当维数 $D$ 很大（$N$ 不满足远大于 $2^D$）时，KD 树几乎无法有效剪枝，退化为暴力搜索，工业界常改用近似最近邻（ANN）。"
        },
        {
          stem: "在 sklearn 的 KNeighborsClassifier 中，若希望距离测试样本越近的邻居拥有越大的投票权重，应设置（  ）。",
          options: {
            A: "weights='uniform'",
            B: "weights='distance'",
            C: "metric='chebyshev'",
            D: "algorithm='brute'"
          },
          answer: "B",
          explanation: "weights 默认为 'uniform'（等权投票）；设为 'distance' 时按距离倒数加权，越近的邻居话语权越大。"
        },
        {
          stem: "关于 KNN 算法为什么被称为「惰性学习（Lazy Learning）」，以下解释最准确的是（  ）。",
          options: {
            A: "KNN 在训练阶段不需要拟合显式的判别函数或参数，仅保存训练数据，将主要计算推迟到预测阶段",
            B: "KNN 只在验证集上训练，不在训练集上训练",
            C: "KNN 每次迭代只随机抽取一个样本更新梯度",
            D: "KNN 对特征量纲完全不敏感，可以懒得做特征缩放"
          },
          answer: "A",
          explanation: "KNN 无显式学习过程，训练开销极低但预测开销高（需计算与训练样本的距离），因此是典型的惰性学习与非参数方法。"
        },
        {
          stem: "在二分类问题中，经验上经常优先将 KNN 的 $K$ 设为奇数（如 $3$、$5$、$7$），其最直接的工程考虑是（  ）。",
          options: {
            A: "奇数能保证距离一定是整数",
            B: "避免在等权多数表决时出现两类票数相等的平票僵局",
            C: "KD 树只允许查询奇数个近邻",
            D: "奇数可以彻底消除过拟合"
          },
          answer: "B",
          explanation: "二分类等权投票下，偶数 $K$ 可能出现 1:1 或 2:2 平局，选奇数可直接避免平票。"
        }
      ],
      fillIns: [
        {
          stem: "KNN 用于分类任务时最常用的决策规则是 ______，用于回归任务时则通常取 $K$ 个近邻目标值的 ______。",
          displayAnswer: "多数表决；平均值（均值）",
          accepted: ["多数表决 平均值", "多数表决;平均值", "多数表决；平均值", "投票法 均值", "投票法 平均法"],
          explanation: "分类采用多数表决（投票法），回归采用平均法（或距离加权平均法）。"
        },
        {
          stem: "在特征量纲相差悬殊（如工作经验 $[1, 10]$ 年 vs 年收入 $[50000, 500000]$ 元）时，直接运行 KNN 会导致距离计算被大尺度特征主导，因此在训练前必须进行 ______。",
          displayAnswer: "特征缩放（标准化或归一化）",
          accepted: ["特征缩放", "标准化", "归一化", "数据标准化", "Z-score标准化"],
          explanation: "特征缩放能将各特征统一到同一量级，让每个特征公平参与距离计算。"
        },
        {
          stem: "平衡 KD 树在构造过程中，每次沿着当前切分坐标轴选择该区域所有实例点的 ______ 作为切分点。",
          displayAnswer: "中位数",
          accepted: ["中位数", "median"],
          explanation: "按中位数切分能保证左右子树样本数基本均衡，从而构成平衡二叉树。"
        },
        {
          stem: "当数据维度极高导致 KD 树退化时，工业界常牺牲极微小的精确度以换取数量级的检索加速，这类技术统称为 ______（英文缩写或中文全称）。",
          displayAnswer: "ANN（近似最近邻）",
          accepted: ["ANN", "近似最近邻", "近似最近邻搜索", "Approximate Nearest Neighbor"],
          explanation: "近似最近邻（ANN，如 LSH、HNSW 等）是高维向量检索与大模型的标配。"
        },
        {
          stem: "在 KNN 多数表决分类规则下，其等价于 0-1 损失函数时的 ______ 最小化。",
          displayAnswer: "经验风险",
          accepted: ["经验风险", "误分类率"],
          explanation: "统计学习理论证明，多数表决使近邻区域内的 0-1 经验风险（误分类率）最小。"
        },
        {
          stem: "已知两个点 $A = (1, 2)$ 和 $B = (4, 6)$，它们之间的欧氏距离为 ______，曼哈顿距离为 ______。",
          displayAnswer: "$5$；$7$",
          accepted: ["5;7", "5；7", "5 7", "5,7"],
          explanation: "$\\Delta x = 3,\\, \\Delta y = 4$；欧氏距离 $\\sqrt{3^2 + 4^2} = 5$；曼哈顿距离 $3 + 4 = 7$。"
        },
        {
          stem: "在 sklearn 中，使用 KNN 解决回归任务应调用的类名是 ______。",
          displayAnswer: "KNeighborsRegressor",
          accepted: ["KNeighborsRegressor", "sklearn.neighbors.KNeighborsRegressor"],
          explanation: "分类用 KNeighborsClassifier，回归用 KNeighborsRegressor。"
        },
        {
          stem: "在 sklearn 的 KNeighborsClassifier 中，若要输出测试样本属于每个类别的预测概率，应调用的方法是 ______。",
          displayAnswer: "predict_proba",
          accepted: ["predict_proba", "predict_proba()"],
          explanation: "predict 返回类别标签，predict_proba 返回属于各类别的概率估计。"
        },
        {
          stem: "在 KNeighborsClassifier 中，控制底层 KD 树或 Ball 树叶子节点样本大小、影响建树和查询效率及内存占用的参数是 ______（默认 30）。",
          displayAnswer: "leaf_size",
          accepted: ["leaf_size"],
          explanation: "leaf_size 决定树停止分裂切换到暴力扫描的叶子节点阈值，默认 30。"
        },
        {
          stem: "工程上寻找 KNN 最优超参数 $K$ 值最标准、可靠的方法是 ______。",
          displayAnswer: "交叉验证",
          accepted: ["交叉验证", "K折交叉验证", "GridSearchCV"],
          explanation: "通过在训练数据上执行 $K$ 折交叉验证比较不同 $K$ 值的平均验证得分，选出泛化最佳的 $K$。"
        }
      ],
      codeQuestion: {
        score: 10,
        title: "带特征缩放、距离加权与 KD 树配置的 KNN 分类与概率预测",
        prompt:
          "请补全下方代码中的 5 处空白，要求：利用 Pipeline 将 StandardScaler 与 KNN 串联，配置近邻数 $K = 7$、按距离倒数加权、使用曼哈顿距离（$p = 1$）并显式指定 KD 树搜索算法，完成训练后同时输出预测类别与正类概率。",
        starterCode:
          "from sklearn.pipeline import Pipeline\n" +
          "from sklearn.preprocessing import StandardScaler\n" +
          "from sklearn.neighbors import ___(1)___\n\n" +
          "pipe = Pipeline([\n" +
          "    ('scaler', StandardScaler()),\n" +
          "    ('knn', KNeighborsClassifier(\n" +
          "        n_neighbors=7,\n" +
          "        weights=___(2)___,\n" +
          "        algorithm=___(3)___,\n" +
          "        p=___(4)___\n" +
          "    ))\n" +
          "])\n\n" +
          "pipe.fit(X_train, y_train)\n" +
          "y_pred = pipe.predict(X_test)\n" +
          "y_prob = pipe.___(5)___(X_test)\n" +
          "print('预测类别:', y_pred[:5])\n" +
          "print('类别概率:', y_prob[:5])",
        referenceCode:
          "from sklearn.pipeline import Pipeline\n" +
          "from sklearn.preprocessing import StandardScaler\n" +
          "from sklearn.neighbors import KNeighborsClassifier\n\n" +
          "pipe = Pipeline([\n" +
          "    ('scaler', StandardScaler()),\n" +
          "    ('knn', KNeighborsClassifier(\n" +
          "        n_neighbors=7,\n" +
          "        weights='distance',\n" +
          "        algorithm='kd_tree',\n" +
          "        p=1\n" +
          "    ))\n" +
          "])\n\n" +
          "pipe.fit(X_train, y_train)\n" +
          "y_pred = pipe.predict(X_test)\n" +
          "y_prob = pipe.predict_proba(X_test)\n" +
          "print('预测类别:', y_pred[:5])\n" +
          "print('类别概率:', y_prob[:5])",
        explanation:
          "KNN 必须配合特征缩放使用，Pipeline 自动在 fit 阶段仅用训练集拟合 scaler；weights='distance' 启用距离倒数加权，algorithm='kd_tree' 启用 KD 树，p=1 指定曼哈顿（$L_1$）距离。",
        rubric: [
          { label: "(1) 正确导入 KNeighborsClassifier", score: 2 },
          { label: "(2) 正确填入 'distance'", score: 2 },
          { label: "(3) 正确填入 'kd_tree'", score: 2 },
          { label: "(4) 正确填入 1（曼哈顿距离对应 $L_1$）", score: 2 },
          { label: "(5) 正确调用 predict_proba 获取类别概率", score: 2 }
        ]
      },
      calcQuestions: [
        {
          score: 15,
          title: "多距离度量对比 + KNN 分类（等权 vs 距离加权）与回归计算",
          prompt:
            "已知 5 个二维训练样本（含分类标签 $y_{\\mathrm{cls}}$ 与回归目标 $y_{\\mathrm{reg}}$）：\n" +
            "  • $x_1 = (0, 0)$：$y_{\\mathrm{cls}} = +1$，$y_{\\mathrm{reg}} = 10$\n" +
            "  • $x_2 = (0, 2)$：$y_{\\mathrm{cls}} = -1$，$y_{\\mathrm{reg}} = 20$\n" +
            "  • $x_3 = (3, 0)$：$y_{\\mathrm{cls}} = -1$，$y_{\\mathrm{reg}} = 30$\n" +
            "  • $x_4 = (4, 3)$：$y_{\\mathrm{cls}} = +1$，$y_{\\mathrm{reg}} = 50$\n" +
            "  • $x_5 = (2, 2)$：$y_{\\mathrm{cls}} = +1$，$y_{\\mathrm{reg}} = 40$\n\n" +
            "现有一个待预测样本 $q = (0, 1)$，请计算：\n" +
            "(1)（5分）分别计算 $q$ 到全部 5 个训练样本的欧氏距离（$L_2$）和曼哈顿距离（$L_1$）；\n" +
            "(2)（5分）在欧氏距离下，当 $K = 3$ 时，分别用「等权多数表决」与「距离倒数加权（$w_i = \\frac{1}{d_i}$）」预测 $q$ 的分类标签 $y_{\\mathrm{cls}}$；\n" +
            "(3)（5分）在欧氏距离下，当 $K = 3$ 时，计算等权平均的回归预测值 $y_{\\mathrm{reg}}$（保留两位小数）。",
          fullSolution:
            "(1) 计算 $q = (0, 1)$ 到 5 个点的距离：\n" +
            "  • 到 $x_1 = (0, 0)$：$|\\Delta x| = 0,\\, |\\Delta y| = 1 \\implies L_2 = 1.00$，$L_1 = 1$\n" +
            "  • 到 $x_2 = (0, 2)$：$|\\Delta x| = 0,\\, |\\Delta y| = 1 \\implies L_2 = 1.00$，$L_1 = 1$\n" +
            "  • 到 $x_3 = (3, 0)$：$|\\Delta x| = 3,\\, |\\Delta y| = 1 \\implies L_2 = \\sqrt{10} \\approx 3.16$，$L_1 = 4$\n" +
            "  • 到 $x_4 = (4, 3)$：$|\\Delta x| = 4,\\, |\\Delta y| = 2 \\implies L_2 = \\sqrt{20} \\approx 4.47$，$L_1 = 6$\n" +
            "  • 到 $x_5 = (2, 2)$：$|\\Delta x| = 2,\\, |\\Delta y| = 1 \\implies L_2 = \\sqrt{5} \\approx 2.24$，$L_1 = 3$\n\n" +
            "(2) 欧氏距离下最近的 $K = 3$ 个邻居为：$x_1\\,(d = 1,\\, +1)$、$x_2\\,(d = 1,\\, -1)$、$x_5\\,(d = \\sqrt{5} \\approx 2.24,\\, +1)$。\n" +
            "  • 等权多数表决：$+1$ 类 2 票（$x_1, x_5$），$-1$ 类 1 票（$x_2$）$\\implies$ 预测 $y_{\\mathrm{cls}} = +1$。\n" +
            "  • 距离倒数加权：\n" +
            "    - $+1$ 类总权 $= \\frac{1}{1} + \\frac{1}{\\sqrt{5}} \\approx 1.000 + 0.447 = 1.447$\n" +
            "    - $-1$ 类总权 $= \\frac{1}{1} = 1.000$\n" +
            "    因为 $1.447 > 1.000 \\implies$ 仍预测 $y_{\\mathrm{cls}} = +1$。\n\n" +
            "(3) 欧氏距离 $K = 3$ 回归预测（取 $x_1, x_2, x_5$ 的 $y_{\\mathrm{reg}}$ 均值）：\n" +
            "  • $\\hat{y}_{\\mathrm{reg}} = \\frac{10 + 20 + 40}{3} = \\frac{70}{3} \\approx 23.33$。",
          rubric: [
            { label: "正确算出 5 个点的欧氏距离（$1, 1, \\sqrt{10}, \\sqrt{20}, \\sqrt{5}$）与曼哈顿距离（$1, 1, 4, 6, 3$）", score: 5 },
            { label: "准确找出 $K = 3$ 近邻 $\\{x_1, x_2, x_5\\}$ 并得出等权表决 $+1$", score: 2 },
            { label: "正确完成距离倒数加权求和（$1.447$ vs $1.000$）并判为 $+1$", score: 3 },
            { label: "正确算出回归预测均值 $\\frac{70}{3} \\approx 23.33$", score: 5 }
          ]
        },
        {
          score: 15,
          title: "平衡 KD 树构建与最近邻回溯剪枝过程",
          prompt:
            "给定二维训练集 $T = \\{(1, 6),\\, (2, 2),\\, (4, 7),\\, (5, 4),\\, (7, 1),\\, (8, 5)\\}$。\n" +
            "约定：第 0 层按 $x$ 轴切分、第 1 层按 $y$ 轴切分、第 2 层再按 $x$ 轴切分；偶数个点时取排序后中间偏右的点（下标 $\\lfloor n / 2 \\rfloor$）作为中位数。\n\n" +
            "请完成：\n" +
            "(1)（7分）画出（或逐层文字清晰写出）构造好的平衡 KD 树结构（标明每个节点的坐标、切分轴与左右子节点）；\n" +
            "(2)（8分）利用你构建的 KD 树，写出查找目标点 $q = (3, 5)$ 的 $k = 1$ 最近邻点的完整向下搜索、回溯更新与超平面相交判断过程（明确指出哪些子树被进入、哪些被剪枝）。",
          fullSolution:
            "(1) 平衡 KD 树构造：\n" +
            "  • 第 0 层（按 $x$ 轴）：排序 $(1,6), (2,2), (4,7), (5,4), (7,1), (8,5)$（$n = 6$，下标 $\\lfloor 6 / 2 \\rfloor = 3$）\n" +
            "    $\\implies$ 根节点为 $(5, 4)$（切分面 $x = 5$）。\n" +
            "    - 左子集（$x < 5$）：$\\{(1,6),\\, (2,2),\\, (4,7)\\}$\n" +
            "    - 右子集（$x > 5$）：$\\{(7,1),\\, (8,5)\\}$\n" +
            "  • 第 1 层（按 $y$ 轴）：\n" +
            "    - 左子集按 $y$ 排序：$(2,2), (1,6), (4,7) \\implies$ 中位数 $(1, 6)$（切分面 $y = 6$）；\n" +
            "      左叶 $(2, 2)$（$y < 6$），右叶 $(4, 7)$（$y > 6$）。\n" +
            "    - 右子集按 $y$ 排序：$(7,1), (8,5) \\implies$ 偏右中位数 $(8, 5)$（切分面 $y = 5$）；\n" +
            "      左叶 $(7, 1)$（$y < 5$），右子树为空。\n\n" +
            "(2) 查找目标点 $q = (3, 5)$ 的 $k = 1$ 最近邻：\n" +
            "  • 第一步（向下到叶节点）：\n" +
            "    $q_x = 3 < 5$ 进入左子树 $(1,6)$；$q_y = 5 < 6$ 进入左叶 $(2,2)$。\n" +
            "    计算 $d(q, (2,2)) = \\sqrt{(3 - 2)^2 + (5 - 2)^2} = \\sqrt{10} \\approx 3.16$。\n" +
            "    当前最近点 $= (2,2)$，当前最小半径 $r = \\sqrt{10} \\approx 3.16$。\n" +
            "  • 第二步（回溯至父节点 $(1,6)$）：\n" +
            "    计算 $d(q, (1,6)) = \\sqrt{(3 - 1)^2 + (5 - 6)^2} = \\sqrt{5} \\approx 2.24 < 3.16$！\n" +
            "    更新最近点 $= (1,6)$，更新最小半径 $r = \\sqrt{5} \\approx 2.24$。\n" +
            "    检查 $(1,6)$ 的切分超平面 $y = 6$：$|5 - 6| = 1 < 2.24$（相交！）$\\implies$ 必须进入右子树 $(4,7)$！\n" +
            "    计算 $d(q, (4,7)) = \\sqrt{(3 - 4)^2 + (5 - 7)^2} = \\sqrt{5} \\approx 2.24$（与 $(1,6)$ 等距，均为 $\\sqrt{5}$，$r$ 保持 $\\sqrt{5}$）。\n" +
            "  • 第三步（回溯至根节点 $(5,4)$）：\n" +
            "    计算 $d(q, (5,4)) = \\sqrt{(3 - 5)^2 + (5 - 4)^2} = \\sqrt{5} \\approx 2.24$（也恰好等距 $\\sqrt{5}$）。\n" +
            "    检查根节点切分超平面 $x = 5$：$|3 - 5| = 2 < \\sqrt{5} \\approx 2.24$（相交！）$\\implies$ 必须进入右子树 $(8,5)$ 检查！\n" +
            "    - 节点 $(8,5)$：$d = \\sqrt{(3 - 8)^2 + 0} = 5 > 2.24$；\n" +
            "    - 切分面 $y = 5$：$|5 - 5| = 0 < 2.24$（相交），检查其左叶 $(7,1)$：$d = \\sqrt{16 + 16} = \\sqrt{32} \\approx 5.66 > 2.24$。\n" +
            "  • 结论：搜索结束，最小距离为 $\\sqrt{5} \\approx 2.24$（$(1,6)$、$(4,7)$、$(5,4)$ 均达到最小距离 $\\sqrt{5}$，先更新者为 $(1,6)$）。",
          rubric: [
            { label: "正确选出根节点 $(5,4)$（$x$ 轴中位数）与左右子集划分", score: 3 },
            { label: "正确构建第 1 层左右子树 $(1,6)[(2,2),(4,7)]$ 与 $(8,5)[(7,1)]$", score: 4 },
            { label: "正确沿路径到达叶节点 $(2,2)$ 并算出初始半径 $\\sqrt{10}$", score: 2 },
            { label: "正确回溯 $(1,6)$ 更新半径 $\\sqrt{5}$ 并判断与 $y = 6$ 相交检查 $(4,7)$", score: 3 },
            { label: "正确回溯根节点 $(5,4)$ 并因 $|3 - 5| = 2 < \\sqrt{5}$ 进入右子树完成校验，得出最小距离 $\\sqrt{5}$", score: 3 }
          ]
        }
      ]
    },

    /* ==================== 第 3 讲 模拟卷 ==================== */
    {
      id: "ml-exam-ch3",
      chapterNum: 3,
      shortTitle: "第3讲 朴素贝叶斯",
      title: "第3讲 · 朴素贝叶斯 期末模拟卷",
      choices: [
        {
          stem: "在贝叶斯公式 $P(Y \\mid X) = \\frac{P(Y) \\cdot P(X \\mid Y)}{P(X)}$ 中，$P(Y)$ 和 $P(X \\mid Y)$ 分别称为（  ）。",
          options: {
            A: "后验概率、先验概率",
            B: "先验概率、似然（类条件概率）",
            C: "证据概率、后验概率",
            D: "联合概率、边际概率"
          },
          answer: "B",
          explanation: "$P(Y)$ 是未观察特征前的先验概率；$P(X \\mid Y)$ 是给定类别下观察到特征 $X$ 的似然（类条件概率）；$P(Y \\mid X)$ 是后验概率；$P(X)$ 是证据。"
        },
        {
          stem: "朴素贝叶斯算法之所以被称为「朴素（Naive）」，是因为它作出了以下哪项强假设？（  ）",
          options: {
            A: "所有类别的先验概率严格相等",
            B: "在给定类别的条件下，各个输入特征之间相互条件独立",
            C: "所有特征必须服从均值为 $0$ 的标准正态分布",
            D: "训练数据必须严格线性可分"
          },
          answer: "B",
          explanation: "特征条件独立性假设将复杂的联合条件概率拆解为各单特征条件概率之积，使参数估计可行。"
        },
        {
          stem: "朴素贝叶斯分类器在比较同一测试样本 $x$ 属于不同类别 $c_k$ 的后验概率大小时，可以直接忽略分母 $P(X = x)$，原因是（  ）。",
          options: {
            A: "$P(X = x)$ 恒等于 $1$",
            B: "对于同一个给定样本 $x$，分母 $P(X = x)$ 对所有候选类别都是相同的正常数，不影响大小排序",
            C: "特征条件独立假设让 $P(X = x)$ 等于 $0$",
            D: "拉普拉斯平滑自动消去了分母"
          },
          answer: "B",
          explanation: "求 $\\argmax_{c_k} \\frac{P(Y = c_k) P(X = x \\mid Y = c_k)}{P(X = x)}$ 时，分母与 $c_k$ 无关且大于 $0$，省去可大幅减少计算量。"
        },
        {
          stem: "按统计学习方法的模型类型划分，朴素贝叶斯属于（  ）。",
          options: {
            A: "判别模型（Discriminative Model），直接学习决策边界",
            B: "生成模型（Generative Model），先学习联合概率分布 $P(X, Y)$ 再求后验概率",
            C: "无监督密度聚类模型",
            D: "强化学习值函数模型"
          },
          answer: "B",
          explanation: "朴素贝叶斯通过估计先验 $P(Y)$ 和似然 $P(X \\mid Y)$ 还原联合分布 $P(X, Y) = P(Y)P(X \\mid Y)$，是典型的生成式模型。"
        },
        {
          stem: "使用极大似然估计（MLE）训练朴素贝叶斯分类器时，引入拉普拉斯平滑（$\\lambda = 1$）最核心的目的是解决（  ）。",
          options: {
            A: "样本特征量纲不一致问题",
            B: "某特征值在某类训练集中未出现导致条件概率为 $0$、连乘后整个后验概率归零的问题",
            C: "类别特征取值过多导致内存溢出的问题",
            D: "梯度下降学习率过大震荡的问题"
          },
          answer: "B",
          explanation: "零概率会一票否决其他所有特征提供的强证据，拉普拉斯平滑给分子加 $\\lambda$、分母加相应取值数 $\\times \\lambda$，保证所有概率严格大于 $0$。"
        },
        {
          stem: "在拉普拉斯平滑（$\\lambda = 1$）中，若第 $j$ 个离散特征共有 $S_j$ 个可能取值，总类别数为 $K$，则估计条件概率 $P(X^{(j)} = a_{jl} \\mid Y = c_k)$ 时，分母应在 $\\mathrm{count}(Y = c_k)$ 的基础上加上（  ）。",
          options: {
            A: "$1$",
            B: "$K$",
            C: "$S_j$",
            D: "训练样本总数 $N$"
          },
          answer: "C",
          explanation: "只有分母加上 $S_j \\lambda$，才能保证在给定类别 $Y = c_k$ 下，该特征全部 $S_j$ 个可能取值的条件概率之和严格等于 $1$！"
        },
        {
          stem: "进行中文新闻文本分类时，输入特征是每篇文章的「词频计数（非负整数矩阵）」，在 sklearn 中最合适的朴素贝叶斯模型是（  ）。",
          options: {
            A: "GaussianNB",
            B: "MultinomialNB",
            C: "LinearRegression",
            D: "KMeans"
          },
          answer: "B",
          explanation: "MultinomialNB 专为非负离散计数特征（如词频、TF-IDF）设计，是文本分类最经典的贝叶斯变体。"
        },
        {
          stem: "以下关于 sklearn 中四大朴素贝叶斯类的适用场景匹配，错误的是（  ）。",
          options: {
            A: "GaussianNB —— 连续数值特征（假设服从正态分布）",
            B: "BernoulliNB —— 0/1 二值特征（只关心词是否出现，并惩罚未出现词）",
            C: "CategoricalNB —— 离散无序类别特征（每维特征各有独立类别表）",
            D: "MultinomialNB —— 包含大量负数的连续标准化特征"
          },
          answer: "D",
          explanation: "MultinomialNB 要求输入特征必须非负（计数分布不支持负数），含负数的连续特征应使用 GaussianNB。"
        },
        {
          stem: "当特征维数很高时，将几百个小于 $1$ 的条件概率直接连乘在计算机中容易导致浮点数下溢（变成 $0$）。标准工程解决方法是（  ）。",
          options: {
            A: "丢弃 90% 的特征",
            B: "两边取对数，将概率连乘转化为对数概率累加",
            C: "把所有条件概率乘以 $1000$",
            D: "改用切比雪夫距离"
          },
          answer: "B",
          explanation: "对数函数单调递增，$\\argmax\\left[P(c_k)\\prod P(x^{(j)} \\mid c_k)\\right]$ 等价于 $\\argmax\\left[\\log P(c_k) + \\sum \\log P(x^{(j)} \\mid c_k)\\right]$，彻底消除连乘下溢。"
        },
        {
          stem: "朴素贝叶斯的「后验概率最大化」决策准则，在统计决策理论中等价于以下哪种损失函数下的期望风险最小化？（  ）",
          options: {
            A: "平方误差损失",
            B: "0-1 损失函数",
            C: "合页损失（Hinge Loss）",
            D: "绝对误差损失（MAE）"
          },
          answer: "B",
          explanation: "选择后验概率最大的类别，等价于最小化 0-1 损失函数的条件期望风险（即最小化误分类概率）。"
        }
      ],
      fillIns: [
        {
          stem: "写出贝叶斯定理的完整公式：$P(Y \\mid X) =$ ______。",
          displayAnswer: "$\\frac{P(Y) \\cdot P(X \\mid Y)}{P(X)}$",
          accepted: ["P(Y)P(X|Y)/P(X)", "P(Y)*P(X|Y)/P(X)", "P(X|Y)P(Y)/P(X)", "P(X|Y)*P(Y)/P(X)"],
          explanation: "后验概率等于先验概率乘以似然再除以证据概率。"
        },
        {
          stem: "朴素贝叶斯通过假设特征间条件独立，将类条件概率 $P(X^{(1)}, \\ldots, X^{(n)} \\mid Y = c_k)$ 拆解为 ______。",
          displayAnswer: "$\\prod_{j=1}^{n} P(X^{(j)} \\mid Y = c_k)$",
          accepted: ["∏P(X^(j)|Y=c_k)", "各特征条件概率之积", "各个特征条件概率的连乘"],
          explanation: "条件独立性假设直接把联合条件概率变为各维度单变量条件概率的连乘积。"
        },
        {
          stem: "在贝叶斯估计中，当平滑参数 $\\lambda = 0$ 时退化为 ______ 估计；当 $\\lambda = 1$ 时称为 ______ 平滑。",
          displayAnswer: "极大似然；拉普拉斯",
          accepted: ["极大似然 拉普拉斯", "极大似然;拉普拉斯", "极大似然；拉普拉斯", "最大似然 拉普拉斯"],
          explanation: "$\\lambda = 0$ 即频率统计（MLE）；$\\lambda = 1$ 是最经典的拉普拉斯平滑。"
        },
        {
          stem: "设有 $N$ 条训练样本、$K$ 个类别，采用平滑系数 $\\lambda$ 估计先验概率 $P_\\lambda(Y = c_k)$ 的公式为 ______。",
          displayAnswer: "$\\frac{\\mathrm{count}(Y = c_k) + \\lambda}{N + K\\lambda}$",
          accepted: ["(count(Y=c_k)+λ)/(N+Kλ)", "(N_k+λ)/(N+Kλ)", "(count+λ)/(N+K*λ)"],
          explanation: "分子加 $\\lambda$，分母加类别总数 $K$ 乘以 $\\lambda$，确保所有 $K$ 个类别先验之和等于 $1$。"
        },
        {
          stem: "若某特征为连续实数（如身高、体重、花萼长度），且假设在每一类下服从正态分布，在 sklearn 中应选用 ______ 类建模。",
          displayAnswer: "GaussianNB",
          accepted: ["GaussianNB", "高斯朴素贝叶斯"],
          explanation: "GaussianNB 对每个类别下的每个连续特征估计均值 $\\mu$ 和方差 $\\sigma^2$，代入正态概率密度函数求似然。"
        },
        {
          stem: "在 sklearn 的 MultinomialNB 和 BernoulliNB 中，用于控制平滑系数 $\\lambda$ 的超参数名是 ______（默认值为 1.0）。",
          displayAnswer: "alpha",
          accepted: ["alpha"],
          explanation: "alpha=1.0 对应拉普拉斯平滑，$0 < \\alpha < 1$ 对应 Lidstone 平滑。"
        },
        {
          stem: "相比多项式朴素贝叶斯（MultinomialNB），伯努利朴素贝叶斯（BernoulliNB）把文档看作 0/1 词向量，其最大特点是不仅考虑出现的词，还显式对 ______ 的词进行概率惩罚。",
          displayAnswer: "未出现（缺失 / 值为 $0$）",
          accepted: ["未出现", "没有出现", "不出现", "值为0"],
          explanation: "BernoulliNB 对每个词按 $p^x (1 - p)^{1 - x}$ 计算，未出现词（$x = 0$）会乘以 $(1 - p)$。"
        },
        {
          stem: "由于朴素贝叶斯按各个特征条件独立地分别计算概率，模型对样本的 ______（如某些缺失或微弱无关特征）有一定鲁棒性，且训练和预测速度极快。",
          displayAnswer: "少量噪声 / 特征缩放不敏感",
          accepted: ["特征缩放不敏感", "缺失值", "噪声", "量纲不敏感"],
          explanation: "离散与高斯朴素贝叶斯各自按单维特征独立建模，因此不需要对特征做尺度缩放（量纲不敏感）。"
        },
        {
          stem: "在文本分类的垃圾邮件过滤示例中，将邮件文本转化为词频计数矩阵的常用 sklearn 特征提取器是 ______。",
          displayAnswer: "CountVectorizer",
          accepted: ["CountVectorizer", "TfidfVectorizer"],
          explanation: "CountVectorizer 将文本列表转换为词袋（Bag-of-Words）词频稀疏矩阵，直接喂给 MultinomialNB。"
        },
        {
          stem: "如果训练数据中某两个输入特征高度相关（违背条件独立假设），朴素贝叶斯虽然分类结果往往仍较准确，但其输出的 ______ 估计值往往会过于极端（偏近 $0$ 或 $1$）。",
          displayAnswer: "后验概率",
          accepted: ["后验概率", "概率", "预测概率"],
          explanation: "重复计入高度相关特征的证据会使连乘结果放大，导致 predict_proba 校准性变差，但 $\\argmax$ 排序常不受严重影响。"
        }
      ],
      codeQuestion: {
        score: 10,
        title: "基于词袋模型与多项式朴素贝叶斯的垃圾邮件分类器",
        prompt:
          "根据第 3 讲垃圾邮件分类案例，补全下方代码中的 5 处空白，完成「CountVectorizer 文本向量化 → MultinomialNB（启用拉普拉斯平滑 $\\alpha = 1.0$）训练 → 预测新邮件类别与后验概率」。",
        starterCode:
          "from sklearn.feature_extraction.text import ___(1)___\n" +
          "from sklearn.naive_bayes import ___(2)___\n\n" +
          "train_docs = ['免费 优惠 中奖 点击', '项目 会议 报告 安排', '限时 折扣 免费 领取', '周报 会议 纪要 整理']\n" +
          "y_train = [1, 0, 1, 0]  # 1:垃圾邮件, 0:正常邮件\n\n" +
          "vec = CountVectorizer()\n" +
          "X_train = vec.___(3)___(train_docs)\n\n" +
          "clf = MultinomialNB(___(4)___)\n" +
          "clf.fit(X_train, y_train)\n\n" +
          "new_doc = ['会议 免费 中奖']\n" +
          "X_new = vec.___(5)___(new_doc)\n" +
          "print('预测类别:', clf.predict(X_new))\n" +
          "print('后验概率:', clf.predict_proba(X_new))",
        referenceCode:
          "from sklearn.feature_extraction.text import CountVectorizer\n" +
          "from sklearn.naive_bayes import MultinomialNB\n\n" +
          "train_docs = ['免费 优惠 中奖 点击', '项目 会议 报告 安排', '限时 折扣 免费 领取', '周报 会议 纪要 整理']\n" +
          "y_train = [1, 0, 1, 0]  # 1:垃圾邮件, 0:正常邮件\n\n" +
          "vec = CountVectorizer()\n" +
          "X_train = vec.fit_transform(train_docs)\n\n" +
          "clf = MultinomialNB(alpha=1.0)\n" +
          "clf.fit(X_train, y_train)\n\n" +
          "new_doc = ['会议 免费 中奖']\n" +
          "X_new = vec.transform(new_doc)\n" +
          "print('预测类别:', clf.predict(X_new))\n" +
          "print('后验概率:', clf.predict_proba(X_new))",
        explanation:
          "文本分类核心易错点：词袋向量化器同样必须在训练集 fit_transform、测试新文本上仅调用 transform（沿用训练词表），并正确配置 alpha=1.0 的拉普拉斯平滑。",
        rubric: [
          { label: "(1) 正确导入 CountVectorizer", score: 2 },
          { label: "(2) 正确导入 MultinomialNB", score: 2 },
          { label: "(3) 训练文本调用 fit_transform 构建词表并转换", score: 2 },
          { label: "(4) MultinomialNB 正确设置平滑参数 alpha=1.0", score: 2 },
          { label: "(5) 新测试文本正确仅调用 transform（不能重新 fit_transform）", score: 2 }
        ]
      },
      calcQuestions: [
        {
          score: 15,
          title: "离散特征朴素贝叶斯：极大似然估计 vs 拉普拉斯平滑完整手算",
          prompt:
            "某公司根据两个离散特征预测是否录用应聘者（$Y \\in \\{\\text{录用},\\, \\text{拒绝}\\}$，$K = 2$）：\n" +
            "  • 特征 $X_1$（学历）$\\in \\{\\text{本科},\\, \\text{硕士},\\, \\text{博士}\\}$（取值数 $S_1 = 3$）\n" +
            "  • 特征 $X_2$（项目经验）$\\in \\{\\text{有},\\, \\text{无}\\}$（取值数 $S_2 = 2$）\n\n" +
            "共有 $N = 10$ 条历史记录：\n" +
            "  • 录用（6 条）：(硕士, 有), (硕士, 有), (博士, 有), (博士, 有), (本科, 有), (硕士, 无)\n" +
            "  • 拒绝（4 条）：(本科, 无), (本科, 无), (硕士, 无), (本科, 有)\n\n" +
            "现有一名新应聘者 $x = (\\text{博士},\\, \\text{无})$，请计算：\n" +
            "(1)（6分）使用极大似然估计（$\\lambda = 0$）计算两类的联合分子 $P(Y) \\cdot P(X_1 = \\text{博士} \\mid Y) \\cdot P(X_2 = \\text{无} \\mid Y)$，判断预测结果并指出暴露的零概率问题；\n" +
            "(2)（9分）使用拉普拉斯平滑（$\\lambda = 1$）重新计算先验概率、条件概率与两类得分，并给出最终预测类别及归一化后的后验概率 $P(\\text{录用} \\mid x)$。",
          fullSolution:
            "(1) 极大似然估计（$\\lambda = 0$）：\n" +
            "  • 先验：$P(\\text{录用}) = \\frac{6}{10} = 0.6$，$P(\\text{拒绝}) = \\frac{4}{10} = 0.4$\n" +
            "  • 条件概率：\n" +
            "    - 录用类（6条）：博士有 2 条 $\\to P(\\text{博士} \\mid \\text{录用}) = \\frac{2}{6} = \\frac{1}{3}$；无经验有 1 条 $\\to P(\\text{无} \\mid \\text{录用}) = \\frac{1}{6}$\n" +
            "    - 拒绝类（4条）：博士有 0 条 $\\to P(\\text{博士} \\mid \\text{拒绝}) = \\frac{0}{4} = 0$；无经验有 3 条 $\\to P(\\text{无} \\mid \\text{拒绝}) = \\frac{3}{4}$\n" +
            "  • 联合得分：\n" +
            "    - 录用：$0.6 \\times \\frac{1}{3} \\times \\frac{1}{6} = \\frac{1}{30} \\approx 0.0333$\n" +
            "    - 拒绝：$0.4 \\times 0 \\times \\frac{3}{4} = 0$\n" +
            "  • 预测为「录用」。问题：拒绝类中因从未出现博士样本，导致条件概率为 $0$，直接抹杀了「无项目经验在拒绝类占比高达 75%」的强证据！\n\n" +
            "(2) 拉普拉斯平滑（$\\lambda = 1$，注意 $K = 2,\\, S_1 = 3,\\, S_2 = 2$）：\n" +
            "  • 先验概率（分母 $N + K\\lambda = 10 + 2 = 12$）：\n" +
            "    - $P(\\text{录用}) = \\frac{6 + 1}{12} = \\frac{7}{12}$\n" +
            "    - $P(\\text{拒绝}) = \\frac{4 + 1}{12} = \\frac{5}{12}$\n" +
            "  • 条件概率：\n" +
            "    - 录用类：$P(\\text{博士} \\mid \\text{录用}) = \\frac{2 + 1}{6 + 3} = \\frac{3}{9} = \\frac{1}{3}$；$P(\\text{无} \\mid \\text{录用}) = \\frac{1 + 1}{6 + 2} = \\frac{2}{8} = \\frac{1}{4}$\n" +
            "    - 拒绝类：$P(\\text{博士} \\mid \\text{拒绝}) = \\frac{0 + 1}{4 + 3} = \\frac{1}{7}$；$P(\\text{无} \\mid \\text{拒绝}) = \\frac{3 + 1}{4 + 2} = \\frac{4}{6} = \\frac{2}{3}$\n" +
            "  • 联合分子得分：\n" +
            "    - $S(\\text{录用}) = \\frac{7}{12} \\times \\frac{1}{3} \\times \\frac{1}{4} = \\frac{7}{144} \\approx 0.0486$\n" +
            "    - $S(\\text{拒绝}) = \\frac{5}{12} \\times \\frac{1}{7} \\times \\frac{2}{3} = \\frac{10}{252} = \\frac{5}{126} \\approx 0.0397$\n" +
            "  • 比较：$0.0486 > 0.0397 \\implies$ 预测类别为「录用」。\n" +
            "  • 归一化后验概率：$P(\\text{录用} \\mid x) = \\frac{0.0486}{0.0486 + 0.0397} \\approx 55.0\\%$（对比 MLE 的 100%，概率估计合理得多！）。",
          rubric: [
            { label: "(1) 正确算出 MLE 两类联合得分 $\\frac{1}{30}$ 与 $0$，指出零概率问题", score: 6 },
            { label: "(2) 正确算出平滑先验 $\\frac{7}{12}$ 与 $\\frac{5}{12}$（分母 $10 + 2 = 12$）", score: 2 },
            { label: "(2) 正确区分 $S_1 = 3$ 与 $S_2 = 2$ 算出全部 4 个平滑条件概率", score: 4 },
            { label: "(2) 正确算出两类得分 $\\frac{7}{144} \\approx 0.0486$ 与 $\\frac{5}{126} \\approx 0.0397$ 并求得后验概率 $\\approx 55.0\\%$", score: 3 }
          ]
        },
        {
          score: 15,
          title: "贝叶斯定理医学检测后验概率 + 高斯朴素贝叶斯连续特征计算",
          prompt:
            "（本题分两小题，均源自第 3 讲 PPT 核心场景）\n" +
            "(1)（7分，PPT 肺炎与咳嗽同源）某人群中患流感的先验概率 $P(\\text{流感}) = 0.1$。已知流感患者出现发烧的概率 $P(\\text{发烧} \\mid \\text{流感}) = 0.8$，非流感人群出现发烧的概率 $P(\\text{发烧} \\mid \\text{非流感}) = 0.1$。现有一名体检者发烧，用贝叶斯定理求其真正患流感的后验概率 $P(\\text{流感} \\mid \\text{发烧})$。\n" +
            "(2)（8分，GaussianNB）某二分类连续特征 $X$ 在各类下服从正态分布，先验 $P(Y = 0) = P(Y = 1) = 0.5$：\n" +
            "  • $Y = 0$ 类：均值 $\\mu_0 = 2$，方差 $\\sigma_0^2 = 1$\n" +
            "  • $Y = 1$ 类：均值 $\\mu_1 = 4$，方差 $\\sigma_1^2 = 4$\n" +
            "（正态密度 $f(x) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}} \\exp\\left(-\\frac{(x - \\mu)^2}{2\\sigma^2}\\right)$，已知 $e^{-0.5} \\approx 0.6065$，$e^{-0.125} \\approx 0.8825$）\n" +
            "现观测到新样本 $x = 3$，比较两类似然大小并判断其所属类别。",
          fullSolution:
            "(1) 医学检测贝叶斯定理计算：\n" +
            "  • 全概率公式算证据 $P(\\text{发烧})$：\n" +
            "    $$P(\\text{发烧}) = P(\\text{流感})P(\\text{发烧} \\mid \\text{流感}) + P(\\text{非流感})P(\\text{发烧} \\mid \\text{非流感}) = 0.1 \\times 0.8 + 0.9 \\times 0.1 = 0.08 + 0.09 = 0.17$$\n" +
            "  • 后验概率：\n" +
            "    $$P(\\text{流感} \\mid \\text{发烧}) = \\frac{0.08}{0.17} = \\frac{8}{17} \\approx 47.06\\%$$\n" +
            "  （可见即使发烧，因流感本身基础先验仅 10%，后验概率也还不到 50%！）\n\n" +
            "(2) 高斯朴素贝叶斯（先验相等，只需直接比较类条件概率密度，且常数 $\\frac{1}{\\sqrt{2\\pi}}$ 可约去）：\n" +
            "  • $Y = 0$ 类（$\\mu_0 = 2,\\, \\sigma_0 = 1,\\, x = 3$）：\n" +
            "    $$p(x = 3 \\mid Y = 0) \\propto \\frac{1}{1} \\cdot \\exp\\left(-\\frac{(3 - 2)^2}{2 \\times 1}\\right) = 1 \\times e^{-0.5} \\approx 0.6065$$\n" +
            "  • $Y = 1$ 类（$\\mu_1 = 4,\\, \\sigma_1 = 2,\\, x = 3$）：\n" +
            "    $$p(x = 3 \\mid Y = 1) \\propto \\frac{1}{2} \\cdot \\exp\\left(-\\frac{(3 - 4)^2}{2 \\times 4}\\right) = 0.5 \\times e^{-0.125} \\approx 0.5 \\times 0.8825 = 0.4413$$\n" +
            "  • 比较：$0.6065 > 0.4413$（尽管 $x = 3$ 到两类均值距离都是 $1$，但 $Y = 0$ 类方差更小、峰更尖锐，在 $x = 3$ 处密度更高！）\n" +
            "  • 最终预测类别：$Y = 0$。",
          rubric: [
            { label: "(1) 正确用全概率公式算出 $P(\\text{发烧}) = 0.17$", score: 3 },
            { label: "(1) 正确代入贝叶斯公式求得 $P(\\text{流感} \\mid \\text{发烧}) = \\frac{8}{17} \\approx 47.06\\%$", score: 4 },
            { label: "(2) 正确代入正态密度公式（含 $\\frac{1}{\\sigma}$ 因子！）算出 $Y = 0$ 相对似然 $\\approx 0.6065$", score: 3 },
            { label: "(2) 正确算出 $Y = 1$ 相对似然 $0.5 \\times 0.8825 \\approx 0.4413$", score: 3 },
            { label: "(2) 正确比较大小并判为 $Y = 0$（注意未漏掉前置系数 $\\frac{1}{\\sigma}$）", score: 2 }
          ]
        }
      ]
    }
  ];
})(window);
