(function (global) {
  /**
   * 机器学习 PPT 分章知识点总结、必掌握清单与经典例题（第 1 ~ 5 讲）
   * 严格依据课程 PPT（第1讲~第5讲）整理
   */
  global.ML_NOTES_PART1 = [
    {
      chapterNum: 1,
      id: "ml-note-ch1",
      shortTitle: "第1讲 机器学习概述",
      title: "第1讲 · 机器学习概述与鸢尾花实战全流程",
      summary:
        "本章从经典编程范式与机器学习范式的对比切入，梳理 AI / ML / DL 的包含关系与四大核心学习范式（监督、无监督、半监督、强化学习）；通过鸢尾花（Iris）端到端项目完整演示「加载与EDA → 数据集划分（含分层抽样）→ 特征缩放 → 模型训练与预测 → 评估与超参数调优 → 最终测试集评估」的 8 步标准流程；最后总结 NFL 定理、奥卡姆剃刀、数据决定上限及数据泄露等三大工程陷阱。",
      flowDiagram:
        "原始数据 $(X, Y)$\n" +
        "  ├─► 1. EDA 探索（head / info / describe / 箱线图）\n" +
        "  ├─► 2. 划分数据：train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)\n" +
        "  ├─► 3. 特征缩放：scaler.fit_transform(X_train) ──► scaler.transform(X_test)  [防数据泄露!]\n" +
        "  ├─► 4. 训练预测：model.fit(X_train_scaled, y_train) ──► model.predict(X_test_scaled)\n" +
        "  └─► 5. 调优评估：GridSearchCV / $K$ 折交叉验证（选超参数）──► 测试集仅最终评估一次",
      mustMaster: [
        {
          category: "概念与范式",
          title: "编程范式、AI/ML/DL 与四大学习范式",
          points: [
            "经典编程：规则 + 数据 → 答案；机器学习：数据 + 答案 → 规则（模型 $f$，使 $f(X) \\approx Y$）。",
            "包含关系：人工智能 (AI) $\\supset$ 机器学习 (ML) $\\supset$ 深度学习 (DL)。本质是「万物皆矩阵」：特征矩阵 $X \\in \\mathbb{R}^{m \\times n}$，标签向量 $y \\in \\mathbb{R}^m$。",
            "监督学习（有标签）：分类（离散类别，如垃圾邮件、医疗诊断）与回归（连续数值，如房价、气温预测）。",
            "无监督学习（无标签）：聚类（客户分群、新闻主题发现）与降维（PCA 数据可视化与压缩）。",
            "半监督学习（少量有标签 + 大量无标签，降标注成本）；强化学习（智能体与环境交互、试错最大化累计奖励，如 AlphaGo、自动驾驶）。"
          ]
        },
        {
          category: "数据划分与预处理",
          title: "三集划分、分层抽样与特征缩放（必考计算+代码）",
          points: [
            "训练集（学习模型参数）、验证集（选择模型与调整超参数）、测试集（完全隔离，仅最终客观评估泛化能力）。",
            "分层抽样 stratify=y：保持训练集和测试集各类别比例与原数据集一致，避免类别不平衡导致某类抽样过少甚至缺失。",
            "随机种子 random_state=42：固定伪随机划分结果，保证实验可复现性（Reproducibility）。",
            "标准化（Z-score）：$x' = \\frac{x - \\mu}{\\sigma}$，处理后均值 $= 0$、标准差 $= 1$，对异常值相对鲁棒；适用于 KNN、SVM、线性模型、PCA、神经网络。",
            "归一化（Min-Max）：$x' = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}$，压缩到 $[0, 1]$，缺点是对异常值（outliers）极其敏感。",
            "防数据泄露铁律：StandardScaler 只能在训练集上 fit（fit_transform），再将同一套均值/方差直接 transform 到测试集，严禁对全集先 fit 再划分！"
          ]
        },
        {
          category: "调优与理论原则",
          title: "参数 vs 超参数、调优方法与三大陷阱",
          points: [
            "模型参数（Parameters）：训练中从数据自动学得（如线性回归权重 $w$ 与偏置 $b$、神经网络权值）；超参数（Hyperparameters）：训练前人为设定（如 KNN 的 $K$、学习率、树深度）。",
            "超参数搜索：网格搜索 GridSearchCV（穷举所有组合，搭配 $K$ 折交叉验证）与随机搜索 RandomizedSearchCV（大空间更高效）。",
            "三大核心思想：没有免费午餐定理（NFL，不存在对所有问题都最优的万能算法）；奥卡姆剃刀（同等性能选更简单模型）；数据与特征决定上限，算法逼近上限。",
            "三大常见陷阱：① 数据泄露（测试集信息提前混入预处理/训练）；② 不合适评估指标（极度不平衡数据如罕见病/新冠检测，单纯追求准确率会得到全预测阴性的无用模型）；③ 混淆相关性与因果性。"
          ]
        },
        {
          category: "核心公式与 API",
          title: "必背公式与 sklearn 关键接口",
          points: [
            "Z-score 标准化：$z = \\frac{x - \\mu}{\\sigma}$；Min-Max 归一化：$x_{\\mathrm{norm}} = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}$。",
            "准确率：$\\mathrm{Accuracy} = \\frac{\\text{正确预测样本数}}{\\text{总样本数}} = \\frac{\\mathrm{TP} + \\mathrm{TN}}{\\mathrm{TP} + \\mathrm{TN} + \\mathrm{FP} + \\mathrm{FN}}$。",
            "关键 API：load_iris()、train_test_split(X, y, test_size=0.3, stratify=y, random_state=42)、StandardScaler()、MinMaxScaler()、accuracy_score(y_true, y_pred)、GridSearchCV(estimator, param_grid, cv=5)。"
          ]
        }
      ],
      examples: [
        {
          type: "计算例题",
          title: "例1.1：Z-score 标准化与 Min-Max 归一化对比（含异常值影响）",
          problem:
            "某特征在 4 个训练样本上的取值为 $x = [10, 20, 30, 40]$（母体标准差按总体 $\\sigma$ 计算，$\\sqrt{125} \\approx 11.18$）。\n(1) 分别计算该组数据的 Z-score 标准化值与 Min-Max 归一化值；\n(2) 若此时混入一个异常样本值 $100$（变为 $[10, 20, 30, 40, 100]$），试分析 Min-Max 归一化后的结果变化及原因。",
          solution:
            "【解析与计算】\n" +
            "(1) 原数据 $[10, 20, 30, 40]$：\n" +
            "  • 均值 $\\mu = \\frac{10 + 20 + 30 + 40}{4} = 25$\n" +
            "  • 方差 $\\sigma^2 = \\frac{(10 - 25)^2 + (20 - 25)^2 + (30 - 25)^2 + (40 - 25)^2}{4} = \\frac{225 + 25 + 25 + 225}{4} = 125$，故 $\\sigma = \\sqrt{125} \\approx 11.18$\n" +
            "  • Z-score 标准化：$z_i = \\frac{x_i - 25}{11.18}$\n" +
            "    $\\to [-1.34,\\, -0.45,\\, +0.45,\\, +1.34]$（均值为 $0$，标准差为 $1$）\n" +
            "  • Min-Max 归一化（$x_{\\min} = 10$，$x_{\\max} = 40$，极差 $= 30$）：$x'_i = \\frac{x_i - 10}{30}$\n" +
            "    $\\to [0.00,\\, 0.33,\\, 0.67,\\, 1.00]$\n\n" +
            "(2) 混入异常值 $100$ 后，$x_{\\min} = 10$，$x_{\\max} = 100$（极差变为 $90$）：\n" +
            "  • Min-Max 归一化结果变为：$[0.00,\\, 0.11,\\, 0.22,\\, 0.33,\\, 1.00]$\n" +
            "  • 结论：原来的 4 个正常样本被严重挤压进 $[0, 0.33]$ 的狭窄区间，特征区分度大幅下降。这正印证了 PPT 中「Min-Max 归一化对异常值极其敏感，含异常值时优先考虑 Z-score 标准化」的核心结论。"
        },
        {
          type: "代码例题",
          title: "例1.2：鸢尾花（Iris）端到端分类全流程（无数据泄露标准写法）",
          problem:
            "基于 scikit-learn 写出鸢尾花分类的完整标准流程：加载 Iris 数据集，按 7:3 分层划分训练/测试集（固定随机种子 42），使用 StandardScaler 标准化（杜绝数据泄露），训练 $K = 5$ 的 KNN 分类器并在测试集上输出准确率。",
          solution:
            "from sklearn.datasets import load_iris\n" +
            "from sklearn.model_selection import train_test_split\n" +
            "from sklearn.preprocessing import StandardScaler\n" +
            "from sklearn.neighbors import KNeighborsClassifier\n" +
            "from sklearn.metrics import accuracy_score\n\n" +
            "# 1. 加载数据（X: 150×4, y: 150）\n" +
            "iris = load_iris()\n" +
            "X, y = iris.data, iris.target\n\n" +
            "# 2. 分层划分训练集与测试集（30% 测试集，stratify=y 保持 3 类 1:1:1 比例）\n" +
            "X_train, X_test, y_train, y_test = train_test_split(\n" +
            "    X, y, test_size=0.3, stratify=y, random_state=42\n" +
            ")\n\n" +
            "# 3. 特征缩放：仅在训练集 fit_transform，测试集只做 transform！\n" +
            "scaler = StandardScaler()\n" +
            "X_train_scaled = scaler.fit_transform(X_train)\n" +
            "X_test_scaled = scaler.transform(X_test)\n\n" +
            "# 4. 模型训练与预测评估\n" +
            "knn = KNeighborsClassifier(n_neighbors=5)\n" +
            "knn.fit(X_train_scaled, y_train)\n" +
            "y_pred = knn.predict(X_test_scaled)\n" +
            "print('测试集准确率:', accuracy_score(y_test, y_pred))\n\n" +
            "【易错提醒】切勿先 scaler.fit_transform(X) 再 train_test_split，否则测试集的均值/方差会泄露到训练过程。"
        }
      ]
    },
    {
      chapterNum: 2,
      id: "ml-note-ch2",
      shortTitle: "第2讲 K近邻法",
      title: "第2讲 · K近邻法（KNN）与 KD 树加速搜索",
      summary:
        "KNN 是一种无显式训练过程的「惰性学习（Lazy Learning）」非参数方法，核心三要素为：距离度量（$L_p$ 闵氏距离族）、$K$ 值选择（偏差-方差 / 近似误差-估计误差权衡）和分类决策规则（多数表决/距离加权；回归取平均）。当数据规模大时，朴素线性扫描复杂度高达 $O(N)$，需要构建 KD 树将平均查找复杂度降至 $O(\\log N)$，但在极高维空间会退化（维数灾难），需采用近似最近邻（ANN）。",
      flowDiagram:
        "新样本 $x$ ──► 特征缩放（必做! 消除量纲主导）\n" +
        "         ├─► 搜索近邻：小数据线性扫描 $O(N)$ / 低维大数据 KD 树回溯 $O(\\log N)$ / 高维 ANN\n" +
        "         ├─► 找最近 $K$ 个点（基于 $L_p$ 距离：$L_1$ 曼哈顿 / $L_2$ 欧氏 / $L_\\infty$ 切比雪夫）\n" +
        "         └─► 决策规则：分类 → 多数表决（或距离反比加权）；回归 → $K$ 近邻目标值平均",
      mustMaster: [
        {
          category: "核心三要素",
          title: "距离度量、K 值选择与决策规则",
          points: [
            "闵可夫斯基距离（$L_p$ 距离）：$L_p(x_i, x_j) = \\left(\\sum_{l=1}^{n} \\left|x_i^{(l)} - x_j^{(l)}\\right|^p\\right)^{\\frac{1}{p}}$（$p \\ge 1$）。",
            "三大特例：$p = 1$ 为曼哈顿距离 $\\sum_{l=1}^{n} |x_i^{(l)} - x_j^{(l)}|$；$p = 2$ 为欧氏距离 $\\sqrt{\\sum_{l=1}^{n} (x_i^{(l)} - x_j^{(l)})^2}$；$p = \\infty$ 为切比雪夫距离 $\\max_l |x_i^{(l)} - x_j^{(l)}|$。",
            "核心结论（例3.1）：不同的距离度量（如 $p = 1, 2, \\infty$）所确定的最近邻点可能是不同的！",
            "$K$ 值对误差的影响：$K$ 过小 → 近似误差小、估计误差大，对噪声极敏感，易过拟合（决策边界复杂）；$K$ 过大 → 估计误差小、近似误差大，易欠拟合（极端 $K = N$ 时永远预测训练集多数类）。二分类常选奇数防止平票，通过交叉验证选最优 $K$。",
            "分类常用多数表决规则（等价于 0-1 损失下的经验风险最小化）；也可用距离倒数加权（weights='distance'）。回归任务对 $K$ 个近邻的标签求均值或加权均值。"
          ]
        },
        {
          category: "KD 树构造与搜索",
          title: "平衡 KD 树构建与回溯剪枝（高频计算题）",
          points: [
            "构造规则：在 $k$ 维空间轮流选切分坐标轴 $l = (\\mathrm{depth} \\bmod k) + 1$（或选方差最大维度），找当前区域内所有点在第 $l$ 维的「中位数」作为切分点存入节点，小于中位数的归左子树，大于的归右子树，递归直至子区域无点。",
            "偶数个点中位数约定（教材例3.2）：取排序后中间偏右的点（索引 $\\lfloor n/2 \\rfloor$，从 $0$ 计）。",
            "KD 树最近邻搜索三步：① 从根节点向下递归，按目标点对应坐标与切分值比较，一路走到叶节点作为当前最近点；② 向上回溯父节点，检查父节点是否更近并更新；③ 以目标点为圆心、当前最近距离 $r$ 为半径画超球体，判断是否与父节点的切分超平面相交（即 $|x_{\\mathrm{target}}^{(l)} - x_{\\mathrm{node}}^{(l)}| < r$）：相交则必须进入另一子树搜索，不相交则直接剪枝跳过！",
            "复杂度对比：线性扫描 $O(N)$；平衡 KD 树平均查找复杂度 $O(\\log N)$；但当维度 $D$ 很大（如 $D \\ge 20$ 或 $N \\ll 2^D$）时，超球体几乎与所有超平面相交，KD 树退化为 $O(N)$ 线性扫描，此时应改用 ANN（近似最近邻，如 LSH、HNSW）。"
          ]
        },
        {
          category: "优缺点与 sklearn",
          title: "惰性学习特性与 sklearn 参数",
          points: [
            "KNN 属于非参数模型、惰性学习：训练阶段几乎耗时为 0（仅存储数据或建树），预测阶段计算量与内存开销大。",
            "特征缩放必做：若不缩放，量纲大的特征（如年薪 vs 年龄）会完全主导距离计算。",
            "KNeighborsClassifier 核心参数：n_neighbors（默认 5）、weights（'uniform' 等权 / 'distance' 距离反比加权）、algorithm（'auto'/'kd_tree'/'ball_tree'/'brute'）、leaf_size（默认 30，影响建树与查询速度）、$p$（默认 2 即欧氏距离，$p = 1$ 为曼哈顿）、metric（默认 'minkowski'）。",
            "预测概率方法：predict_proba(X) 返回属于各类别的概率分布（近邻投票占比），predict(X) 返回预测类别。回归使用 KNeighborsRegressor。"
          ]
        }
      ],
      examples: [
        {
          type: "计算例题",
          title: "例2.1（PPT 例3.1）：不同 $L_p$ 距离确定的最近邻点不同",
          problem:
            "已知二维平面上 3 个点：$x_1 = (1, 1)^{\\mathrm{T}}$，$x_2 = (5, 1)^{\\mathrm{T}}$，$x_3 = (4, 4)^{\\mathrm{T}}$。试分别在 $p = 1$（曼哈顿）、$p = 2$（欧氏）、$p = 3$、$p = \\infty$（切比雪夫）下，求出距离 $x_1$ 最近的邻点。",
          solution:
            "【解析与计算】\n" +
            "先计算坐标差绝对值：\n" +
            "  • $x_1$ 与 $x_2$：$|\\Delta x| = |1 - 5| = 4$，$|\\Delta y| = |1 - 1| = 0$\n" +
            "  • $x_1$ 与 $x_3$：$|\\Delta x| = |1 - 4| = 3$，$|\\Delta y| = |1 - 4| = 3$\n\n" +
            "1) 对于任意 $p \\ge 1$，$L_p(x_1, x_2) = \\left(4^p + 0^p\\right)^{\\frac{1}{p}} = 4$。\n" +
            "2) 计算 $L_p(x_1, x_3)$：\n" +
            "  • $p = 1$（曼哈顿）：$L_1(x_1, x_3) = 3 + 3 = 6 > 4 \\implies$ 最近邻是 $x_2$\n" +
            "  • $p = 2$（欧氏）：$L_2(x_1, x_3) = \\sqrt{3^2 + 3^2} = \\sqrt{18} \\approx 4.24 > 4 \\implies$ 最近邻是 $x_2$\n" +
            "  • $p = 3$：$L_3(x_1, x_3) = \\sqrt[3]{27 + 27} = \\sqrt[3]{54} \\approx 3.78 < 4 \\implies$ 最近邻变为 $x_3$！\n" +
            "  • $p = \\infty$（切比雪夫）：$L_\\infty(x_1, x_3) = \\max(3, 3) = 3 < 4 \\implies$ 最近邻是 $x_3$！\n\n" +
            "【结论】$p = 1, 2$ 时 $x_2$ 更近；$p \\ge 3$（含 $p = \\infty$）时 $x_3$ 更近。距离度量的选择会直接改变 KNN 的预测结果。"
        },
        {
          type: "计算例题",
          title: "例2.2（PPT 例3.2）：二维数据集构造平衡 KD 树并搜索目标点 $(2, 5)$ 的近邻",
          problem:
            "给定二维训练集 $T = \\{(2,3),\\, (5,4),\\, (9,6),\\, (4,7),\\, (8,1),\\, (7,2)\\}$。\n(1) 按教材规则（偶数取偏右中位数，轮流按 $x$ 轴、$y$ 轴切分）构造平衡 KD 树；\n(2) 演示查找目标点 $q = (2, 5)$ 的 $k = 2$ 近邻点的回溯过程。",
          solution:
            "【(1) 平衡 KD 树构造】\n" +
            "• 第 0 层（按 $x$ 轴切分）：6 个点按 $x$ 排序为 $(2,3), (4,7), (5,4), (7,2), (8,1), (9,6)$，中位数（第 4 个）为根节点 $(7,2)$，切分面 $x = 7$。\n" +
            "  - 左子集（$x < 7$）：$\\{(2,3), (5,4), (4,7)\\}$\n" +
            "  - 右子集（$x > 7$）：$\\{(8,1), (9,6)\\}$\n" +
            "• 第 1 层（按 $y$ 轴切分）：\n" +
            "  - 左子集按 $y$ 排序：$(2,3), (5,4), (4,7) \\to$ 中位数 $(5,4)$，切分面 $y = 4$；左叶 $(2,3)$，右叶 $(4,7)$。\n" +
            "  - 右子集按 $y$ 排序：$(8,1), (9,6) \\to$ 偏右中位数 $(9,6)$，切分面 $y = 6$；左叶 $(8,1)$，右空。\n" +
            "  树结构：根 $(7,2)$ ─左→ $(5,4)$[左 $(2,3)$, 右 $(4,7)$]；─右→ $(9,6)$[左 $(8,1)$]。\n\n" +
            "【(2) 查找 $q = (2, 5)$ 的 $k = 2$ 最近邻】\n" +
            "• 步骤一（向下到叶）：$q_x = 2 < 7$ 进左子树 $(5,4)$；$q_y = 5 > 4$ 进右叶 $(4,7)$。\n" +
            "  计算 $d(q, (4,7)) = \\sqrt{(2 - 4)^2 + (5 - 7)^2} = \\sqrt{8} \\approx 2.83$。当前近邻表：$[(4,7): 2.83]$。\n" +
            "• 步骤二（回溯父节点 $(5,4)$）：$d(q, (5,4)) = \\sqrt{(2 - 5)^2 + (5 - 4)^2} = \\sqrt{10} \\approx 3.16$。\n" +
            "  因为需要 $k = 2$ 个点，收满两个：$[(4,7): 2.83,\\, (5,4): 3.16]$，当前最大半径 $r = 3.16$。\n" +
            "• 步骤三（检查 $(5,4)$ 的切分面 $y = 4$）：$|5 - 4| = 1 < 3.16$，超球体与 $y = 4$ 相交！进入另一子树 $(2,3)$：\n" +
            "  $d(q, (2,3)) = \\sqrt{(2 - 2)^2 + (5 - 3)^2} = 2.00 < 3.16 \\to$ 替换掉 $(5,4)$！\n" +
            "  更新近邻表：$[(2,3): 2.00,\\, (4,7): 2.83]$，当前最大半径 $r = 2.83$。\n" +
            "• 步骤四（回溯根节点 $(7,2)$）：$d(q, (7,2)) = \\sqrt{25 + 9} = \\sqrt{34} \\approx 5.83 > 2.83$；检查切分面 $x = 7$：$|2 - 7| = 5 > 2.83$，不相交！直接剪枝，无需搜索右子树。\n" +
            "  最终 $k = 2$ 最近邻为 $(2,3)$（距离 $2$）和 $(4,7)$（距离 $\\sqrt{8}$）。"
        }
      ]
    },
    {
      chapterNum: 3,
      id: "ml-note-ch3",
      shortTitle: "第3讲 朴素贝叶斯",
      title: "第3讲 · 朴素贝叶斯（生成模型与拉普拉斯平滑）",
      summary:
        "朴素贝叶斯是基于贝叶斯定理与「特征条件独立性假设」的经典生成式分类模型。它通过学习联合概率分布 $P(X, Y) = P(Y)\\prod P(X^{(j)} \\mid Y)$ 来求最大后验概率类别；参数估计支持极大似然估计（MLE）和贝叶斯估计（拉普拉斯平滑 $\\lambda = 1$，彻底解决训练集中未出现某特征值导致的零概率灾难）。在 sklearn 中针对不同特征分布提供了四大常用实现。",
      flowDiagram:
        "贝叶斯定理：$P(Y = c_k \\mid X = x) = \\frac{P(Y = c_k) \\cdot P(X = x \\mid Y = c_k)}{P(X = x)}$\n" +
        "  ├─► 朴素假设（条件独立）：$P(X = x \\mid Y = c_k) = \\prod_{j=1}^{n} P(X^{(j)} = x^{(j)} \\mid Y = c_k)$\n" +
        "  ├─► 分类决策（忽略常量分母 $P(X)$）：$y = \\argmax_{c_k} P(Y = c_k) \\prod_{j=1}^{n} P(X^{(j)} = x^{(j)} \\mid Y = c_k)$\n" +
        "  └─► 零概率救星（拉普拉斯平滑 $\\lambda = 1$）：分子 $+\\lambda$，先验分母 $+K\\lambda$，条件概率分母 $+S_j\\lambda$",
      mustMaster: [
        {
          category: "定理与假设",
          title: "贝叶斯定理、条件独立假设与生成式本质",
          points: [
            "贝叶斯公式四项含义：$P(Y \\mid X)$ 为后验概率（目标）、$P(Y)$ 为先验概率、$P(X \\mid Y)$ 为似然（类条件概率）、$P(X)$ 为证据（归一化常数，比较各类后验大小时可省略）。",
            "「朴素（Naive）」的含义：假设在给定类别 $Y = c_k$ 的条件下，各个特征 $X^{(1)}, X^{(2)}, \\ldots, X^{(n)}$ 相互条件独立。",
            "条件独立假设的作用：将需要估计的参数量从指数级 $O(K \\prod S_j)$ 骤降至线性级 $O(K \\sum S_j)$，极大缓解维数灾难与样本稀疏问题，代价是牺牲了一定特征关联精度。",
            "生成式模型 vs 判别式模型：朴素贝叶斯先估计联合概率 $P(X, Y) = P(Y)P(X \\mid Y)$ 再求后验，属于生成模型；逻辑回归/SVM/感知机直接学决策边界或 $P(Y \\mid X)$，属于判别模型。",
            "后验概率最大化等价于 0-1 损失函数下的期望风险最小化。"
          ]
        },
        {
          category: "参数估计与平滑",
          title: "极大似然估计（MLE）与贝叶斯估计（拉普拉斯平滑）",
          points: [
            "极大似然估计（MLE）：$P(Y = c_k) = \\frac{\\mathrm{count}(Y = c_k)}{N}$；$P(X^{(j)} = a_{jl} \\mid Y = c_k) = \\frac{\\mathrm{count}(X^{(j)} = a_{jl},\\, Y = c_k)}{\\mathrm{count}(Y = c_k)}$。",
            "MLE 的致命缺陷：若测试样本的某个特征值在某类训练样本中从未出现，对应条件概率为 $0$，连乘导致整个后验概率变为 $0$，彻底抹杀其他强特征的证据！",
            "贝叶斯估计（平滑系数 $\\lambda \\ge 0$）：\n  • 先验概率：$P_\\lambda(Y = c_k) = \\frac{\\mathrm{count}(Y = c_k) + \\lambda}{N + K\\lambda}$（$K$ 为类别总数）\n  • 条件概率：$P_\\lambda(X^{(j)} = a_{jl} \\mid Y = c_k) = \\frac{\\mathrm{count}(X^{(j)} = a_{jl},\\, Y = c_k) + \\lambda}{\\mathrm{count}(Y = c_k) + S_j\\lambda}$（$S_j$ 为第 $j$ 个特征的可能取值个数！）",
            "当 $\\lambda = 1$ 时称为拉普拉斯平滑（Laplace Smoothing）；当 $\\lambda = 0$ 时退化为极大似然估计。",
            "工程防下溢技巧：连乘许多小数容易浮点数下溢，实际代码（sklearn）常转为对数概率相加：$\\log P(c_k) + \\sum_j \\log P(x^{(j)} \\mid c_k)$。"
          ]
        },
        {
          category: "sklearn 四大分类器",
          title: "GaussianNB / MultinomialNB / BernoulliNB / CategoricalNB 选型",
          points: [
            "GaussianNB（高斯朴素贝叶斯）：适用于连续数值特征，假设特征在各类下服从高斯（正态）分布，估计均值 $\\mu$ 与方差 $\\sigma^2$。",
            "MultinomialNB（多项式朴素贝叶斯）：适用于离散计数/词频特征（如文本分类的词袋计数或 TF-IDF），要求特征值非负，参数 alpha 控制平滑系数（默认 1.0）。",
            "BernoulliNB（伯努利朴素贝叶斯）：适用于二值（0/1）布尔特征（如某词是否出现），显式惩罚未出现的词；支持 binarize 参数自动二值化。",
            "CategoricalNB（类别型朴素贝叶斯）：适用于离散无序类别特征（如教材例 4.1 的 $X_1 \\in \\{1, 2, 3\\},\\, X_2 \\in \\{S, M, L\\}$），每个特征有各自 $S_j$ 个取值。"
          ]
        }
      ],
      examples: [
        {
          type: "计算例题",
          title: "例3.1（PPT 例4.1 & 例4.2）：极大似然估计 vs 拉普拉斯平滑完整手算",
          problem:
            "给定 15 条训练数据（$X_1 \\in \\{1, 2, 3\\}$，$X_2 \\in \\{S, M, L\\}$，$Y \\in \\{+1, -1\\}$）：\n" +
            "• $Y = +1$ 共 9 条：$(1,M), (1,M), (2,S), (2,M), (2,L), (2,L), (3,L), (3,M), (3,M)$\n" +
            "• $Y = -1$ 共 6 条：$(1,S), (1,S), (1,M), (2,S), (2,M), (3,L)$\n" +
            "（统计频次：$Y = +1$ 中 $X_1 = 2$ 有 4 次、$X_2 = S$ 有 1 次；$Y = -1$ 中 $X_1 = 2$ 有 2 次、$X_2 = S$ 有 3 次）\n" +
            "试分别用 (1) 极大似然估计（$\\lambda = 0$）和 (2) 拉普拉斯平滑（$\\lambda = 1$）预测 $x = (2, S)^{\\mathrm{T}}$ 的类别。",
          solution:
            "【(1) 极大似然估计（$\\lambda = 0$）】\n" +
            "• 先验概率：$P(Y = +1) = \\frac{9}{15} = \\frac{3}{5}$；$P(Y = -1) = \\frac{6}{15} = \\frac{2}{5}$\n" +
            "• 条件概率：\n" +
            "  $Y = +1$：$P(X_1 = 2 \\mid Y = +1) = \\frac{4}{9}$，$P(X_2 = S \\mid Y = +1) = \\frac{1}{9}$\n" +
            "  $Y = -1$：$P(X_1 = 2 \\mid Y = -1) = \\frac{2}{6} = \\frac{1}{3}$，$P(X_2 = S \\mid Y = -1) = \\frac{3}{6} = \\frac{1}{2}$\n" +
            "• 计算分子（正比于后验）：\n" +
            "  $Y = +1$：$\\frac{9}{15} \\times \\frac{4}{9} \\times \\frac{1}{9} = \\frac{4}{135} \\approx 0.0296$\n" +
            "  $Y = -1$：$\\frac{6}{15} \\times \\frac{2}{6} \\times \\frac{3}{6} = \\frac{1}{15} = \\frac{9}{135} \\approx 0.0667$\n" +
            "• 因为 $\\frac{9}{135} > \\frac{4}{135}$，故预测 $y = -1$。\n\n" +
            "【(2) 贝叶斯估计 / 拉普拉斯平滑（$\\lambda = 1$）】\n" +
            "注意取值个数：$K = 2$（$Y$ 有 2 类），$S_1 = 3$（$X_1 \\in \\{1,2,3\\}$），$S_2 = 3$（$X_2 \\in \\{S,M,L\\}$）！\n" +
            "• 先验概率（分母 $N + K\\lambda = 15 + 2 \\times 1 = 17$）：\n" +
            "  $P(Y = +1) = \\frac{9 + 1}{17} = \\frac{10}{17}$；$P(Y = -1) = \\frac{6 + 1}{17} = \\frac{7}{17}$\n" +
            "• 条件概率（分母 $\\mathrm{count}(Y) + S_j\\lambda$）：\n" +
            "  $Y = +1$（分母 $9 + 3 = 12$）：$P(X_1 = 2 \\mid +1) = \\frac{4 + 1}{12} = \\frac{5}{12}$；$P(X_2 = S \\mid +1) = \\frac{1 + 1}{12} = \\frac{2}{12}$\n" +
            "  $Y = -1$（分母 $6 + 3 = 9$）：$P(X_1 = 2 \\mid -1) = \\frac{2 + 1}{9} = \\frac{3}{9}$；$P(X_2 = S \\mid -1) = \\frac{3 + 1}{9} = \\frac{4}{9}$\n" +
            "• 计算分子：\n" +
            "  $Y = +1$：$\\frac{10}{17} \\times \\frac{5}{12} \\times \\frac{2}{12} = \\frac{100}{2448} \\approx 0.0408$\n" +
            "  $Y = -1$：$\\frac{7}{17} \\times \\frac{3}{9} \\times \\frac{4}{9} = \\frac{84}{1377} \\approx 0.0610$\n" +
            "• 因为 $0.0610 > 0.0408$，依然预测 $y = -1$。\n" +
            "【高频易错点】拉普拉斯平滑中，先验分母加的是 $K\\lambda$（类别数），条件概率分母加的是 $S_j\\lambda$（该特征的可能取值个数），千万不要统一加 $2$ 或统一加 $N$！"
        },
        {
          type: "计算例题",
          title: "例3.2（PPT 垃圾邮件分类）：零概率问题与平滑前后对比",
          problem:
            "已知训练语料共 10 封邮件（6 封正常、4 封垃圾），词表大小 $V = 4$（{'优惠', '会议', '中奖', '报告'}）。\n" +
            "• 正常邮件总词次 12：'会议'出现 6 次，'报告'出现 5 次，'优惠'出现 1 次，'中奖'出现 0 次。\n" +
            "• 垃圾邮件总词次 8： '优惠'出现 4 次，'中奖'出现 3 次，'会议'出现 1 次，'报告'出现 0 次。\n" +
            "现收到一封新邮件包含词 ['会议', '中奖']，分别用不平滑与拉普拉斯平滑（$\\alpha = 1$，多项式模型）判断其类别。",
          solution:
            "【解析与计算】\n" +
            "(1) 不平滑（MLE）：\n" +
            "  • $P(\\text{正常}) \\cdot P(\\text{会议} \\mid \\text{正常}) \\cdot P(\\text{中奖} \\mid \\text{正常}) = \\frac{6}{10} \\times \\frac{6}{12} \\times \\frac{0}{12} = 0$（零概率灾难！）\n" +
            "  • $P(\\text{垃圾}) \\cdot P(\\text{会议} \\mid \\text{垃圾}) \\cdot P(\\text{中奖} \\mid \\text{垃圾}) = \\frac{4}{10} \\times \\frac{1}{8} \\times \\frac{3}{8} = 0.01875$\n" +
            "  结果：正常类因单次未见词直接归零，判为垃圾邮件。\n\n" +
            "(2) 拉普拉斯平滑（多项式模型，词表大小 $V = 4$，$\\alpha = 1$）：\n" +
            "  • 先验：$P(\\text{正常}) = \\frac{6}{10} = 0.6$，$P(\\text{垃圾}) = \\frac{4}{10} = 0.4$（文本分类中先验通常直接用频率或也可平滑）\n" +
            "  • 正常类（分母 $12 + 4 = 16$）：$P(\\text{会议} \\mid \\text{正常}) = \\frac{6 + 1}{16} = \\frac{7}{16}$，$P(\\text{中奖} \\mid \\text{正常}) = \\frac{0 + 1}{16} = \\frac{1}{16}$\n" +
            "    得分 $= 0.6 \\times \\frac{7}{16} \\times \\frac{1}{16} = \\frac{4.2}{256} \\approx 0.0164$\n" +
            "  • 垃圾类（分母 $8 + 4 = 12$）：$P(\\text{会议} \\mid \\text{垃圾}) = \\frac{1 + 1}{12} = \\frac{2}{12}$，$P(\\text{中奖} \\mid \\text{垃圾}) = \\frac{3 + 1}{12} = \\frac{4}{12}$\n" +
            "    得分 $= 0.4 \\times \\frac{2}{12} \\times \\frac{4}{12} = \\frac{3.2}{144} \\approx 0.0222$\n" +
            "  • $0.0222 > 0.0164$，仍判为垃圾邮件，但正常类不再是荒谬的 $0$ 概率。"
        }
      ]
    },
    {
      chapterNum: 4,
      id: "ml-note-ch4",
      shortTitle: "第4讲 线性回归",
      title: "第4讲 · 线性回归、优化求解与正则化",
      summary:
        "线性回归通过特征的线性组合 $f(x) = w^{\\mathrm{T}}x + b$ 拟合连续目标值，采用均方误差（MSE）作为严格凸代价函数。求解分为迭代式的梯度下降法（BGD / SGD / MBGD）与闭式解的正规方程法 $w = (X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}y$。为解决高方差过拟合问题，引入 L2 岭回归（Ridge，权重衰减）、L1 套索回归（Lasso，稀疏特征选择）与弹性网络（Elastic Net），并配合 MAE/MSE 等指标评估。",
      flowDiagram:
        "线性模型 $f(x) = w^{\\mathrm{T}}x + b$ ──► 代价函数 $J(w) = \\frac{1}{2m}\\sum_{i=1}^{m}\\left(h_w(x^{(i)}) - y^{(i)}\\right)^2$（凸函数，全局唯一最小）\n" +
        "  ├─► 求解方法 1：梯度下降（同步更新 $\\theta_j \\leftarrow \\theta_j - \\alpha\\frac{\\partial J}{\\partial \\theta_j}$），复杂度 $O(kmn)$，适合大样本/高维\n" +
        "  ├─► 求解方法 2：正规方程 $w = (X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}y$，无需学习率/缩放，复杂度 $O(n^3)$，适合 $n < 10^4$\n" +
        "  └─► 防过拟合正则化：Ridge ($L_2$，闭式解 $(X^{\\mathrm{T}}X + \\alpha A)^{-1}X^{\\mathrm{T}}y$) / Lasso ($L_1$，稀疏选特征) / ElasticNet",
      mustMaster: [
        {
          category: "三函数与求解",
          title: "损失/代价/目标函数辨析 + 梯度下降 vs 正规方程",
          points: [
            "三函数辨析（PPT高频概念）：损失函数（Loss）针对「单个样本」的误差；代价函数（Cost）是「整个训练集」上损失的均值/总和；目标函数（Objective）= 代价函数 + 正则项，是最终优化的总表达式。",
            "MSE 代价函数是关于参数 $w$ 的凸函数（碗状），因此梯度下降不会陷入局部极小值，必能找到全局最优解。",
            "梯度下降三变体：BGD（全批量：方向准但大数据集极慢）、SGD（单样本随机：极快且易跳出非凸局部最优，但震荡难精确收敛，需学习率衰减）、MBGD（小批量：工程主流，兼顾效率与稳定）。",
            "学习率 $\\alpha$ 影响：过小收敛极慢；过大在谷底来回震荡甚至发散（梯度爆炸）。所有参数必须「同步更新」。",
            "正规方程法：令 $\\nabla_w J(w) = 0$ 得 $w = (X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}y$。优点：一步到位、无需选 $\\alpha$、无需迭代、无需特征缩放；缺点：求逆复杂度 $O(n^3)$，特征数 $n$ 极大时太慢，且 $X^{\\mathrm{T}}X$ 不可逆（特征共线性或 $m < n$）时需用伪逆或加正则项。"
          ]
        },
        {
          category: "过拟合与正则化",
          title: "偏差-方差权衡与 Ridge / Lasso / ElasticNet 对比",
          points: [
            "欠拟合（高偏差）：训练和测试误差都高，因模型太简单；对策：增加特征/多项式阶数、减小正则化、换更复杂模型。",
            "过拟合（高方差）：训练误差极低但测试误差高，因模型记住了噪声；对策：增加训练数据、降维/特征选择、加入正则化、早停。",
            "岭回归（Ridge，$L_2$ 正则）：$J(w) = \\mathrm{MSE} + \\alpha\\sum_{j=1}^{n} w_j^2$。注意「不惩罚偏置项 $w_0$（截距）」！闭式解 $w = (X^{\\mathrm{T}}X + \\alpha A)^{-1}X^{\\mathrm{T}}y$（$A$ 左上角为 $0$，其余对角为 $1$），同时解决 $X^{\\mathrm{T}}X$ 不可逆问题。效果：将权重平滑缩小但极少恰好为 $0$。",
            "Lasso 回归（$L_1$ 正则）：$J(w) = \\mathrm{MSE} + \\alpha\\sum_{j=1}^{n} |w_j|$。几何上菱形约束边界顶点在坐标轴上，倾向产生「稀疏解」（部分权重精确为 $0$），自带「自动特征选择」功能。",
            "弹性网络（Elastic Net）：混合 $L_1$ 与 $L_2$ 正则项，参数 l1_ratio ($r$) 控制混合比例（$r = 0$ 退化为 Ridge，$r = 1$ 退化为 Lasso），适合特征间存在高度相关时做组特征选择。",
            "重要前提：使用任何正则化回归前，都必须先做特征缩放（StandardScaler），因为正则项对各权重 $w_j$ 的尺度极其敏感！"
          ]
        },
        {
          category: "评估指标与 sklearn",
          title: "MAE / MSE / $R^2$ 与 sklearn 线性回归家族",
          points: [
            "$\\mathrm{MSE} = \\frac{1}{m}\\sum_{i=1}^{m}(y_i - \\hat{y}_i)^2$（对大误差/异常值惩罚更重，可导易优化）；$\\mathrm{RMSE} = \\sqrt{\\mathrm{MSE}}$（量纲与 $y$ 一致）；$\\mathrm{MAE} = \\frac{1}{m}\\sum_{i=1}^{m}|y_i - \\hat{y}_i|$（对异常值更鲁棒）。",
            "决定系数 $R^2 = 1 - \\frac{\\sum(y_i - \\hat{y}_i)^2}{\\sum(y_i - \\bar{y})^2}$，越接近 $1$ 拟合越好，可能为负（比直接猜均值还差）。",
            "sklearn 核心类：LinearRegression（基于 SVD 伪逆求解析解）、SGDRegressor（随机梯度下降，支持 penalty='l2'/'l1'/'elasticnet'）、Ridge(alpha=...)、Lasso(alpha=...)、ElasticNet(alpha=..., l1_ratio=...)。"
          ]
        }
      ],
      examples: [
        {
          type: "计算例题",
          title: "例4.1：一元线性回归的梯度下降一步更新与正规方程闭式解",
          problem:
            "已知 3 个样本点：$(x_1 = 1, y_1 = 2)$，$(x_2 = 2, y_2 = 4)$，$(x_3 = 3, y_3 = 5)$。拟合模型 $h(x) = wx + b$，代价函数取 $J(w, b) = \\frac{1}{2m}\\sum_{i=1}^{m}(wx_i + b - y_i)^2$。\n" +
            "(1) 若初始参数 $w = 0,\\, b = 0$，学习率 $\\alpha = 0.1$，执行 1 步全批量梯度下降（BGD）同步更新，求新的 $w$ 和 $b$；\n" +
            "(2) 用正规方程法 $w_{\\mathrm{vec}} = (X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}y$ 直接求精确全局最优解（$X$ 第一列为全 $1$ 偏置列）。",
          solution:
            "【(1) 梯度下降一步更新】\n" +
            "偏导公式：$\\frac{\\partial J}{\\partial w} = \\frac{1}{m}\\sum_{i=1}^{m}(h(x_i) - y_i)x_i$，$\\frac{\\partial J}{\\partial b} = \\frac{1}{m}\\sum_{i=1}^{m}(h(x_i) - y_i)$\n" +
            "初始 $w = 0,\\, b = 0$ 时，$h(x_i)$ 均为 $0$，误差 $e_i = h(x_i) - y_i = [-2,\\, -4,\\, -5]$：\n" +
            "  • $\\frac{\\partial J}{\\partial b} = \\frac{1}{3}(-2 - 4 - 5) = -\\frac{11}{3} \\approx -3.667$\n" +
            "  • $\\frac{\\partial J}{\\partial w} = \\frac{1}{3}\\left[(-2) \\times 1 + (-4) \\times 2 + (-5) \\times 3\\right] = -\\frac{25}{3} \\approx -8.333$\n" +
            "同步更新（$\\alpha = 0.1$）：\n" +
            "  • $w_{\\mathrm{new}} = 0 - 0.1 \\times \\left(-\\frac{25}{3}\\right) = \\frac{25}{30} = \\frac{5}{6} \\approx 0.833$\n" +
            "  • $b_{\\mathrm{new}} = 0 - 0.1 \\times \\left(-\\frac{11}{3}\\right) = \\frac{11}{30} \\approx 0.367$\n\n" +
            "【(2) 正规方程精确解】\n" +
            "增广矩阵 $X = \\begin{bmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 3 \\end{bmatrix}$，$y = \\begin{bmatrix} 2 \\\\ 4 \\\\ 5 \\end{bmatrix}$：\n" +
            "  • $X^{\\mathrm{T}}X = \\begin{bmatrix} 3 & 6 \\\\ 6 & 14 \\end{bmatrix}$，行列式 $\\det(X^{\\mathrm{T}}X) = 3 \\times 14 - 6 \\times 6 = 6$\n" +
            "  • $(X^{\\mathrm{T}}X)^{-1} = \\frac{1}{6}\\begin{bmatrix} 14 & -6 \\\\ -6 & 3 \\end{bmatrix}$\n" +
            "  • $X^{\\mathrm{T}}y = \\begin{bmatrix} 2 + 4 + 5 \\\\ 1 \\times 2 + 2 \\times 4 + 3 \\times 5 \\end{bmatrix} = \\begin{bmatrix} 11 \\\\ 25 \\end{bmatrix}$\n" +
            "  • $\\begin{bmatrix} b^* \\\\ w^* \\end{bmatrix} = \\frac{1}{6}\\begin{bmatrix} 14 \\times 11 - 6 \\times 25 \\\\ -6 \\times 11 + 3 \\times 25 \\end{bmatrix} = \\frac{1}{6}\\begin{bmatrix} 4 \\\\ 9 \\end{bmatrix} = \\begin{bmatrix} \\frac{2}{3} \\\\ \\frac{3}{2} \\end{bmatrix}$\n" +
            "故全局最优回归直线为 $y = 1.5x + \\frac{2}{3}$（$\\approx 1.5x + 0.667$）。"
        },
        {
          type: "代码例题",
          title: "例4.2：Pipeline 结合 StandardScaler 与 Ridge/Lasso 回归对比",
          problem:
            "使用 sklearn 构建包含「标准化 → 岭回归（$\\alpha = 1.0$）」的完整流水线，并比较 Ridge 与 Lasso 在测试集上的 MSE 与 MAE，查看学到的系数（coef_）与截距（intercept_）。",
          solution:
            "from sklearn.pipeline import make_pipeline\n" +
            "from sklearn.preprocessing import StandardScaler\n" +
            "from sklearn.linear_model import Ridge, Lasso\n" +
            "from sklearn.metrics import mean_squared_error, mean_absolute_error\n\n" +
            "# 正则化回归前必须先标准化，make_pipeline 可自动防止数据泄露\n" +
            "ridge_model = make_pipeline(StandardScaler(), Ridge(alpha=1.0))\n" +
            "lasso_model = make_pipeline(StandardScaler(), Lasso(alpha=0.1))\n\n" +
            "ridge_model.fit(X_train, y_train)\n" +
            "lasso_model.fit(X_train, y_train)\n\n" +
            "for name, model in [('Ridge', ridge_model), ('Lasso', lasso_model)]:\n" +
            "    y_pred = model.predict(X_test)\n" +
            "    print(name, 'MSE:', mean_squared_error(y_test, y_pred),\n" +
            "          'MAE:', mean_absolute_error(y_test, y_pred))\n\n" +
            "# 查看 Lasso 产生的稀疏权重（部分为 0）\n" +
            "print('Lasso 权重:', lasso_model.named_steps['lasso'].coef_)\n" +
            "print('Lasso 截距:', lasso_model.named_steps['lasso'].intercept_)"
        }
      ]
    },
    {
      chapterNum: 5,
      id: "ml-note-ch5",
      shortTitle: "第5讲 感知机",
      title: "第5讲 · 感知机（原始形式、对偶形式与收敛性）",
      summary:
        "感知机是二分类线性判别模型（也是神经网络与 SVM 的基石），模型为 $f(x) = \\operatorname{sign}(w \\cdot x + b)$，输出空间为 $\\{+1, -1\\}$。它以「误分类点到分离超平面的总函数距离」作为损失函数，采用随机梯度下降（SGD）逐个误分类点驱动更新。本章重点掌握原始形式与对偶形式（Gram 矩阵加速）的手算迭代过程、Novikoff 收敛性定理以及解的不唯一性。",
      flowDiagram:
        "误分类判定：$y_i(w \\cdot x_i + b) \\le 0$ ──► 损失函数 $L(w, b) = -\\sum_{x_i \\in M} y_i(w \\cdot x_i + b)$\n" +
        "  ├─► 原始形式 SGD：挑误分类点 $(x_i, y_i)$ ──► $w \\leftarrow w + \\eta y_i x_i$，$b \\leftarrow b + \\eta y_i$\n" +
        "  └─► 对偶形式 SGD：预计算 Gram 矩阵 $G = [x_i \\cdot x_j]$，令 $w = \\sum \\alpha_j y_j x_j,\\, b = \\sum \\alpha_j y_j$\n" +
        "                   若 $y_i\\left(\\sum \\alpha_j y_j (x_j \\cdot x_i) + b\\right) \\le 0$ ──► $\\alpha_i \\leftarrow \\alpha_i + \\eta$，$b \\leftarrow b + \\eta y_i$",
      mustMaster: [
        {
          category: "模型与损失函数",
          title: "分离超平面、函数距离与误分类驱动损失",
          points: [
            "模型定义：$f(x) = \\operatorname{sign}(w \\cdot x + b)$，输出 $\\{+1, -1\\}$；分离超平面 $S: w \\cdot x + b = 0$，法向量为 $w$，截距为 $b$。",
            "误分类充要条件：$y_i(w \\cdot x_i + b) \\le 0$（严格来说 $< 0$，边界上点也视为未正确分离）。",
            "为何损失函数不用「误分类点总数」？因为计数函数不可导，无法用梯度下降优化。",
            "为何去掉几何距离中的 $\\frac{1}{\\|w\\|}$？因为 ① $\\frac{1}{\\|w\\|} > 0$ 不影响正负号判定；② 对感知机而言，只要所有误分类点集合 $M$ 为空，损失即为 $0$，去掉分母后损失变为简单线性函数 $L(w, b) = -\\sum_{x_i \\in M} y_i(w \\cdot x_i + b)$，梯度极其简洁：$\\nabla_w L = -\\sum y_i x_i$，$\\nabla_b L = -\\sum y_i$。"
          ]
        },
        {
          category: "原始与对偶形式",
          title: "两种迭代算法、Gram 矩阵与多解性（必考大题）",
          points: [
            "原始形式更新公式（步长/学习率 $0 < \\eta \\le 1$）：遇到误分类点 $(x_i, y_i)$ 时，$w \\leftarrow w + \\eta y_i x_i$，$b \\leftarrow b + \\eta y_i$。直观意义：把超平面向误分类点方向移动，减小该点到超平面的距离直至越过它。",
            "对偶形式核心思想：将 $w$ 和 $b$ 表示为样本的线性组合。设 $(x_i, y_i)$ 累计被用于更新 $n_i$ 次，则 $\\alpha_i = n_i \\eta \\ge 0$，有 $w = \\sum_{j=1}^{N} \\alpha_j y_j x_j$，$b = \\sum_{j=1}^{N} \\alpha_j y_j$。",
            "对偶形式优势：迭代判别式 $y_i\\left(\\sum_j \\alpha_j y_j (x_j \\cdot x_i) + b\\right) \\le 0$ 中，样本仅以「内积 $x_j \\cdot x_i$」形式出现！可预先算出 $N \\times N$ 的对称 Gram 矩阵 $G = [x_i \\cdot x_j]$，迭代时直接查表，大幅提速（同时为 SVM 核技巧埋下伏笔）。",
            "感知机解的不唯一性：线性可分时存在无穷多个分离超平面，最终求得的解依赖于「初值 $(w_0, b_0)$」以及「迭代中选取误分类点的顺序」。"
          ]
        },
        {
          category: "收敛性与局限",
          title: "Novikoff 定理与线性不可分对策",
          points: [
            "Novikoff 收敛性定理：当训练集「线性可分」时，感知机原始和对偶算法必在有限步内收敛！误分类次数上界 $k \\le \\left(\\frac{R}{\\gamma}\\right)^2$（其中 $R = \\max \\|\\hat{x}_i\\|$，$\\gamma$ 为最优超平面几何间隔）。",
            "线性不可分问题（如异或 XOR）：感知机算法永不收敛，参数来回震荡。典型解决路径：① 口袋算法（Pocket Algorithm，保存历史分类错误最少的权值）；② 核方法 / 软间隔 SVM；③ 多层感知机（MLP，引入隐藏层与非线性激活函数）。",
            "sklearn 接口：sklearn.linear_model.Perceptron(eta0=1.0, max_iter=1000, tol=1e-3)。"
          ]
        }
      ],
      examples: [
        {
          type: "计算例题",
          title: "例5.1（PPT 例2.1）：感知机原始形式完整手算迭代",
          problem:
            "已知正样本 $x_1 = (3, 3)^{\\mathrm{T}}$（$y_1 = +1$），$x_2 = (4, 3)^{\\mathrm{T}}$（$y_2 = +1$），负样本 $x_3 = (1, 1)^{\\mathrm{T}}$（$y_3 = -1$）。取初值 $w_0 = (0, 0)^{\\mathrm{T}}$，$b_0 = 0$，学习率 $\\eta = 1$，按顺序逐点检查，写出感知机原始形式的全部迭代过程与最终分离超平面。",
          solution:
            "【迭代追踪（每次遇到 $y_i(w \\cdot x_i + b) \\le 0$ 即更新 $w \\leftarrow w + y_i x_i,\\, b \\leftarrow b + y_i$）】\n" +
            "• 初始：$w = (0, 0)$，$b = 0$\n" +
            "• 第 1 次：检查 $x_1 = (3, 3),\\, y_1 = +1 \\to +1 \\cdot (0 + 0) = 0 \\le 0$（误分）\n" +
            "  更新：$w = (0, 0) + (3, 3) = (3, 3)$，$b = 0 + 1 = 1$\n" +
            "• 第 2 次：$x_1, x_2$ 均 $> 0$；检查 $x_3 = (1, 1),\\, y_3 = -1 \\to -1 \\cdot (3 + 3 + 1) = -7 \\le 0$（误分）\n" +
            "  更新：$w = (3, 3) - (1, 1) = (2, 2)$，$b = 1 - 1 = 0$\n" +
            "• 第 3 次：$x_1, x_2$ 均 $> 0$；检查 $x_3 = (1, 1),\\, y_3 = -1 \\to -1 \\cdot (2 + 2 + 0) = -4 \\le 0$（误分）\n" +
            "  更新：$w = (2, 2) - (1, 1) = (1, 1)$，$b = 0 - 1 = -1$\n" +
            "• 第 4 次：$x_1, x_2$ 均 $> 0$；检查 $x_3 = (1, 1),\\, y_3 = -1 \\to -1 \\cdot (1 + 1 - 1) = -1 \\le 0$（误分）\n" +
            "  更新：$w = (1, 1) - (1, 1) = (0, 0)$，$b = -1 - 1 = -2$\n" +
            "• 第 5 次：检查 $x_1 = (3, 3),\\, y_1 = +1 \\to +1 \\cdot (0 - 2) = -2 \\le 0$（误分）\n" +
            "  更新：$w = (0, 0) + (3, 3) = (3, 3)$，$b = -2 + 1 = -1$\n" +
            "• 第 6 次：检查 $x_3 = (1, 1),\\, y_3 = -1 \\to -1 \\cdot (3 + 3 - 1) = -5 \\le 0$（误分）\n" +
            "  更新：$w = (3, 3) - (1, 1) = (2, 2)$，$b = -1 - 1 = -2$\n" +
            "• 第 7 次：检查 $x_3 = (1, 1),\\, y_3 = -1 \\to -1 \\cdot (2 + 2 - 2) = -2 \\le 0$（误分）\n" +
            "  更新：$w = (2, 2) - (1, 1) = (1, 1)$，$b = -2 - 1 = -3$\n" +
            "• 最终验证所有点：\n" +
            "  $x_1: +1 \\cdot (3 + 3 - 3) = +3 > 0\\;\\checkmark$；$x_2: +1 \\cdot (4 + 3 - 3) = +4 > 0\\;\\checkmark$；$x_3: -1 \\cdot (1 + 1 - 3) = +1 > 0\\;\\checkmark$\n" +
            "【结果】迭代 7 次收敛，分离超平面为 $x^{(1)} + x^{(2)} - 3 = 0$，模型 $f(x) = \\operatorname{sign}(x^{(1)} + x^{(2)} - 3)$。"
        },
        {
          type: "计算例题",
          title: "例5.2（PPT 例2.2）：感知机对偶形式（Gram 矩阵查表法）",
          problem:
            "沿用上题数据 $x_1 = (3, 3)^{\\mathrm{T}}(+1),\\, x_2 = (4, 3)^{\\mathrm{T}}(+1),\\, x_3 = (1, 1)^{\\mathrm{T}}(-1)$，初值 $\\alpha = (0, 0, 0),\\, b = 0,\\, \\eta = 1$。写出 Gram 矩阵并用对偶形式求最终 $\\alpha, w, b$。",
          solution:
            "【(1) 预先计算 Gram 矩阵 $G = [x_i \\cdot x_j]$】\n" +
            "$$G = \\begin{bmatrix} 18 & 21 & 6 \\\\ 21 & 25 & 7 \\\\ 6 & 7 & 2 \\end{bmatrix}$$\n" +
            "（例如 $x_1 \\cdot x_1 = 9 + 9 = 18$，$x_1 \\cdot x_2 = 12 + 9 = 21$，$x_1 \\cdot x_3 = 3 + 3 = 6$，$x_3 \\cdot x_3 = 1 + 1 = 2$）\n\n" +
            "【(2) 对偶迭代（判别式：$y_i\\left(\\sum_j \\alpha_j y_j G_{ji} + b\\right) \\le 0$；更新 $\\alpha_i \\leftarrow \\alpha_i + 1,\\, b \\leftarrow b + y_i$）】\n" +
            "  • $k = 1$：$x_1$ 误分 $\\to \\alpha = (1, 0, 0),\\, b = 1$\n" +
            "  • $k = 2$：$x_3$ 误分（$-(1 \\times 1 \\times 6 + 1) = -7 \\le 0$）$\\to \\alpha = (1, 0, 1),\\, b = 0$\n" +
            "  • $k = 3$：$x_3$ 误分（$-(1 \\times 6 - 1 \\times 2 + 0) = -4 \\le 0$）$\\to \\alpha = (1, 0, 2),\\, b = -1$\n" +
            "  • $k = 4$：$x_3$ 误分（$-(1 \\times 6 - 2 \\times 2 - 1) = -1 \\le 0$）$\\to \\alpha = (1, 0, 3),\\, b = -2$\n" +
            "  • $k = 5$：$x_1$ 误分（$+(1 \\times 18 - 3 \\times 6 - 2) = -2 \\le 0$）$\\to \\alpha = (2, 0, 3),\\, b = -1$\n" +
            "  • $k = 6$：$x_3$ 误分（$-(2 \\times 6 - 3 \\times 2 - 1) = -5 \\le 0$）$\\to \\alpha = (2, 0, 4),\\, b = -2$\n" +
            "  • $k = 7$：$x_3$ 误分（$-(2 \\times 6 - 4 \\times 2 - 2) = -2 \\le 0$）$\\to \\alpha = (2, 0, 5),\\, b = -3$\n" +
            "  此时三点全部正确分类！\n\n" +
            "【(3) 还原原始参数】\n" +
            "  $w = \\alpha_1 y_1 x_1 + \\alpha_2 y_2 x_2 + \\alpha_3 y_3 x_3 = 2(3, 3) + 0(4, 3) - 5(1, 1) = (1, 1)^{\\mathrm{T}}$\n" +
            "  $b = 2(+1) + 0(+1) + 5(-1) = -3$\n" +
            "与原始形式完全一致，且全程只做标量乘加查表，无向量点积重算！"
        }
      ]
    }
  ];
})(window);
