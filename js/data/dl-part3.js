(function (global) {
  global.QUIZ_BANK_PARTS = global.QUIZ_BANK_PARTS || [];

  /**
   * 深度学习与应用实践新增补充题库（已与原 136 题及文档内部重复题严格去重，共 31 题：13 单选 + 10 多选 + 8 判断）
   */
  const DL_PART_3 = [
    // ==================== 第1章 人工神经网络基础（补充 7 题） ====================
    {
      id: "dl-c1-q21",
      course: "dl",
      chapterId: "dl-c1",
      chapterNum: 1,
      chapterTitle: "人工神经网络基础",
      weekLabel: "第1套·补充",
      num: 21,
      type: "single",
      knowledgeGroup: "梯度下降、反向传播与学习率",
      topic: "权重与偏置迭代寻优",
      stem: "在一个神经网络中，确定每一个神经元的权重和偏差是模型拟合训练样本的目标，比较有效的办法是______。",
      options: [
        { key: "A", text: "根据人工经验随机赋值" },
        { key: "B", text: "搜索所有权重和偏差的组合，直到得到最佳值" },
        { key: "C", text: "赋予一个初始值，然后迭代更新权重，直至损失函数取得极小" },
        { key: "D", text: "下一层神经元继承上一层神经元的权重和偏差" }
      ],
      answer: ["C"],
      explanation: "神经网络参数空间维度极高，无法靠人工经验赋值或暴力穷举搜索（A、B 错），各层维度和语义也不同无法直接继承（D 错）。标准有效做法是先对权重和偏置随机初始化，再通过前向传播算损失、反向传播算梯度、梯度下降迭代更新参数，直至损失函数收敛到极小值（C 正确）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c1-q22",
      course: "dl",
      chapterId: "dl-c1",
      chapterNum: 1,
      chapterTitle: "人工神经网络基础",
      weekLabel: "第1套·补充",
      num: 22,
      type: "single",
      knowledgeGroup: "梯度下降、反向传播与学习率",
      topic: "反向传播（BP）参数更新对象",
      stem: "在前馈神经网络中，误差反向传播（BP 算法）将误差从输出端向输入端进行传输的过程中，算法会调整神经网络的______。",
      options: [
        { key: "A", text: "神经元和神经元之间连接的有无" },
        { key: "B", text: "相邻层神经元和神经元之间的连接权重" },
        { key: "C", text: "同一层神经元之间的连接权重" },
        { key: "D", text: "输入数据大小" }
      ],
      answer: ["B"],
      explanation: "前馈神经网络中同一层内的神经元相互之间没有连接（C 错），网络拓扑连接结构也是预先固定的（A 错），输入数据本身不会被修改（D 错）。BP 算法调整的是相邻层神经元之间的连接权重（以及各层偏置）（B 正确）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c1-q23",
      course: "dl",
      chapterId: "dl-c1",
      chapterNum: 1,
      chapterTitle: "人工神经网络基础",
      weekLabel: "第1套·补充",
      num: 23,
      type: "single",
      knowledgeGroup: "神经网络与感知机基础",
      topic: "前馈神经网络拓扑结构",
      stem: "______对前馈神经网络的描述是不正确的。",
      options: [
        { key: "A", text: "层与层之间通过“全连接”进行连接，即两个相邻层之间神经元完全成对连接" },
        { key: "B", text: "各个神经元接受前一级神经元的输入，并输出到下一级" },
        { key: "C", text: "同一层内神经元之间存在全连接" },
        { key: "D", text: "同一层内的神经元相互不连接" }
      ],
      answer: ["C"],
      explanation: "前馈神经网络（Feedforward Neural Network / MLP）的核心结构规则是：信息从前一层单向流向下一层，相邻两层之间全连接（A、B 正确），而同一层内部的神经元之间相互独立、互不连接（D 正确，故 C 错误，选 C）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c1-q24",
      course: "dl",
      chapterId: "dl-c1",
      chapterNum: 1,
      chapterTitle: "人工神经网络基础",
      weekLabel: "第1套·补充",
      num: 24,
      type: "single",
      knowledgeGroup: "神经网络与感知机基础",
      topic: "Sigmoid 等常用激活函数图像辨析",
      stem: "下面______图像是 sigmoid 激活函数。",
      diagramType: "activation-curves",
      options: [
        { key: "A", text: "图 1（S 形曲线，值域 (0, 1)，过点 (0, 0.5)）" },
        { key: "B", text: "图 2（S 形曲线，值域 (-1, 1)，过原点 (0, 0)）" },
        { key: "C", text: "图 3（负半轴恒为 0，正半轴为 y=x 直线）" },
        { key: "D", text: "图 4（折线形，取多条线性函数最大值）" }
      ],
      answer: ["A"],
      explanation: "牢记四大激活函数图像特征：① 图 1 为 Sigmoid：σ(x) = 1/(1+e⁻ˣ)，值域严格落在 (0, 1) 且在 x=0 处取 0.5（A 正确）；② 图 2 为 tanh：tanh(x) = 2σ(2x)-1，值域 (-1, 1) 且关于原点对称；③ 图 3 为 ReLU：f(x) = max(0, x)；④ 图 4 为 Maxout：max(w₁ᵀx+b₁, w₂ᵀx+b₂)。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c1-q25",
      course: "dl",
      chapterId: "dl-c1",
      chapterNum: 1,
      chapterTitle: "人工神经网络基础",
      weekLabel: "第1套·补充",
      num: 25,
      type: "single",
      knowledgeGroup: "神经网络与感知机基础",
      topic: "深度学习模型的定义",
      stem: "以下______情况下，神经网络模型被称为深度学习模型。",
      options: [
        { key: "A", text: "加入更多层，使神经网络深度加深" },
        { key: "B", text: "输入层可以接收维度更高的数据" },
        { key: "C", text: "当问题是图形识别或分类问题时" },
        { key: "D", text: "激活函数更复杂" }
      ],
      answer: ["A"],
      explanation: "“深度（Deep）”一词指的正是网络中连续表示学习的层数（深度）。虽然没有绝对严格的层数阈值，但通常当隐藏层超过 2 层、通过堆叠多层逐级提取抽象特征时，即可称为深度学习模型（A 正确）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c1-q26",
      course: "dl",
      chapterId: "dl-c1",
      chapterNum: 1,
      chapterTitle: "人工神经网络基础",
      weekLabel: "第1套·补充",
      num: 26,
      type: "multiple",
      knowledgeGroup: "神经网络与感知机基础",
      topic: "人工神经元的输入与输出结构",
      stem: "神经网络由许多神经元组成，下列关于神经元的陈述中______是正确的。",
      options: [
        { key: "A", text: "一个神经元可以有多个输入和一个输出" },
        { key: "B", text: "一个神经元可以有一个输入和多个输出" },
        { key: "C", text: "一个神经元可以有多个输入和多个输出" },
        { key: "D", text: "一个神经元只能有一个输入和一个输出" }
      ],
      answer: ["A", "B", "C"],
      explanation: "在神经网络连接拓扑中，单个神经元可以接收来自前一层的一个或多个输入信号，经加权求和与激活计算后，其激活结果也可作为输出分叉传递给下一层的一个或多个神经元（A、B、C 均正确；D 过于绝对错误）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c1-q27",
      course: "dl",
      chapterId: "dl-c1",
      chapterNum: 1,
      chapterTitle: "人工神经网络基础",
      weekLabel: "第1套·补充",
      num: 27,
      type: "judge",
      knowledgeGroup: "神经网络与感知机基础",
      topic: "万能逼近定理（通用函数拟合器）",
      stem: "神经网络被称为通用函数拟合器，所以它理论上可以表示任何决策边界。",
      options: [
        { key: "A", text: "对" },
        { key: "B", text: "错" }
      ],
      answer: ["A"],
      explanation: "根据万能逼近定理（Universal Approximation Theorem），只要包含至少一层足够宽的非线性隐藏层，前馈神经网络理论上可以以任意精度逼近任意连续函数和复杂非线性决策边界（对）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },

    // ==================== 第2章 Keras 训练、评估与过拟合控制（补充 7 题） ====================
    {
      id: "dl-c2-q17",
      course: "dl",
      chapterId: "dl-c2",
      chapterNum: 2,
      chapterTitle: "Keras 训练、评估与过拟合控制",
      weekLabel: "第2套·补充",
      num: 17,
      type: "single",
      knowledgeGroup: "Keras 任务配置（输出层 / 损失 / 指标）",
      topic: "二分类任务输出层激活函数",
      stem: "实现二分类任务的神经网络中，输出层激活函数一般选择______。",
      options: [
        { key: "A", text: "softmax" },
        { key: "B", text: "relu" },
        { key: "C", text: "tanh" },
        { key: "D", text: "sigmoid" }
      ],
      answer: ["D"],
      explanation: "二分类任务的标准黄金搭配是：输出层 1 个神经元 + sigmoid 激活函数（输出落在 (0, 1) 区间表示正类概率）+ binary_crossentropy 损失函数（D 正确）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c2-q18",
      course: "dl",
      chapterId: "dl-c2",
      chapterNum: 2,
      chapterTitle: "Keras 训练、评估与过拟合控制",
      weekLabel: "第2套·补充",
      num: 18,
      type: "multiple",
      knowledgeGroup: "验证集划分、过拟合与数据预处理",
      topic: "建立基准模型（Baseline）的意义",
      stem: "在深度学习建模时，首先建立一个基准模型的意义______。",
      options: [
        { key: "A", text: "验证建模的可行性" },
        { key: "B", text: "指导模型优化" },
        { key: "C", text: "没有基准模型，无法建立高级模型" },
        { key: "D", text: "简化建模过程" }
      ],
      answer: ["A", "B"],
      explanation: "构建简单快速的基准模型（Baseline，超越随机猜测）有两大核心意义：① 验证当前数据特征与问题本身具备统计可预测性（可行性，A 对）；② 为后续网络加深、调参与正则化提供量化对照标尺，指导优化方向（B 对）。它并非技术上建立高级模型的硬性前提（C 错），也并未省去后续建模步骤（D 错）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c2-q19",
      course: "dl",
      chapterId: "dl-c2",
      chapterNum: 2,
      chapterTitle: "Keras 训练、评估与过拟合控制",
      weekLabel: "第2套·补充",
      num: 19,
      type: "multiple",
      knowledgeGroup: "验证集划分、过拟合与数据预处理",
      topic: "影响神经网络深度选择的因素",
      stem: "以下______因素影响神经网络的深度选择。",
      options: [
        { key: "A", text: "训练数据量" },
        { key: "B", text: "计算力" },
        { key: "C", text: "神经网络类型" },
        { key: "D", text: "分类数量" }
      ],
      answer: ["A", "B", "C"],
      explanation: "决定神经网络层数（深度）设计的关键因素包括：训练数据量（数据少时网络过深极易过拟合，A）、算力与显存资源（B）以及所选网络类型（如带残差连接的 ResNet 可堆叠上百层，而普通 MLP 或 RNN 通常较浅，C）。分类数量主要决定输出层神经元个数和隐藏层宽度，一般不直接决定网络深度（D 错）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c2-q20",
      course: "dl",
      chapterId: "dl-c2",
      chapterNum: 2,
      chapterTitle: "Keras 训练、评估与过拟合控制",
      weekLabel: "第2套·补充",
      num: 20,
      type: "judge",
      knowledgeGroup: "验证集划分、过拟合与数据预处理",
      topic: "k 折交叉验证的 k 值选择",
      stem: "当训练集数据量小时，神经网络训练时可以采用 k 折交叉验证，k 的值可通过实验确定。",
      options: [
        { key: "A", text: "对" },
        { key: "B", text: "错" }
      ],
      answer: ["A"],
      explanation: "小样本场景下直接划出固定验证集会导致评估方差过大，此时应采用 k 折交叉验证充分利用有限数据。k 越大不一定效果越好且训练开销成倍增加，通常取 4、5 或 10 并可通过实验观察确定（对）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c2-q21",
      course: "dl",
      chapterId: "dl-c2",
      chapterNum: 2,
      chapterTitle: "Keras 训练、评估与过拟合控制",
      weekLabel: "第2套·补充",
      num: 21,
      type: "judge",
      knowledgeGroup: "验证集划分、过拟合与数据预处理",
      topic: "过拟合边界探索原则",
      stem: "神经网络模型训练中不应该出现过拟合，这网络结构不合理。",
      options: [
        { key: "A", text: "对" },
        { key: "B", text: "错" }
      ],
      answer: ["B"],
      explanation: "《Python 深度学习》经典工程思想：理想的模型恰好位于欠拟合与过拟合的边界线上；为了找到这条最优边界线，你在调参过程中必须先放大模型容量、刻意“穿过”过拟合边界，然后再施加正则化/Dropout/早停将其拉回最优点（故“不应该出现过拟合”说法错误，选错）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c2-q22",
      course: "dl",
      chapterId: "dl-c2",
      chapterNum: 2,
      chapterTitle: "Keras 训练、评估与过拟合控制",
      weekLabel: "第2套·补充",
      num: 22,
      type: "judge",
      knowledgeGroup: "验证集划分、过拟合与数据预处理",
      topic: "数据分布一致性与泛化边界",
      stem: "上海积累了历年的气候大数据，并使用这些数据训练建立了神经网络模型进行天气预测，那么这个模型也可用于其他地区的天气预测。",
      options: [
        { key: "A", text: "对" },
        { key: "B", text: "错" }
      ],
      answer: ["B"],
      explanation: "机器学习/深度学习的泛化依赖于训练数据与测试数据满足独立同分布（i.i.d.）假设。上海气候特征（亚热带季风海洋性气候）与其他地区（如高原、沙漠、寒带）分布差异巨大，超出拟合数据分布范围直接外推预测会严重失准（错）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },

    // ==================== 第3章 卷积神经网络（CNN）原理与结构（补充 7 题） ====================
    {
      id: "dl-c3-q21",
      course: "dl",
      chapterId: "dl-c3",
      chapterNum: 3,
      chapterTitle: "卷积神经网络（CNN）原理与结构",
      weekLabel: "第3套·补充",
      num: 21,
      type: "single",
      knowledgeGroup: "CNN 核心结构、卷积核与 ResNet",
      topic: "CNN 分类层输出维度与独热编码",
      stem: "假设我们需要训练一个卷积神经网络，来完成 500 种图像分类，类别采用独热编码。该卷积神经网络最后一层是分类层，则最后一层输出向量的维数大小可能是______。",
      options: [
        { key: "A", text: "1" },
        { key: "B", text: "100" },
        { key: "C", text: "250" },
        { key: "D", text: "500" }
      ],
      answer: ["D"],
      explanation: "采用独热编码（One-Hot）进行 500 类单标签多分类时，每个标签向量长度为 500；因此 CNN 顶部的 Softmax 分类层必须输出与类别数一致的 500 维概率分布向量（D 正确）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c3-q22",
      course: "dl",
      chapterId: "dl-c3",
      chapterNum: 3,
      chapterTitle: "卷积神经网络（CNN）原理与结构",
      weekLabel: "第3套·补充",
      num: 22,
      type: "single",
      knowledgeGroup: "CNN 核心结构、卷积核与 ResNet",
      topic: "CNN 权值共享机制",
      stem: "______的网络结构会发生权重共享。",
      options: [
        { key: "A", text: "全连接神经网络" },
        { key: "B", text: "卷积神经网络" },
        { key: "C", text: "循环神经网络" },
        { key: "D", text: "感知机网络" }
      ],
      answer: ["B"],
      explanation: "卷积神经网络（CNN）最标志性的核心设计即“局部连接 + 权重共享”——同一个卷积核在整张图像的不同空间位置滑动时复用完全相同的权重参数，大幅缩减参数量并赋予平移等变性（B 正确）。（注：RNN 虽在时间步上共享参数，但本课程单选题库标准答案为 B 卷积神经网络。）",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c3-q23",
      course: "dl",
      chapterId: "dl-c3",
      chapterNum: 3,
      chapterTitle: "卷积神经网络（CNN）原理与结构",
      weekLabel: "第3套·补充",
      num: 23,
      type: "single",
      knowledgeGroup: "CNN 核心结构、卷积核与 ResNet",
      topic: "深度学习图像端到端特征提取",
      stem: "深度学习算法对于图像进行特征提取采用的方法是______。",
      options: [
        { key: "A", text: "人为设计好特征，由网络实现提取" },
        { key: "B", text: "网络自动提取" },
        { key: "C", text: "不需要提取特征" },
        { key: "D", text: "根据特征集合提取" }
      ],
      answer: ["B"],
      explanation: "传统计算机视觉依赖人工手工设计特征算子（如 SIFT、HOG）；而深度卷积神经网络通过多层卷积与池化端到端训练，能够直接从原始像素中由浅入深地自动学习并提取层级视觉特征（B 正确）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c3-q24",
      course: "dl",
      chapterId: "dl-c3",
      chapterNum: 3,
      chapterTitle: "卷积神经网络（CNN）原理与结构",
      weekLabel: "第3套·补充",
      num: 24,
      type: "multiple",
      knowledgeGroup: "CNN 核心结构、卷积核与 ResNet",
      topic: "全连接网络处理图像的局限性",
      stem: "深度全连接神经网络在图像处理中有______弱点。",
      options: [
        { key: "A", text: "参数量太大" },
        { key: "B", text: "无法利用相邻像素关联" },
        { key: "C", text: "模型结构单一" },
        { key: "D", text: "过拟合严重" }
      ],
      answer: ["A", "B"],
      explanation: "若直接把高分辨率图像展平送入全连接网络（MLP）：① 每个像素都与隐藏层所有节点全连接，导致参数量呈百万/亿级爆炸（A 对）；② 展平为 1D 向量破坏了图像原本的 2D 空间拓扑，无法有效利用相邻像素间的局部空间相关性（B 对）。这正是引入 CNN 局部连接与权值共享的直接动机！",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c3-q25",
      course: "dl",
      chapterId: "dl-c3",
      chapterNum: 3,
      chapterTitle: "卷积神经网络（CNN）原理与结构",
      weekLabel: "第3套·补充",
      num: 25,
      type: "multiple",
      knowledgeGroup: "CNN 特征规律与泛化优化",
      topic: "深度学习不适用场景辨析",
      stem: "以下______情况下，不适合采用深度学习算法建模。",
      options: [
        { key: "A", text: "数据集太小" },
        { key: "B", text: "数据时间相关性太强" },
        { key: "C", text: "数据没有局部相关性" },
        { key: "D", text: "数据维度较高" }
      ],
      answer: ["A", "C"],
      explanation: "深度学习擅长处理大规模且具有空间/时间局部相关性的数据（如图像像素、文本词序、时序音频，故 B 和 D 反而是深度学习的拿手场景）。当数据集太小（极易过拟合，A）或数据缺乏局部相关性（如普通独立表格字段，打乱列序不影响含义，C）时，不适合用深度学习建模。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c3-q26",
      course: "dl",
      chapterId: "dl-c3",
      chapterNum: 3,
      chapterTitle: "卷积神经网络（CNN）原理与结构",
      weekLabel: "第3套·补充",
      num: 26,
      type: "judge",
      knowledgeGroup: "CNN 核心结构、卷积核与 ResNet",
      topic: "CNN 与全连接网络参数量对比",
      stem: "卷积神经网络的参数量要远远小于同样规模的全连接神经网络的参数量。",
      options: [
        { key: "A", text: "对" },
        { key: "B", text: "错" }
      ],
      answer: ["A"],
      explanation: "得益于“局部连接”和“权值共享”两大核心机制，CNN 卷积层只需存储少量小尺寸卷积核权重（如 3×3×C_in×C_out），参数量比同输入输出规模的全连接层少几个数量级（对）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c3-q27",
      course: "dl",
      chapterId: "dl-c3",
      chapterNum: 3,
      chapterTitle: "卷积神经网络（CNN）原理与结构",
      weekLabel: "第3套·补充",
      num: 27,
      type: "judge",
      knowledgeGroup: "池化层、感受野与可视化",
      topic: "类激活热力图（CAM）热度含义",
      stem: "类激活的热力图中热度最高的像素说明其对分类的贡献度越大。",
      options: [
        { key: "A", text: "对" },
        { key: "B", text: "错" }
      ],
      answer: ["A"],
      explanation: "类激活热力图（CAM / Grad-CAM）基于目标类别对最后卷积层特征图的响应/梯度加权合成，图上颜色越亮（热度越高）的区域，表示该位置视觉特征对模型判定为该类别的激活贡献度越大（对）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },

    // ==================== 第5章 自然语言处理与文本向量化（补充 1 题） ====================
    {
      id: "dl-c5-q17",
      course: "dl",
      chapterId: "dl-c5",
      chapterNum: 5,
      chapterTitle: "自然语言处理与文本向量化",
      weekLabel: "第5套·补充",
      num: 17,
      type: "multiple",
      knowledgeGroup: "文本预处理、词袋模型与 TF-IDF",
      topic: "文本向量化的两大核心表示方法",
      stem: "文本向量化的两种表示方法是______。",
      options: [
        { key: "A", text: "独热编码" },
        { key: "B", text: "Z-Score" },
        { key: "C", text: "归一化" },
        { key: "D", text: "词嵌入" }
      ],
      answer: ["A", "D"],
      explanation: "将离散词元转换为数值张量的两大主流文本向量化方式是：高维稀疏的独热编码（One-Hot Encoding，A）与低维稠密的词嵌入（Word Embedding，D）。Z-Score（B）和归一化（C）是对数值特征做尺度缩放的方法，不是文本向量化表示方法。",
      originalMistake: false,
      sourceTag: "补充题库"
    },

    // ==================== 第6章 循环神经网络（RNN）、时间序列与语音识别（补充 3 题） ====================
    {
      id: "dl-c6-q21",
      course: "dl",
      chapterId: "dl-c6",
      chapterNum: 6,
      chapterTitle: "循环神经网络（RNN）、时间序列与语音识别",
      weekLabel: "第6套·补充",
      num: 21,
      type: "single",
      knowledgeGroup: "自动语音识别（ASR）与数字音频",
      topic: "语音信号预处理——分帧机制",
      stem: "语音识别中对数据预处理时分帧______。",
      options: [
        { key: "A", text: "将语音切割为无交叠的等长帧" },
        { key: "B", text: "将语音切割为有交叠的等长帧" },
        { key: "C", text: "将语音切割为无交叠的不等长帧" },
        { key: "D", text: "将语音切割为有交叠的不等长帧" }
      ],
      answer: ["B"],
      explanation: "语音信号具有“短时平稳性”（约 10~30ms 内频谱近似平稳）。预处理分帧时将语音切为等长短时帧（如每帧 25ms），且为了避免帧边界信息割裂并保持帧间平滑过渡，相邻两帧之间必须保留一定交叠（如帧移 10ms，交叠 15ms），即“有交叠的等长帧”（B 正确）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c6-q22",
      course: "dl",
      chapterId: "dl-c6",
      chapterNum: 6,
      chapterTitle: "循环神经网络（RNN）、时间序列与语音识别",
      weekLabel: "第6套·补充",
      num: 22,
      type: "judge",
      knowledgeGroup: "自动语音识别（ASR）与数字音频",
      topic: "语音识别领域匹配原则",
      stem: "在语音识别应用设计时，待识别领域和训练文本的领域具有一致性，可以得到更好的识别效果。",
      options: [
        { key: "A", text: "对" },
        { key: "B", text: "错" }
      ],
      answer: ["A"],
      explanation: "语音识别中的语言模型负责评估候选词句的先验概率。若训练语料与实际待识别场景领域一致（如医疗问诊、金融客服专业术语），语言模型能更精准地消除同音词歧义、显著降低词错率（对）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c6-q23",
      course: "dl",
      chapterId: "dl-c6",
      chapterNum: 6,
      chapterTitle: "循环神经网络（RNN）、时间序列与语音识别",
      weekLabel: "第6套·补充",
      num: 23,
      type: "judge",
      knowledgeGroup: "RNN / LSTM 架构与 1D CNN 混合",
      topic: "RNN 中的 recurrent_dropout 参数",
      stem: "在 RNN 网络中，recurrent_dropout 是同一循环层内的失活比例。",
      options: [
        { key: "A", text: "对" },
        { key: "B", text: "错" }
      ],
      answer: ["A"],
      explanation: "在 Keras 的循环层（SimpleRNN / LSTM / GRU）中，dropout 指定输入单元的丢弃比例，而 recurrent_dropout 指定同一循环层内部状态循环连接（时间步递推）上的随机失活比例，两者配合可在时间步上保持一致的掩码以抑制过拟合（对）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },

    // ==================== 第7章 多模态、生成式模型与大模型智能体（补充 7 题） ====================
    {
      id: "dl-c7-q29",
      course: "dl",
      chapterId: "dl-c7",
      chapterNum: 7,
      chapterTitle: "多模态、生成式模型与大模型智能体",
      weekLabel: "第7套·补充",
      num: 29,
      type: "single",
      knowledgeGroup: "Transformer、Attention 与生成式模型",
      topic: "Encoder-Decoder 语义向量传递",
      stem: "Encoder-Decoder 中，Encoder 将输入序列编码得到______传递给 Decoder。",
      options: [
        { key: "A", text: "语义向量" },
        { key: "B", text: "词嵌入" },
        { key: "C", text: "独热编码" },
        { key: "D", text: "查询向量" }
      ],
      answer: ["A"],
      explanation: "在经典的 Encoder-Decoder（Seq2Seq）架构中，编码器（Encoder）读取完整输入序列并将其浓缩编码为一个上下文语义向量（Context / Semantic Vector），再将该语义向量传递给解码器（Decoder）逐步解码生成目标序列（A 正确）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c7-q30",
      course: "dl",
      chapterId: "dl-c7",
      chapterNum: 7,
      chapterTitle: "多模态、生成式模型与大模型智能体",
      weekLabel: "第7套·补充",
      num: 30,
      type: "single",
      knowledgeGroup: "多输入多输出网络与多模态",
      topic: "Keras 函数式 API 的核心类",
      stem: "Keras 使用______类来支持函数式泛型模型的实现。",
      options: [
        { key: "A", text: "Model" },
        { key: "B", text: "model" },
        { key: "C", text: "Sequential" },
        { key: "D", text: "Functional" }
      ],
      answer: ["A"],
      explanation: "Keras 提供两种主要建模 API：顺序单路堆叠使用 Sequential 类（C），而支持多输入、多输出、跨层残差连接与共享层的函数式 API（Functional API）使用首字母大写的 Model 类（如 Model(inputs=..., outputs=...)，A 正确）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c7-q31",
      course: "dl",
      chapterId: "dl-c7",
      chapterNum: 7,
      chapterTitle: "多模态、生成式模型与大模型智能体",
      weekLabel: "第7套·补充",
      num: 31,
      type: "single",
      knowledgeGroup: "多输入多输出网络与多模态",
      topic: "Inception 模块有向无环图（DAG）结构",
      stem: "Inception 模块采用有向无环图结构，它的主要结构特点______。",
      options: [
        { key: "A", text: "一个输入被多个不同分支并行处理" },
        { key: "B", text: "将上游数据重新注入下游" },
        { key: "C", text: "共享权重" },
        { key: "D", text: "顺序堆叠" }
      ],
      answer: ["A"],
      explanation: "Inception（GoogLeNet）模块的核心创新是多尺度并行分支结构：同一个输入特征图同时送入 1×1、3×3、5×5 卷积与池化等多个不同感受野的并行分支处理，最后沿通道维拼接融合（A 正确）。（注：B“将上游数据重新注入下游”是 ResNet 残差连接的特征！）",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c7-q32",
      course: "dl",
      chapterId: "dl-c7",
      chapterNum: 7,
      chapterTitle: "多模态、生成式模型与大模型智能体",
      weekLabel: "第7套·补充",
      num: 32,
      type: "multiple",
      knowledgeGroup: "多输入多输出网络与多模态",
      topic: "Keras 序贯模型（Sequential）结构限制",
      stem: "序贯模型是一种顺序式模型，这种网络结构______。",
      options: [
        { key: "A", text: "网络层按顺序线性堆叠" },
        { key: "B", text: "单输入单输出" },
        { key: "C", text: "层之间可以跨层连接" },
        { key: "D", text: "可以支持共享层" }
      ],
      answer: ["A", "B"],
      explanation: "Sequential（序贯模型）只适用于最简单的单输入、单输出、各层严格按顺序线性堆叠的网络（A、B 对）。若需要多输入多输出、残差跨层连接（C）或层权重共享（D），必须使用 Keras 函数式 API（Model 类）。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c7-q33",
      course: "dl",
      chapterId: "dl-c7",
      chapterNum: 7,
      chapterTitle: "多模态、生成式模型与大模型智能体",
      weekLabel: "第7套·补充",
      num: 33,
      type: "multiple",
      knowledgeGroup: "Transformer、Attention 与生成式模型",
      topic: "神经风格迁移（Neural Style Transfer）",
      stem: "采用神经风格迁移创作图画是将______组合在一起，产生特殊效果。",
      options: [
        { key: "A", text: "随机图像" },
        { key: "B", text: "风格图像" },
        { key: "C", text: "背景图像" },
        { key: "D", text: "内容图像" }
      ],
      answer: ["B", "D"],
      explanation: "神经风格迁移（Neural Style Transfer）利用预训练 CNN（如 VGG）分别提取内容图像（D）的高层语义内容特征与风格图像（B）的各层纹理格拉姆矩阵（Gram Matrix）风格特征，通过联合最小化内容损失 + 风格损失，将艺术风格迁移到目标内容图像上。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c7-q34",
      course: "dl",
      chapterId: "dl-c7",
      chapterNum: 7,
      chapterTitle: "多模态、生成式模型与大模型智能体",
      weekLabel: "第7套·补充",
      num: 34,
      type: "multiple",
      knowledgeGroup: "Transformer、Attention 与生成式模型",
      topic: "AIGC 人工智能生成内容范围",
      stem: "AIGC 是指用 AI 技术生成内容，可生成的内容可以是______。",
      options: [
        { key: "A", text: "文本" },
        { key: "B", text: "图像" },
        { key: "C", text: "音频" },
        { key: "D", text: "视频" }
      ],
      answer: ["A", "B", "C", "D"],
      explanation: "AIGC（AI-Generated Content，人工智能生成内容）涵盖全模态内容创作：包括文本（如 GPT 写作/代码）、图像（如 Diffusion/Midjourney 绘画）、音频（语音合成/音乐生成）与视频（文生视频等）。全选 ABCD。",
      originalMistake: false,
      sourceTag: "补充题库"
    },
    {
      id: "dl-c7-q35",
      course: "dl",
      chapterId: "dl-c7",
      chapterNum: 7,
      chapterTitle: "多模态、生成式模型与大模型智能体",
      weekLabel: "第7套·补充",
      num: 35,
      type: "multiple",
      knowledgeGroup: "RAG 检索增强生成与 LLM Agent",
      topic: "AI 开放平台 API 鉴权凭证",
      stem: "访问百度开放服务，需要首先申请获得应用的相关凭证，包括______。",
      options: [
        { key: "A", text: "AppID" },
        { key: "B", text: "API Key" },
        { key: "C", text: "Secret Key" },
        { key: "D", text: "UserName" }
      ],
      answer: ["A", "B", "C"],
      explanation: "调用百度 AI 开放平台（如语音识别、OCR、自然语言处理 SDK/API）创建应用后，需获取三项核心身份鉴权凭证：AppID（应用标识，A）、API Key（接口密钥，B）与 Secret Key（安全密钥，C），用于换取 access_token 完成鉴权，无需 UserName（D 错）。",
      originalMistake: false,
      sourceTag: "补充题库"
    }
  ];

  global.QUIZ_BANK_PARTS.push(...DL_PART_3);
})(window);
