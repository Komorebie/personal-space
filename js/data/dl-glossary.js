(function (global) {
  /**
   * 深度学习与人工智能 · 名词解释专项（52 个高频核心缩写与术语）
   * 覆盖课程客观题库、复习指南与实践大题全部核心概念
   */
  global.DL_GLOSSARY = [
    /* ==================== 1. 基础与训练优化 ==================== */
    {
      id: "dlg-dl",
      term: "DL",
      fullEn: "Deep Learning",
      cnName: "深度学习",
      category: "基础与优化",
      definition: "机器学习的一个分支，通过构建包含多层非线性变换的深层神经网络，自动从原始数据中逐层学习抽象特征表示，实现端到端建模。",
      examPoint: "包含关系：AI ⊃ ML ⊃ DL；核心优势是免去繁琐人工特征工程，但依赖大规模数据与算力。"
    },
    {
      id: "dlg-ann",
      term: "ANN / DNN",
      fullEn: "Artificial / Deep Neural Network",
      cnName: "人工 / 深度神经网络",
      category: "基础与优化",
      definition: "受生物神经元连接启发构建的计算模型，由输入层、多个隐藏层和输出层组成；当隐藏层数较多时称为深度神经网络（DNN）。",
      examPoint: "每一层执行线性变换 y = Wx + b 与非线性激活函数，理论上具有万能近似能力。"
    },
    {
      id: "dlg-mlp",
      term: "MLP",
      fullEn: "Multilayer Perceptron",
      cnName: "多层感知机",
      category: "基础与优化",
      definition: "最经典的前馈全连接神经网络，至少包含一个隐藏层与非线性激活函数，能够学习非线性决策边界，解决单层感知机无法处理的异或（XOR）问题。",
      examPoint: "Keras 中通过堆叠 Dense 全连接层实现；缺点是参数量大且不利用图像空间或序列时序结构。"
    },
    {
      id: "dlg-bp",
      term: "BP",
      fullEn: "Backpropagation",
      cnName: "反向传播算法",
      category: "基础与优化",
      definition: "训练神经网络的核心算法，利用微积分链式法则从输出层损失函数逐层反向计算各层权重和偏置的梯度，供优化器更新参数。",
      examPoint: "前向传播算预测与损失，反向传播算梯度，优化器按负梯度更新权重。"
    },
    {
      id: "dlg-relu",
      term: "ReLU",
      fullEn: "Rectified Linear Unit",
      cnName: "修正线性单元",
      category: "基础与优化",
      definition: "深层神经网络最常用的非线性激活函数，表达式为 f(x) = max(0, x)，正区间导数恒为 1，负区间输出为 0。",
      examPoint: "计算高效且显著缓解 Sigmoid/Tanh 的梯度消失问题；缺点是负区间梯度为 0 可能导致神经元死亡（可用 Leaky ReLU 缓解）。"
    },
    {
      id: "dlg-sgd",
      term: "SGD",
      fullEn: "Stochastic Gradient Descent",
      cnName: "随机梯度下降",
      category: "基础与优化",
      definition: "每次迭代随机抽取单个或一小批（Mini-batch）样本估算梯度并更新网络参数的优化方法，大幅降低大数据集的每步计算开销。",
      examPoint: "常配合动量（Momentum）抑制震荡、加速穿越平坦区并帮助跳出局部极小值。"
    },
    {
      id: "dlg-adam",
      term: "Adam",
      fullEn: "Adaptive Moment Estimation",
      cnName: "自适应矩估计优化器",
      category: "基础与优化",
      definition: "结合了一阶动量（Momentum）与二阶自适应学习率（RMSprop）的常用优化器，为每个参数动态调整独立更新步长。",
      examPoint: "收敛快、对初始学习率相对不敏感，是深度学习实战与大模型训练（AdamW）的默认首选。"
    },
    {
      id: "dlg-bn",
      term: "BN",
      fullEn: "Batch Normalization",
      cnName: "批归一化",
      category: "基础与优化",
      definition: "在训练时对每个小批次（Mini-batch）的中间层激活值按通道做零均值、单位方差标准化，再通过可学习参数 γ、β 缩放平移的正则化技术。",
      examPoint: "作用：稳定深层激活分布、加速收敛、允许更大学习率并具轻微正则化效果；推理时改用训练阶段统计的移动均值/方差。"
    },
    {
      id: "dlg-dropout",
      term: "Dropout",
      fullEn: "Random Neuron Dropping",
      cnName: "随机失活（丢弃法）",
      category: "基础与优化",
      definition: "在训练阶段的每次前向传播中，以概率 p 随机将一部分隐藏层神经元输出置零，迫使网络不依赖单一路径从而抑制过拟合。",
      examPoint: "等价于隐式训练大量子网络做集成；测试/推理阶段必须关闭 Dropout 并保持激活期望一致。"
    },
    {
      id: "dlg-epoch",
      term: "Epoch / Batch Size",
      fullEn: "Training Epoch & Mini-Batch Size",
      cnName: "训练轮次与批大小",
      category: "基础与优化",
      definition: "Epoch 指全部训练样本完整遍历网络一次；Batch Size 指单次梯度更新所使用的样本数量。",
      examPoint: "每轮参数更新步数 = ⌈训练样本总数 / Batch Size⌉；过大占显存且易泛化变差，过小梯度噪声大。"
    },
    {
      id: "dlg-earlystop",
      term: "EarlyStopping",
      fullEn: "Early Stopping Callback",
      cnName: "早停法",
      category: "基础与优化",
      definition: "在训练过程中持续监控验证集指标（如 val_loss），当连续 patience 轮不再改善时提前终止训练的防过拟合策略。",
      examPoint: "Keras 中常配合 restore_best_weights=True 使用，自动恢复验证集最优时刻的权重。"
    },

    /* ==================== 2. 计算机视觉与 CNN ==================== */
    {
      id: "dlg-cv",
      term: "CV",
      fullEn: "Computer Vision",
      cnName: "计算机视觉",
      category: "视觉与CNN",
      definition: "研究让计算机从图像或视频中自动提取语义信息并理解视觉世界的学科，核心任务涵盖图像分类、目标检测、语义分割与图像生成。",
      examPoint: "深度学习时代以 CNN 和 Vision Transformer（ViT）为两大核心主干。"
    },
    {
      id: "dlg-cnn",
      term: "CNN",
      fullEn: "Convolutional Neural Network",
      cnName: "卷积神经网络",
      category: "视觉与CNN",
      definition: "专为网格状数据（尤其是图像）设计的深度神经网络，通过卷积层、池化层和全连接层逐级提取从边缘纹理到高层语义的层级视觉特征。",
      examPoint: "两大核心思想：「局部连接」与「权值共享」，大幅减少参数量并赋予平移不变性。"
    },
    {
      id: "dlg-pooling",
      term: "Pooling",
      fullEn: "Pooling Layer (Max / Average)",
      cnName: "池化层",
      category: "视觉与CNN",
      definition: "对卷积特征图进行局部下采样汇总的操作，常见为最大池化（MaxPooling，保留最显著特征）与平均池化（AvgPooling，平滑保留背景信息）。",
      examPoint: "作用：降低特征图尺寸与计算量、扩大后续层感受野、增强对微小平移与形变的鲁棒性，且本身无待学习参数。"
    },
    {
      id: "dlg-padding",
      term: "Padding / Stride",
      fullEn: "Zero Padding & Convolution Stride",
      cnName: "填充与步长",
      category: "视觉与CNN",
      definition: "Padding 指在特征图四周补零以保护边缘信息并控制输出尺寸（valid 不填充、same 保持宽高一致）；Stride 指卷积核每次滑动的像素跨度。",
      examPoint: "输出尺寸必背公式：O = ⌊(W - K + 2P) / S⌋ + 1。"
    },
    {
      id: "dlg-rf",
      term: "Receptive Field",
      fullEn: "Receptive Field",
      cnName: "感受野",
      category: "视觉与CNN",
      definition: "卷积神经网络中某一层特征图上的单个像素点，映射回原始输入图像所覆盖的区域大小。",
      examPoint: "网络越深感受野越大；两个 3×3 卷积串联与单个 5×5 卷积感受野相同，但参数更少、非线性更强（VGG 核心思想）。"
    },
    {
      id: "dlg-resnet",
      term: "ResNet",
      fullEn: "Residual Network",
      cnName: "残差网络",
      category: "视觉与CNN",
      definition: "通过引入「恒等快捷连接（Skip / Shortcut Connection）」让网络学习残差映射 F(x) = H(x) - x、输出 y = F(x) + x 的深度卷积架构。",
      examPoint: "彻底解决极深网络的「退化问题」并缓解梯度消失（反向传播存在恒等路径 +1），使训练百层以上网络成为可能。"
    },
    {
      id: "dlg-vgg",
      term: "VGG / Inception",
      fullEn: "VGGNet & GoogLeNet Inception",
      cnName: "经典卷积主干网络",
      category: "视觉与CNN",
      definition: "VGG 主张规整地重复堆叠 3×3 小卷积核以加深网络；Inception（GoogLeNet）则在同一层并行使用 1×1、3×3、5×5 多尺度卷积核并拼接多尺度特征。",
      examPoint: "Inception 中 1×1 卷积的核心作用是跨通道降维（减少计算量）并增加非线性表达。"
    },
    {
      id: "dlg-unet",
      term: "U-Net",
      fullEn: "U-Shaped Encoder-Decoder Network",
      cnName: "U 型分割网络",
      category: "视觉与CNN",
      definition: "对称的「编码器下采样提取语义 + 解码器上采样恢复分辨率」架构，并在同尺度编解码层之间通过跳跃连接拼接特征图。",
      examPoint: "既广泛用于医学图像语义分割，也是 Stable Diffusion 等扩散模型核心去噪主干网络。"
    },
    {
      id: "dlg-tl",
      term: "Transfer Learning",
      fullEn: "Transfer Learning & Fine-tuning",
      cnName: "迁移学习与微调",
      category: "视觉与CNN",
      definition: "将在大型源数据集（如 ImageNet）上已训练好的预训练模型权重迁移到新目标任务，通过「冻结底层特征提取器」或「小学习率解冻微调（Fine-tuning）」快速适配。",
      examPoint: "小样本场景提效神器：底层学通用边缘/纹理，顶层学任务特定语义；微调时务必调小学习率防破坏原有特征。"
    },
    {
      id: "dlg-gradcam",
      term: "Grad-CAM",
      fullEn: "Gradient-weighted Class Activation Mapping",
      cnName: "梯度加权类激活映射",
      category: "视觉与CNN",
      definition: "利用目标类别得分对最后一个卷积层特征图的梯度均值作为通道权重，加权融合特征图生成视觉热力图的可解释性方法。",
      examPoint: "直观高亮图像中促使 CNN 做出分类决策的关键关注区域，无需修改原网络结构。"
    },
    {
      id: "dlg-ocr",
      term: "OCR",
      fullEn: "Optical Character Recognition",
      cnName: "光学字符识别",
      category: "视觉与CNN",
      definition: "将扫描文档、自然场景图片中的印刷体或手写文字自动检测定位并转换为可编辑计算机文本的技术。",
      examPoint: "现代深度学习 OCR 典型流水线：文本检测（找框）→ 文本识别（CNN 提特征 + RNN/Transformer + CTC 解码）。"
    },

    /* ==================== 3. 序列模型与自然语言处理 ==================== */
    {
      id: "dlg-nlp",
      term: "NLP",
      fullEn: "Natural Language Processing",
      cnName: "自然语言处理",
      category: "序列与NLP",
      definition: "研究让计算机理解、分析、生成与交互人类自然语言（文本/语音转写）的人工智能核心领域。",
      examPoint: "典型任务：情感分析、命名实体识别、机器翻译（NMT）、文本摘要与智能问答。"
    },
    {
      id: "dlg-rnn",
      term: "RNN",
      fullEn: "Recurrent Neural Network",
      cnName: "循环神经网络",
      category: "序列与NLP",
      definition: "专门处理变长序列数据的神经网络，通过在时间步之间传递「隐藏状态 h_t = f(W·x_t + U·h_{t-1} + b)」并共享权重，实现对历史上下文信息的记忆。",
      examPoint: "致命缺陷：长序列训练时沿时间反向传播（BPTT）极易发生梯度消失/爆炸，难以捕捉长距离依赖，且串行计算难并行。"
    },
    {
      id: "dlg-lstm",
      term: "LSTM",
      fullEn: "Long Short-Term Memory",
      cnName: "长短期记忆网络",
      category: "序列与NLP",
      definition: "为克服标准 RNN 梯度消失而设计的门控循环网络，引入独立的「细胞状态（Cell State）」传送带以及遗忘门、输入门、输出门三个门控单元精细控制记忆留存。",
      examPoint: "遗忘门决定丢弃多少旧记忆，输入门决定写入多少新信息，输出门控制对外输出；细胞状态加法更新极大缓解梯度消失。"
    },
    {
      id: "dlg-gru",
      term: "GRU",
      fullEn: "Gated Recurrent Unit",
      cnName: "门控循环单元",
      category: "序列与NLP",
      definition: "LSTM 的经典轻量化变体，将细胞状态与隐藏状态合并，仅保留「更新门」和「重置门」两个门控机制。",
      examPoint: "参数更少、训练更快，在许多中小规模序列任务上能取得与 LSTM 相当的精度。"
    },
    {
      id: "dlg-bilstm",
      term: "Bi-LSTM",
      fullEn: "Bidirectional LSTM",
      cnName: "双向长短期记忆网络",
      category: "序列与NLP",
      definition: "由前向（从左到右）和后向（从右到左）两层独立 LSTM 组成，将每个时间步的正反向隐藏状态拼接，同时融合上文与下文完整语境。",
      examPoint: "非常适用于情感分析、词性标注、序列标注等可获取完整输入句子的理解类任务。"
    },
    {
      id: "dlg-seq2seq",
      term: "Seq2Seq",
      fullEn: "Sequence-to-Sequence",
      cnName: "序列到序列（编码器-解码器）",
      category: "序列与NLP",
      definition: "由编码器（Encoder，将输入变长序列压缩为语义表示）与解码器（Decoder，自回归逐步生成目标变长序列）组成的端到端框架。",
      examPoint: "机器翻译、文本摘要、对话生成的基础范式；传统固定长度上下文向量存在信息瓶颈，引入 Attention 后彻底突破。"
    },
    {
      id: "dlg-onehot",
      term: "One-Hot",
      fullEn: "One-Hot Encoding",
      cnName: "独热编码",
      category: "序列与NLP",
      definition: "将词表中每个词表示为长度等于词表大小 V、仅对应索引位置为 1 其余全为 0 的高维稀疏二进制向量。",
      examPoint: "缺点：维度灾难（极度稀疏），且任意两词向量正交（内积恒为 0），完全无法表达词与词之间的语义相似度。"
    },
    {
      id: "dlg-bow",
      term: "BoW / TF-IDF",
      fullEn: "Bag-of-Words & Term Frequency-Inverse Document Frequency",
      cnName: "词袋模型与 TF-IDF",
      category: "序列与NLP",
      definition: "BoW 忽略语序仅统计词频构成文本向量；TF-IDF 在词频（TF）基础上乘以逆文档频率（IDF），提高文档特色关键词权重、压低「的/是」等常见停用词权重。",
      examPoint: "传统文本分类经典表示法，缺点是完全丢失词序与上下文语义（“狗咬人”与“人咬狗”向量相同）。"
    },
    {
      id: "dlg-embedding",
      term: "Embedding / Word2Vec",
      fullEn: "Word Embedding & Word2Vec",
      cnName: "词嵌入与 Word2Vec",
      category: "序列与NLP",
      definition: "将高维稀疏离散词索引映射到低维稠密连续实数空间（如 128~768 维），使语义相近的词在向量空间距离更近；Word2Vec 包含 CBOW 与 Skip-gram 两种自监督训练架构。",
      examPoint: "Keras Embedding 层可直接端到端学习词向量；经典语义算术：King - Man + Woman ≈ Queen。"
    },
    {
      id: "dlg-attention",
      term: "Attention",
      fullEn: "Attention Mechanism",
      cnName: "注意力机制",
      category: "序列与NLP",
      definition: "通过计算查询（Query）与各键（Key）的相似度得分并经 Softmax 归一化为权重，对值（Value）进行动态加权求和，让模型按需聚焦输入中最关键的部分。",
      examPoint: "缩放点积注意力必背公式：Attention(Q, K, V) = Softmax(QK^T / √d_k) V；除以 √d_k 防止内积过大导致 Softmax 梯度消失。"
    },
    {
      id: "dlg-selfattn",
      term: "Self-Attention",
      fullEn: "Self-Attention Mechanism",
      cnName: "自注意力机制",
      category: "序列与NLP",
      definition: "Query、Key、Value 全部由同一输入序列通过不同线性投影生成，使序列中任意两个位置只需一步即可直接交互计算依赖关系。",
      examPoint: "核心优势：任意长距离依赖路径长度均为 O(1) 且天然高度并行；需配合位置编码（Positional Encoding）注入词序信息。"
    },
    {
      id: "dlg-transformer",
      term: "Transformer",
      fullEn: "Transformer Architecture",
      cnName: "Transformer 架构",
      category: "序列与NLP",
      definition: "完全抛弃循环（RNN）与卷积结构，仅由多头自注意力（Multi-Head Self-Attention）、前馈网络（FFN）、残差连接与层归一化（LayerNorm）堆叠而成的序列建模架构。",
      examPoint: "现代大语言模型（BERT、GPT 等）与多模态模型的统一基石；支持大规模 GPU 并行训练。"
    },

    /* ==================== 4. 预训练大模型与高效微调 ==================== */
    {
      id: "dlg-llm",
      term: "PLM / LLM",
      fullEn: "Pre-trained / Large Language Model",
      cnName: "预训练模型 / 大语言模型",
      category: "大模型与微调",
      definition: "先在海量无标注语料上通过自监督目标（如掩码预测或下一词预测）学得通用语言知识的模型（PLM）；当参数量扩展至数十亿至数千亿规模并涌现复杂推理能力时称为大语言模型（LLM）。",
      examPoint: "使用范式：「预训练 + 微调（Pre-train & Fine-tune）」或大模型时代的「提示/上下文学习」。"
    },
    {
      id: "dlg-bert",
      term: "BERT",
      fullEn: "Bidirectional Encoder Representations from Transformers",
      cnName: "双向 Transformer 编码器预训练模型",
      category: "大模型与微调",
      definition: "基于 Transformer Encoder 架构的深度双向预训练语言模型，通过「掩码语言模型（MLM）」和「下一句预测（NSP）」学习深层双向上下文语义表示。",
      examPoint: "Encoder-only 代表，擅长文本分类、情感分析、命名实体识别、阅读理解等自然语言理解（NLU）任务。"
    },
    {
      id: "dlg-gpt",
      term: "GPT",
      fullEn: "Generative Pre-trained Transformer",
      cnName: "生成式预训练 Transformer",
      category: "大模型与微调",
      definition: "基于 Transformer Decoder-only 架构与因果掩码自注意力（只能看前文），以「预测下一个词元（Next Token Prediction）」为核心自监督目标的生成式大模型系列。",
      examPoint: "Decoder-only 代表，擅长文本续写、对话问答、代码生成与复杂推理等开放式生成任务。"
    },
    {
      id: "dlg-token",
      term: "Token / Tokenization",
      fullEn: "Token & Subword Tokenization",
      cnName: "词元与分词",
      category: "大模型与微调",
      definition: "将连续原始文本切分为模型可处理的最小离散语义单元（词、子词或字）并映射为整数 ID 的过程（常用算法如 BPE、WordPiece）。",
      examPoint: "子词分词（Subword）在词表大小与未登录词（OOV）覆盖率之间取得最佳平衡。"
    },
    {
      id: "dlg-peft",
      term: "PEFT",
      fullEn: "Parameter-Efficient Fine-Tuning",
      cnName: "参数高效微调",
      category: "大模型与微调",
      definition: "在大模型下游适配时冻结绝大多数原始预训练权重，仅引入并训练极少量（通常 < 1%）新增参数以大幅降低显存占用与训练成本的技术统称。",
      examPoint: "代表方法：LoRA、Adapter、Prefix-tuning、Prompt-tuning，有效避免全量微调导致的灾难性遗忘与高昂算力开销。"
    },
    {
      id: "dlg-lora",
      term: "LoRA",
      fullEn: "Low-Rank Adaptation",
      cnName: "低秩自适应微调",
      category: "大模型与微调",
      definition: "最主流的 PEFT 方法，冻结原权重矩阵 W，在旁路并联两个低秩分解矩阵 A 和 B（ΔW = B·A，秩 r ≪ d）仅训练 A、B 来近似权重增量。",
      examPoint: "核心亮点：训练参数量骤降数个数量级，且推理时可将 BA 直接合并回原权重 W + BA，实现「零额外推理延迟」。"
    },
    {
      id: "dlg-cot",
      term: "Prompt / CoT",
      fullEn: "Prompt Engineering & Chain-of-Thought",
      cnName: "提示工程与思维链",
      category: "大模型与微调",
      definition: "提示工程指在不改动模型权重的前提下精心设计输入指令以激发大模型能力；思维链（CoT）则引导模型显式输出分步推理过程，显著提升数学与逻辑题准确率。",
      examPoint: "经典触发语如“请一步一步思考（Let's think step by step）”，属于零样本/少样本推理增强技巧。"
    },
    {
      id: "dlg-icl",
      term: "ICL / Few-shot",
      fullEn: "In-Context Learning & Few-shot Prompting",
      cnName: "上下文学习与少样本提示",
      category: "大模型与微调",
      definition: "无需反向传播更新任何模型参数，仅在输入的上下文（Prompt）中给出少量「输入→输出」示例，大语言模型即可模仿规律完成新任务的能力。",
      examPoint: "0 个示例称 Zero-shot，1 个称 One-shot，多个称 Few-shot；完全不修改模型权重。"
    },
    {
      id: "dlg-rag",
      term: "RAG",
      fullEn: "Retrieval-Augmented Generation",
      cnName: "检索增强生成",
      category: "大模型与微调",
      definition: "在调用大语言模型回答前，先将用户问题向量化并从外部知识库检索相关文档片段（Chunks），拼接到上下文中交由模型生成有据可查的回答。",
      examPoint: "核心价值：显著缓解大模型「幻觉」、弥补知识时效性滞后并低成本接入私有领域知识，无需重新训练模型。"
    },
    {
      id: "dlg-agent",
      term: "Agent / ReAct",
      fullEn: "LLM Agent & Reasoning + Acting",
      cnName: "大模型智能体与 ReAct 框架",
      category: "大模型与微调",
      definition: "以大语言模型为大脑、具备规划决策、记忆与外部工具调用（Tool Calling）能力的自主系统；ReAct 将「思考（Thought）→ 行动（Action）→ 观察（Observation）」循环交替。",
      examPoint: "把静态聊天机器人升级为能查资料、写代码、调用 API 解决多步复杂任务的执行体。"
    },

    /* ==================== 5. 生成式 AI、语音与多模态 ==================== */
    {
      id: "dlg-aigc",
      term: "AIGC",
      fullEn: "AI-Generated Content",
      cnName: "人工智能生成内容",
      category: "生成与多模态",
      definition: "利用生成式人工智能模型（如 LLM、扩散模型等）自动创作文本、图像、音频、视频与代码等多模态数字内容的新型生产范式。",
      examPoint: "代表技术栈：文本（GPT/LLM）、文生图（Stable Diffusion/Midjourney）、多模态理解与生成。"
    },
    {
      id: "dlg-gan",
      term: "GAN",
      fullEn: "Generative Adversarial Network",
      cnName: "生成对抗网络",
      category: "生成与多模态",
      definition: "由「生成器（Generator，从随机噪声合成逼真样本）」与「判别器（Discriminator，分辨真假样本）」构成的零和博弈对抗训练框架。",
      examPoint: "双方交替优化直至达到纳什均衡（判别器无法分辨真假）；典型痛点是训练不稳定与「模式坍塌（Mode Collapse）」。"
    },
    {
      id: "dlg-diffusion",
      term: "Diffusion / DDPM",
      fullEn: "Denoising Diffusion Probabilistic Model",
      cnName: "扩散模型",
      category: "生成与多模态",
      definition: "包含「前向加噪过程」（逐步向图像注入高斯噪声直至变为纯噪声）与「反向去噪过程」（训练 U-Net 等网络逐步预测并去除噪声还原清晰图像）的生成模型。",
      examPoint: "相比 GAN 训练极其稳定、生成多样性与画质极高，是 Stable Diffusion 等文生图系统的核心底座。"
    },
    {
      id: "dlg-clip",
      term: "CLIP",
      fullEn: "Contrastive Language-Image Pre-training",
      cnName: "对比语言-图像预训练模型",
      category: "生成与多模态",
      definition: "由图像编码器和文本编码器构成的双塔多模态模型，在海量图文对上通过「对比学习」拉近匹配图文的向量相似度、推远不匹配图文的距离。",
      examPoint: "打通视觉与语言统一嵌入空间，赋予强大的零样本（Zero-shot）图像分类及文生图语义引导能力。"
    },
    {
      id: "dlg-asr",
      term: "ASR / TTS",
      fullEn: "Automatic Speech Recognition / Text-to-Speech",
      cnName: "自动语音识别与语音合成",
      category: "生成与多模态",
      definition: "ASR（Speech-to-Text）将连续语音波形/梅尔频谱自动转写为文字（如 Whisper、Conformer）；TTS 则是其逆过程，将文本合成为自然流畅的人声语音。",
      examPoint: "语音特征提取常涉及分帧加窗、FFT 快速傅里叶变换与梅尔频谱（Mel-Spectrogram）。"
    },
    {
      id: "dlg-ctc",
      term: "CTC",
      fullEn: "Connectionist Temporal Classification",
      cnName: "联结主义时序分类",
      category: "生成与多模态",
      definition: "解决语音识别和 OCR 中「输入帧序列长度远大于输出字符长度、且缺乏逐帧强制对齐标注」问题的端到端损失函数，通过引入空白符（blank）折叠连续重复字符实现自动对齐。",
      examPoint: "端到端 ASR/OCR 的关键组件，免除了传统 HMM-GMM 烦琐的帧级音素切分对齐。"
    },
    {
      id: "dlg-distill",
      term: "Knowledge Distillation",
      fullEn: "Knowledge Distillation",
      cnName: "知识蒸馏",
      category: "生成与多模态",
      definition: "一种模型压缩方法，让参数量小的「学生模型（Student）」去拟合体积庞大、精度高的「教师模型（Teacher）」经温度平滑后的软概率分布（Soft Targets）。",
      examPoint: "软标签中蕴含了丰富的类间相似「暗知识」，帮助小模型在保持轻量高速部署的同时逼近大模型精度。"
    },
    {
      id: "dlg-onnx",
      term: "ONNX",
      fullEn: "Open Neural Network Exchange",
      cnName: "开放神经网络交换格式",
      category: "生成与多模态",
      definition: "跨深度学习框架的开放模型表示标准，允许将 PyTorch、TensorFlow/Keras 等不同框架训练的模型导出为统一的计算图文件并在多种推理引擎上部署。",
      examPoint: "解决「训练框架与生产部署环境解耦」难题，常配合 ONNX Runtime / TensorRT 实现跨平台高性能推理。"
    }
  ];
})(window);
