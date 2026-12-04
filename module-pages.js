const modulePages = {
  '/research/problem': {
    intro: [
      'The task is to recognize known UAV models from RF observations while rejecting models unseen during training.',
      '研究任务是根据射频观测识别已知无人机机型，并拒识训练中未见的机型。'
    ],
    visual: [
      'Compare closed-set and open-set decisions for the same illustrative observation.',
      '对比同一个示意观测在闭集和开集条件下的判决。'
    ],
    technical: [
      'Document the label space, known and unknown classes, and the final decision rule here.',
      '此处将记录标签空间、已知类与未知类，以及最终判决规则。'
    ],
    related: ['/research/motivation', '/method/reciprocal', '/experiments/metrics']
  },
  '/research/motivation': {
    intro: [
      'The proposed method combines RF representation learning, latent prediction and reciprocal scoring to study fine-grained recognition and unknown rejection.',
      '拟议方法结合射频表征学习、潜在预测与互反评分，研究细粒度识别和未知拒识。'
    ],
    visual: [
      'Compare the roles of discriminative features, predictive evidence and reciprocal scoring.',
      '对比判别特征、预测证据和互反评分各自的作用。'
    ],
    technical: [
      'Reserve this area for the research questions and the rationale for the proposed branches.',
      '此处将说明研究问题与各分支的设计依据。'
    ],
    related: ['/research/problem', '/method/architecture', '/experiments/ablations']
  },
  '/method/architecture': {
    intro: [
      'RF and JEPA branches share the time–frequency input and meet when the predictive gate modulates the fine RF feature.',
      '射频分支与 JEPA 分支共用时频输入，在预测门控调制细粒度射频特征时汇合。'
    ],
    visual: [
      'Select a node to inspect its inputs, outputs and related module.',
      '选择节点，查看其输入、输出和相关模块。'
    ],
    technical: [
      'The diagram represents the proposed signal flow. Architecture and training choices remain under study.',
      '图中展示拟议的信号流。架构和训练方案仍在研究中。'
    ],
    related: ['/method/rf', '/method/jepa', '/method/modulation']
  },
  '/method/rf': {
    intro: [
      'The RF encoder transforms a shared time–frequency representation into features for coarse and fine supervision.',
      '射频编码器从共用时频表征中提取特征，用于粗粒度和细粒度监督。'
    ],
    visual: [
      'Planned explorer for signal processing and the resulting feature representations.',
      '计划展示信号处理过程与生成的特征表征。'
    ],
    technical: [
      'Document the time–frequency input, RF backbone and output feature dimensions once specified.',
      '方案确定后补充时频输入、射频骨干和输出特征维度。'
    ],
    related: ['/method/architecture', '/method/hierarchy', '/method/modulation']
  },
  '/method/jepa': {
    intro: [
      'The JEPA branch compares a prediction from visible context with a separately encoded target to obtain a latent residual.',
      'JEPA 分支将基于可见上下文的预测与单独编码的目标比较，得到潜在残差。'
    ],
    visual: [
      'Inspect the illustrative context, target and residual views. A fuller predictor walkthrough can build on this explorer.',
      '查看上下文、目标与残差示意。后续将在此基础上补充预测过程。'
    ],
    technical: [
      'Record context and target construction, masking, predictor inputs and residual dimensions.',
      '记录上下文与目标的构造方式、遮蔽方案、预测器输入和残差维度。'
    ],
    related: ['/method/architecture', '/method/rf', '/method/modulation']
  },
  '/method/hierarchy': {
    intro: [
      'Hierarchical learning uses coarse brand labels and fine model labels where the dataset provides both.',
      '在数据集提供两级标签时，层次学习采用粗粒度品牌标签和细粒度机型标签。'
    ],
    visual: [
      'Expand the illustrative brand and model tree to inspect the two label levels.',
      '展开品牌与机型示意树，浏览两个标签层级。'
    ],
    technical: [
      'Describe the representation branches and label requirements after the hierarchy and objectives are finalized.',
      '层次结构和学习目标确定后，补充表征分支与标签要求。'
    ],
    related: ['/method/rf', '/method/modulation', '/experiments/datasets']
  },
  '/method/modulation': {
    intro: [
      'A gate derived from predictive residuals modulates the fine RF feature one dimension at a time.',
      '由预测残差生成的门控逐维调制细粒度射频特征。'
    ],
    visual: [
      'Inspect a step-by-step multiplication of an illustrative feature vector and gate.',
      '逐步查看示意特征向量与门控向量的逐元素乘法。'
    ],
    technical: [
      'Specify the residual aggregation, gate parameterization and feature dimensions.',
      '此处将说明残差聚合、门控参数化和特征维度。'
    ],
    related: ['/method/jepa', '/method/hierarchy', '/method/reciprocal']
  },
  '/method/reciprocal': {
    intro: [
      'Reciprocal geometry scores the modulated feature against class-specific reciprocal points and applies a decision threshold.',
      '互反几何根据调制特征与各类互反点计算相容度，再应用判决阈值。'
    ],
    visual: [
      'Planned embedding and threshold explorer for known-class assignment and unknown rejection.',
      '计划通过嵌入与阈值演示查看已知类分配和未知拒识。'
    ],
    technical: [
      'The score convention and calibration procedure will be documented once specified.',
      '评分约定和校准流程确定后将在此记录。'
    ],
    related: ['/method/modulation', '/research/problem', '/experiments/metrics']
  },
  '/experiments/datasets': {
    intro: [
      'The protocol will document RF datasets, label hierarchies and how observations are assigned to known and unknown splits.',
      '评估协议将记录射频数据集、标签层级，以及已知与未知观测的划分方法。'
    ],
    visual: [
      'Planned table for dataset characteristics and evaluation splits.',
      '计划用表格展示数据特征和评估划分。'
    ],
    technical: [
      'Dataset selection and the split protocol are pending. Record acquisition, labels, sample counts and split units after confirmation.',
      '数据集选择和划分协议待定。确认后补充采集方式、标签、样本数和划分单位。'
    ],
    related: ['/resources/datasets', '/experiments/baselines', '/experiments/metrics']
  },
  '/experiments/baselines': {
    intro: [
      'Candidate baselines will be compared on compatible inputs, labels and evaluation protocols.',
      '将在输入、标签和评估协议可比的条件下比较候选基线。'
    ],
    visual: [
      'Planned comparison table for the protocol, runs and reported metrics.',
      '计划通过对照表展示评估协议、实验和报告指标。'
    ],
    technical: [
      'Confirm the candidate methods, configurations and comparable evaluation settings before adding results.',
      '确认候选方法、配置和可比评估设置后再补充结果。'
    ],
    related: ['/experiments/datasets', '/experiments/metrics', '/experiments/ablations']
  },
  '/experiments/metrics': {
    intro: [
      'The evaluation will report known-model recognition and unknown rejection separately.',
      '评估将分别报告已知机型识别和未知拒识。'
    ],
    visual: [
      'Planned metric guide and table for AUROC, OSCR, FPR95, known-class accuracy and unknown recall.',
      '计划为 AUROC、OSCR、FPR95、已知类准确率和未知召回率提供说明与表格。'
    ],
    technical: [
      'Record metric definitions and threshold selection before reporting measured values.',
      '报告实测数值前，将先记录指标定义和阈值选择方法。'
    ],
    related: ['/experiments/datasets', '/experiments/baselines', '/method/reciprocal']
  },
  '/experiments/ablations': {
    intro: [
      'Ablations are intended to isolate contributions from prediction, hierarchical supervision, modulation and reciprocal geometry.',
      '消融研究旨在分别评估预测、层次监督、调制和互反几何的贡献。'
    ],
    visual: [
      'Planned table for comparing component configurations under the same protocol.',
      '计划在同一评估协议下对比各组件配置。'
    ],
    technical: [
      'Specify the controlled variants and shared settings. Ablation results are pending.',
      '此处将说明对照版本与共用设置。消融结果待补充。'
    ],
    related: ['/experiments/baselines', '/experiments/metrics', '/method/architecture']
  },
  '/experiments/features': {
    intro: [
      'Feature visualization will examine embeddings, residual maps and score distributions after evaluation.',
      '评估完成后，将查看嵌入、残差图和得分分布。'
    ],
    visual: [
      'Planned views for embeddings, residual channels and known versus unknown scores.',
      '计划展示嵌入、残差通道以及已知与未知样本得分。'
    ],
    technical: [
      'Document the source data and visualization settings when measured outputs are available.',
      '获得实测输出后，将记录数据来源和可视化设置。'
    ],
    related: ['/method/modulation', '/method/reciprocal', '/experiments/metrics']
  },
  '/resources/publications': {
    intro: [
      'The project manuscript and related publications will be listed here as they become available.',
      '项目稿件和相关论文将在就绪后列于此处。'
    ],
    visual: [
      'Planned searchable publication and reference list.',
      '计划提供可搜索的论文和参考资料列表。'
    ],
    technical: [
      'The manuscript is in preparation. Publication and citation details are pending.',
      '稿件准备中，出版和引用信息待补充。'
    ],
    related: ['/resources/datasets', '/resources/code', '/research/motivation']
  },
  '/resources/datasets': {
    intro: [
      'Verified dataset sources and access information will be listed separately from the evaluation protocol.',
      '此处将单独列出经核验的数据集来源和访问方式，评估协议另见实验部分。'
    ],
    visual: [
      'Planned filterable list of dataset sources and access conditions.',
      '计划提供可筛选的数据集来源及访问条件列表。'
    ],
    technical: [
      'Source links, release details and access conditions will be added after verification.',
      '核验后将补充来源链接、发布详情和访问条件。'
    ],
    related: ['/experiments/datasets', '/resources/publications', '/resources/code']
  },
  '/resources/code': {
    intro: [
      'Implementation and citation information will be listed here when released.',
      '实现与引用信息将在发布后列于此处。'
    ],
    visual: [
      'Planned index of code releases, documentation and citation formats.',
      '计划提供代码版本、文档和引用格式索引。'
    ],
    technical: [
      'Code and BibTeX details are pending.',
      '代码与 BibTeX 引用信息待补充。'
    ],
    related: ['/resources/publications', '/resources/datasets', '/method/architecture']
  }
};

