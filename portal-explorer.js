const explorerModules = {
  iq: {
    box: [28, 40, 143, 32], route: 'rf', related: 'hierarchy', color: 'rf',
    title: ['Raw I/Q Signal', '原始 I/Q 信号'],
    description: ['Complex baseband I/Q samples represent the received RF observation.', '复数基带 I/Q 样本表示接收到的射频观测。'],
    input: ['Received RF observation', '接收到的射频观测'],
    output: ['Complex I/Q time series', '复数 I/Q 时间序列'],
    role: ['Provides the original observation for shared time–frequency processing.', '为共享的时频处理提供原始观测。']
  },
  stft: {
    box: [204, 40, 143, 32], route: 'rf', related: 'jepa', color: 'rf',
    title: ['STFT Transformation', '短时傅里叶变换'],
    label: ['STFT', 'STFT 变换'],
    description: ['The short-time Fourier transform maps the complex signal into a time–frequency representation.', '短时傅里叶变换将复数信号转化为时频表征。'],
    input: ['Complex I/Q time series', '复数 I/Q 时间序列'],
    output: ['Time–frequency representation X', '时频表征 X'],
    role: ['Prepares a representation for both learning streams.', '为两条学习分支准备输入表征。']
  },
  input: {
    box: [380, 40, 348, 32], route: 'rf', related: 'jepa', color: 'rf',
    title: ['RF Representation Input', '射频表征输入'],
    description: ['The time–frequency representation is the shared starting point for discriminative and predictive learning.', '时频表征是判别学习和预测学习的共同起点。'],
    input: ['STFT output', 'STFT 输出'],
    output: ['Time–frequency input X', '时频输入 X'],
    role: ['Feeds both streams. View construction for the predictive branch remains abstract here.', '向两条分支提供输入。此处以抽象方式表示预测分支的视图构造。']
  },
  rf: {
    box: [69, 148, 183, 37], route: 'rf', related: 'hierarchy', color: 'rf',
    title: ['RF Feature Encoder', 'RF 特征编码器'],
    description: ['Extracts shared discriminative features from the time–frequency input.', '从时频输入中提取共享的判别特征。'],
    input: ['Time–frequency representation X', '时频表征 X'],
    output: ['Shared RF feature h', '共享射频特征 h'],
    role: ['Supplies features for both coarse and fine semantic supervision.', '为粗粒度与细粒度语义监督提供特征。']
  },
  coarse: {
    box: [27, 223, 133, 45], route: 'hierarchy', related: 'rf', color: 'rf',
    title: ['Coarse Representation', '粗粒度表征'],
    label: ['Coarse feature', '粗粒度特征'],
    symbol: 'z_c',
    description: ['Represents broader semantics such as brand when the dataset provides those labels.', '当数据集提供相应标签时，表征品牌等粗粒度语义。'],
    input: ['Shared RF feature h', '共享射频特征 h'],
    output: ['Coarse feature z_c', '粗粒度特征 z_c'],
    role: ['Supports the coarse level of hierarchical supervision.', '支持层次监督的粗粒度层级。']
  },
  fine: {
    box: [174, 223, 135, 45], route: 'hierarchy', related: 'modulation', color: 'rf',
    title: ['Fine Representation', '细粒度表征'],
    label: ['Fine feature', '细粒度特征'],
    symbol: 'z_f',
    description: ['Captures RF distinctions across UAV models.', '捕捉不同无人机机型之间的射频差异。'],
    input: ['Shared RF feature h', '共享射频特征 h'],
    output: ['Fine feature z_f', '细粒度特征 z_f'],
    role: ['Provides the model-level representation that the predictive gate will modulate.', '提供由预测门控调制的机型级表征。']
  },
  context: {
    box: [354, 148, 170, 37], route: 'jepa', related: 'modulation', color: 'jepa',
    title: ['Context Encoder', '上下文编码器'],
    description: ['Embeds a visible context for latent prediction.', '编码可见上下文，为潜在预测提供输入。'],
    input: ['Context view X_C', '上下文视图 X_C'],
    output: ['Context latent Z_C', '上下文潜在表征 Z_C'],
    role: ['Supplies the information used by the Predictor to estimate the target representation.', '向预测器提供用于估计目标表征的信息。']
  },
  target: {
    box: [553, 148, 174, 37], route: 'jepa', related: 'modulation', color: 'jepa',
    title: ['Target Encoder', '目标编码器'],
    description: ['Produces the target latent used to compare against the prediction.', '生成用于与预测结果比较的目标潜在表征。'],
    input: ['Target view X_T', '目标视图 X_T'],
    output: ['Target latent Z_T', '目标潜在表征 Z_T'],
    role: ['Provides the comparison target for the residual calculation.', '为残差计算提供比较目标。']
  },
  predictor: {
    box: [354, 200, 170, 33], route: 'jepa', related: 'modulation', color: 'jepa',
    title: ['JEPA Predictor', 'JEPA 预测器'],
    description: ['Predicts the target latent representation from contextual information.', '根据上下文信息预测目标潜在表征。'],
    input: ['Context latent Z_C', '上下文潜在表征 Z_C'],
    output: ['Predicted target latent', '预测目标潜在表征'],
    role: ['Supplies the prediction used to construct the latent prediction residual.', '提供用于构建潜在预测残差的预测结果。']
  },
  residual: {
    box: [424, 249, 303, 38], route: 'jepa', related: 'modulation', color: 'jepa',
    title: ['Multi-dimensional Latent Prediction Residual', '多维潜在预测残差'],
    label: ['Latent Residual Vector', '多维潜在残差'],
    symbol: 'Δ_k',
    description: ['Compares the predicted and encoded target latents while retaining their multidimensional structure.', '比较预测结果和编码目标，并保留其多维结构。'],
    input: ['Predicted target latent and target latent Z_T', '预测目标潜在表征与目标潜在表征 Z_T'],
    output: ['Multi-dimensional residual Δ_k', '多维残差 Δ_k'],
    role: ['Carries complementary predictive information to the vector-wise gate.', '向逐维门控传递互补的预测信息。']
  },
  gate: {
    box: [484, 344, 244, 33], route: 'modulation', related: 'jepa', color: 'neutral',
    title: ['Vector-wise Gate', '逐维门控'],
    symbol: 'q_k',
    description: ['Maps the multi-dimensional residual to modulation coefficients aligned with the fine RF feature.', '将多维残差映射为与细粒度射频特征对齐的调制系数。'],
    input: ['Multi-dimensional residual Δ_k', '多维残差 Δ_k'],
    output: ['Vector-wise gate q_k', '逐维门控 q_k'],
    role: ['Allows predictive information to refine individual feature dimensions.', '使预测信息能够调节各个特征维度。']
  },
  modulation: {
    box: [185, 344, 267, 33], route: 'modulation', related: 'reciprocal', color: 'neutral',
    title: ['Fine Feature Modulation', '细粒度特征调制'],
    description: ['Refines each fine-feature dimension by multiplying it by the corresponding gate element.', '将每个细粒度特征维度与对应的门控元素相乘。'],
    input: ['Fine feature z_f and vector-wise gate q_k', '细粒度特征 z_f 与逐维门控 q_k'],
    output: ['Modulated fine feature z̃_f', '调制后的细粒度特征 z̃_f'],
    role: ['Fuses complementary evidence through element-wise modulation before reciprocal scoring.', '在互反评分前，通过逐元素调制整合互补信息。']
  },
  reciprocal: {
    box: [28, 439, 240, 36], route: 'reciprocal', related: 'modulation', color: 'neutral',
    title: ['Class-wise Reciprocal Compatibility', '逐类互反相容度'],
    label: ['Reciprocal Compatibility', '互反相容度'],
    description: ['Compares the modulated feature with learned reciprocal representations using a geometry inspired by ARPL.', '采用受 ARPL 启发的几何方法，将调制后的特征与学习到的互反表征比较。'],
    input: ['Modulated fine feature z̃_f and learned reciprocal representations p_k', '调制后的特征 z̃_f 与学习到的互反表征 p_k'],
    output: ['Class-wise known compatibility scores s_k(x)', '逐类已知相容度得分 s_k(x)'],
    role: ['Evaluates compatibility with each known class. The scoring notation is conceptual.', '评估样本与每个已知类别的相容度。评分表达为概念示意。']
  },
  threshold: {
    box: [302, 439, 228, 36], route: 'reciprocal', related: 'modulation', color: 'neutral',
    title: ['Maximum Compatibility & Threshold', '最高相容度与阈值'],
    label: ['Max Compatibility & Threshold', '最高相容度与阈值'],
    description: ['Applies a threshold to the maximum known-class compatibility score.', '将最高已知类相容度得分与阈值比较。'],
    input: ['Class-wise compatibility scores and threshold τ', '逐类相容度得分与阈值 τ'],
    output: ['Highest-scoring known model or Unknown', '得分最高的已知机型或未知'],
    role: ['Separates known-model acceptance from unknown rejection using the illustrated score convention.', '按图示评分约定，判定接受已知机型或拒识未知样本。']
  },
  known: {
    box: [579, 421, 149, 29], route: 'reciprocal', related: 'hierarchy', color: 'known',
    title: ['Known Decision', '判为已知'],
    label: ['Known', '已知'],
    symbol: '≥ τ',
    description: ['The highest compatibility score meets or exceeds the threshold.', '最高相容度得分达到或超过阈值。'],
    input: ['Maximum score and its corresponding class', '最高得分及对应类别'],
    output: ['Accepted known model', '接受的已知机型'],
    role: ['Returns the highest-scoring known class when its compatibility is sufficient.', '相容度足够时，输出得分最高的已知类别。']
  },
  unknown: {
    box: [579, 465, 149, 29], route: 'reciprocal', related: 'rf', color: 'unknown',
    title: ['Unknown Decision', '判为未知'],
    label: ['Unknown', '未知'],
    symbol: '< τ',
    description: ['The maximum known-class compatibility score is below the threshold.', '最高已知类相容度得分低于阈值。'],
    input: ['Maximum score and threshold τ', '最高得分与阈值 τ'],
    output: ['Unknown', '未知'],
    role: ['Rejects the observation from the known class set.', '将观测拒识为未知类别。']
  }
};

const explorerConnections = [
  ['iq', 'stft', 'M171 56H204'],
  ['stft', 'input', 'M347 56H380'],
  ['input', 'rf', 'M554 72V96H268V135H160V148'],
  ['input', 'context', 'M554 72V96H531V135H439V148'],
  ['input', 'target', 'M554 72V96H640V148'],
  ['rf', 'coarse', 'M160 185V205H93V223'],
  ['rf', 'fine', 'M160 185V205H241V223'],
  ['context', 'predictor', 'M439 185V200'],
  ['target', 'residual', 'M640 185V249'],
  ['predictor', 'residual', 'M439 233V249'],
  ['residual', 'gate', 'M576 287V316H606V344'],
  ['gate', 'modulation', 'M484 360H452'],
  ['fine', 'modulation', 'M241 268V344'],
  ['modulation', 'reciprocal', 'M319 377V432H148V439'],
  ['reciprocal', 'threshold', 'M268 457H302'],
  ['threshold', 'known', 'M530 457H553V435H579'],
  ['threshold', 'unknown', 'M530 457H553V479H579']
];

const architectureStages = [
  {
    title: ['Signal Processing', '信号处理'],
    nodes: ['iq', 'stft', 'input'],
    text: ['STFT converts raw complex I/Q into the shared time–frequency input.', 'STFT 将原始复数 I/Q 转换为两条分支共用的时频输入。'],
    tex: String.raw`X = \operatorname{STFT}(x_{\mathrm{IQ}})`,
    fallback: 'X = STFT(x_IQ)'
  },
  {
    title: ['Representation Learning', '表征学习'],
    nodes: ['input', 'rf', 'coarse', 'fine', 'context', 'target', 'predictor', 'residual'],
    text: ['RF encoding learns coarse and fine semantics. Target-latent prediction adds complementary, multi-dimensional residual information.', '射频编码学习粗粒度与细粒度语义。潜在目标预测提供互补的多维残差信息。'],
    tex: String.raw`\Delta_k = \widehat{Z}_T^{(k)} - Z_T`,
    fallback: 'Δ_k = Ẑ_T^(k) − Z_T'
  },
  {
    title: ['Representation Modulation', '表征调制'],
    nodes: ['fine', 'residual', 'gate', 'modulation'],
    text: ['The residual generates a vector gate that adjusts the fine RF feature one dimension at a time.', '残差生成向量门控，以逐维调节细粒度射频特征。'],
    tex: String.raw`q_k = G(\Delta_k), \quad \tilde z_f = z_f \odot q_k`,
    fallback: 'q_k = G(Δ_k), z̃_f = z_f ⊙ q_k'
  },
  {
    title: ['Open-Set Decision', '开集判决'],
    nodes: ['modulation', 'reciprocal', 'threshold', 'known', 'unknown'],
    text: ['The maximum reciprocal compatibility score determines whether to accept the best known class or reject the observation as Unknown.', '最高互反相容度得分决定接受最匹配的已知类别，或将观测拒识为未知。'],
    tex: String.raw`s_{\max}(x)=\max_k s_k(x), \quad \hat y=\mathrm{Unknown}\ \text{if}\ s_{\max}(x)<\tau`,
    fallback: 's_max(x) = max_k s_k(x); Unknown if s_max(x) < τ'
  }
];

const architectureViews = [
  ['overview', ['System Overview', '系统总览'], null],
  ['rf', ['RF Branch', '射频分支'], ['iq', 'stft', 'input', 'rf', 'coarse', 'fine']],
  ['jepa', ['JEPA Branch', 'JEPA 分支'], ['input', 'context', 'target', 'predictor', 'residual', 'gate']],
  ['decision', ['Decision Path', '判决路径'], ['fine', 'residual', 'gate', 'modulation', 'reciprocal', 'threshold', 'known', 'unknown']]
];

function explorerText(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function portalInspector(module) {
  const related = '/method/'+module.related;
  return '<p class="portal-kicker">'+t('Selected module','所选模块')+'</p>'+
    '<h2>'+explorerText(t(...module.title))+'</h2><p>'+t(...module.description)+'</p>'+
    '<dl><dt>'+t('Input','输入')+'</dt><dd>'+t(...module.input)+'</dd>'+
    '<dt>'+t('Output','输出')+'</dt><dd>'+t(...module.output)+'</dd>'+
    '<dt>'+t('Framework Role','框架作用')+'</dt><dd>'+t(...module.role)+'</dd>'+
    '<dt>'+t('Related Module','相关模块')+'</dt><dd>'+routeLink(related,routeName(related))+'</dd></dl>'+
    '<a class="portal-detail-link" href="#/method/'+module.route+'">'+t('Explore Details','查看详情')+'</a>';
}

function architectureDiagram() {
  const regions = [
    [12, 8, 736, 76, 'neutral', ['RF Input & Preprocessing','射频输入与预处理']],
    [12, 106, 312, 201, 'rf', ['Discriminative RF Branch','判别式射频分支']],
    [338, 106, 410, 201, 'jepa', ['JEPA Predictive Branch','JEPA 预测分支']],
    [12, 324, 736, 66, 'neutral', ['Vector-wise Feature Modulation','逐维特征调制']],
    [12, 406, 736, 99, 'neutral', ['Reciprocal Geometry & Decision','互反几何与判决']]
  ];
  const lanes = regions.map(([x,y,width,height,tone,label])=>
    '<g class="architecture-region" data-tone="'+tone+'"><rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" rx="4"/>'+
    '<text x="'+(x+11)+'" y="'+(y+19)+'">'+explorerText(t(...label))+'</text></g>'
  ).join('');
  const edges = explorerConnections.map(([from,to,trace])=>
    '<path class="portal-connection" data-from="'+from+'" data-to="'+to+'" d="'+trace+'" marker-end="url(#architecture-arrow)"/>'
  ).join('');
  const controls = Object.entries(explorerModules).map(([key,module])=>{
    const [x,y,width,height] = module.box;
    return '<foreignObject x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'">'+
      '<button xmlns="http://www.w3.org/1999/xhtml" type="button" class="portal-node architecture-node" data-tone="'+module.color+'" data-explorer-node="'+key+'"'+
      ' aria-label="'+explorerText(t(...module.title))+'" aria-pressed="'+(key==='rf')+'">'+
      '<span>'+explorerText(t(...(module.label || module.title)))+'</span>'+
      (module.symbol?'<span class="architecture-symbol">'+explorerText(module.symbol)+'</span>':'')+'</button></foreignObject>';
  }).join('');
  return '<svg class="architecture-graph" viewBox="0 0 760 512" role="group" aria-label="'+t('Interactive architecture diagram','交互式架构图')+'">'+
    '<defs><marker id="architecture-arrow" viewBox="0 0 7 8" refX="6.1" refY="4" markerWidth="7" markerHeight="8" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M0 1L7 4 0 7Z" fill="context-stroke"/></marker></defs>'+
    '<g aria-hidden="true">'+lanes+edges+'</g>'+controls+'</svg>';
}

function architectureStepDetail(index) {
  if (index===null) return '<p>'+t('Select a stage to trace the data flow and see its conceptual formulation.','选择一个阶段，查看对应的数据流与概念公式。')+'</p>';
  const stage = architectureStages[index];
  return '<p>'+t(...stage.text)+'</p><div class="architecture-step-equation" data-tex="'+explorerText(stage.tex)+'">'+explorerText(stage.fallback)+'</div>';
}

function portalExplorer() {
  const viewButtons = architectureViews.map(([key,title])=>
    '<button type="button" data-arch-view="'+key+'" aria-pressed="'+(key==='overview')+'">'+t(...title)+'</button>'
  ).join('');
  const stepButtons = architectureStages.map((stage,index)=>
    '<button type="button" data-arch-step="'+index+'" aria-pressed="false">'+
    '<span class="architecture-step-number">'+String(index+1).padStart(2,'0')+'</span>'+
    '<span>'+t(...stage.title)+'</span></button>'
  ).join('');
  return '<div class="architecture-explorer architecture-interactive">'+
    '<style>'+
    '.architecture-graph .architecture-region rect{fill:var(--bg-secondary);stroke:var(--border-subtle)}'+
    '.architecture-graph .architecture-region text{font:500 13px var(--font-body);fill:var(--text-secondary)}'+
    '.architecture-graph [data-tone="rf"]{--node-accent:var(--accent-rf)}'+
    '.architecture-graph [data-tone="jepa"]{--node-accent:var(--accent-jepa)}'+
    '.architecture-graph [data-tone="neutral"]{--node-accent:var(--text-secondary)}'+
    '.architecture-graph [data-tone="known"]{--node-accent:var(--accent-known)}'+
    '.architecture-graph [data-tone="unknown"]{--node-accent:var(--accent-unknown)}'+
    '.architecture-graph .architecture-region:is([data-tone="rf"],[data-tone="jepa"]) rect{stroke:color-mix(in srgb,var(--node-accent) 30%,var(--border-subtle))}'+
    '.architecture-graph .architecture-region:is([data-tone="rf"],[data-tone="jepa"]) text{fill:var(--node-accent)}'+
    '.architecture-graph .portal-connection{fill:none;stroke:var(--text-muted);stroke-width:1.15;transition:stroke .15s,opacity .15s}'+
    '.architecture-graph .portal-connection.is-highlighted{stroke:var(--accent-rf);stroke-width:1.8}'+
    '.architecture-graph .portal-connection.is-dim{opacity:.24}'+
    '.architecture-graph .architecture-node{inline-size:100%;block-size:100%;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;column-gap:7px;row-gap:0;padding:3px 6px;border:1px solid color-mix(in srgb,var(--node-accent) 40%,var(--border-subtle));border-radius:4px;background:var(--bg-elevated);color:var(--text-primary);font:500 13.5px/1.15 var(--font-body);text-align:center;cursor:pointer;transition:background .15s,border-color .15s,opacity .15s}'+
    '.architecture-graph .architecture-node:is([data-tone="known"],[data-tone="unknown"]){color:var(--node-accent)}'+
    '.architecture-graph .architecture-node[data-tone="rf"]{background:color-mix(in srgb,var(--accent-rf) 9%,var(--bg-elevated))}'+
    '.architecture-graph .architecture-node[data-tone="jepa"]{background:color-mix(in srgb,var(--accent-jepa) 9%,var(--bg-elevated))}'+
    '.architecture-graph .architecture-node.is-dim{opacity:.32}'+
    '.architecture-graph .architecture-symbol{font:400 11px/1.1 var(--font-technical);color:var(--node-accent)}'+
    '.architecture-graph .architecture-node:is([aria-pressed="true"],.is-hovered,:focus-visible){opacity:1;border-color:var(--node-accent);background:color-mix(in srgb,var(--node-accent) 17%,var(--bg-elevated))}'+
    '.architecture-graph .architecture-node:focus-visible{outline:1px solid var(--text-primary);outline-offset:-3px}'+
    '@media(prefers-reduced-motion:reduce){.architecture-graph .architecture-node,.architecture-graph .portal-connection{transition:none}}'+
    '</style>'+
    '<div class="architecture-toolbar architecture-views" role="group" aria-label="'+t('Architecture views','架构视图')+'">'+viewButtons+'</div>'+
    '<div class="portal-explorer"><figure class="portal-diagram">'+
    '<div class="architecture-graph-scroll architecture-scroll" tabindex="0" role="region" aria-label="'+t('Scrollable architecture diagram','可滚动架构图')+'">'+architectureDiagram()+'</div>'+
    '<div class="architecture-tooltip" role="tooltip" id="architecture-tooltip" hidden></div>'+
    '<figcaption>'+t('Proposed architecture. Select a node to inspect its role, input and output.','拟议架构。选择节点查看其作用、输入和输出。')+
    '<span class="architecture-scroll-hint">'+t(' Swipe or scroll horizontally to see the full diagram.',' 横向滑动查看完整架构图。')+'</span>'+
    '</figcaption></figure>'+
    '<aside class="portal-inspector" aria-label="'+t('Architecture node inspector','架构节点详情')+'" aria-live="polite">'+portalInspector(explorerModules.rf)+'</aside></div>'+
    '<section class="architecture-walkthrough" aria-labelledby="architecture-flow-label">'+
    '<h2 id="architecture-flow-label">'+t('Data Flow Walkthrough','数据流导览')+'</h2>'+
    '<div class="architecture-steps" role="group" aria-label="'+t('Data flow stages','数据流阶段')+'">'+stepButtons+'</div>'+
    '<div class="architecture-step-detail" aria-live="polite">'+architectureStepDetail(null)+'</div></section></div>';
}

function bindPortalExplorer(scope) {
  const explorer = scope.querySelector('.architecture-explorer');
  if (!explorer) return;

  const nodes = [...explorer.querySelectorAll('[data-explorer-node]')];
  const connections = [...explorer.querySelectorAll('.portal-connection')];
  const inspector = explorer.querySelector('.portal-inspector');
  const tooltip = explorer.querySelector('.architecture-tooltip');
  const figure = explorer.querySelector('.portal-diagram');
  const scroll = explorer.querySelector('.architecture-graph-scroll');
  const viewButtons = [...explorer.querySelectorAll('[data-arch-view]')];
  const stepButtons = [...explorer.querySelectorAll('[data-arch-step]')];
  const stepDetail = explorer.querySelector('.architecture-step-detail');
  let selected = nodes.find(node=>node.getAttribute('aria-pressed')==='true');
  let lens = null;
  let hovered = null;

  function highlight() {
    const focusKey = hovered?.dataset.explorerNode;
    const neighbors = new Set();
    for (const edge of connections) {
      const { from,to } = edge.dataset;
      const incidental = focusKey && (from===focusKey || to===focusKey);
      const highlighted = focusKey ? incidental : lens?.has(from) && lens.has(to);
      edge.classList.toggle('is-highlighted',Boolean(highlighted));
      edge.classList.toggle('is-dim',Boolean((focusKey || lens) && !highlighted));
      if (incidental) {
        neighbors.add(from);
        neighbors.add(to);
      }
    }
    for (const node of nodes) {
      const key = node.dataset.explorerNode;
      const dim = focusKey ? key!==focusKey && !neighbors.has(key) : lens && !lens.has(key);
      node.classList.toggle('is-hovered',node===hovered);
      node.classList.toggle('is-dim',Boolean(dim));
    }
  }

  function hideTooltip() {
    if (hovered) hovered.removeAttribute('aria-describedby');
    hovered = null;
    tooltip.hidden = true;
    highlight();
  }

  function showTooltip(node) {
    if (hovered && hovered!==node) hovered.removeAttribute('aria-describedby');
    hovered = node;
    const module = explorerModules[node.dataset.explorerNode];
    tooltip.innerHTML = '<strong>'+explorerText(t(...module.title))+'</strong><span>'+t(...module.description)+'</span>';
    tooltip.hidden = false;
    node.setAttribute('aria-describedby',tooltip.id);
    const base = figure.getBoundingClientRect();
    const anchor = node.getBoundingClientRect();
    const left = Math.max(8,Math.min(base.width - tooltip.offsetWidth - 8,anchor.left-base.left+(anchor.width-tooltip.offsetWidth)/2));
    const above = anchor.top-base.top-tooltip.offsetHeight-8;
    tooltip.style.left = left+'px';
    tooltip.style.top = (above>=4?above:anchor.bottom-base.top+8)+'px';
    highlight();
  }

  function select(node) {
    selected.setAttribute('aria-pressed','false');
    selected = node;
    selected.setAttribute('aria-pressed','true');
    inspector.innerHTML = portalInspector(explorerModules[node.dataset.explorerNode]);
    highlight();
  }

  function selectLens(keys, view, step) {
    lens = keys ? new Set(keys) : null;
    for (const button of viewButtons) button.setAttribute('aria-pressed',String(button.dataset.archView===view));
    for (const button of stepButtons) button.setAttribute('aria-pressed',String(Number(button.dataset.archStep)===step));
    stepDetail.innerHTML = architectureStepDetail(step);
    const equation = stepDetail.querySelector('[data-tex]');
    if (equation && window.katex) window.katex.render(equation.dataset.tex,equation,{throwOnError:false});
    hideTooltip();
  }

  for (const node of nodes) {
    node.addEventListener('pointerenter',event=>{ if (event.pointerType!=='touch') showTooltip(node); });
    node.addEventListener('pointerleave',()=>{ if (document.activeElement!==node && hovered===node) hideTooltip(); });
    node.addEventListener('focus',()=>{ if (node.matches(':focus-visible')) showTooltip(node); });
    node.addEventListener('blur',()=>{ if (hovered===node) hideTooltip(); });
    node.addEventListener('keydown',event=>{ if (event.key==='Escape' && hovered===node) hideTooltip(); });
    node.addEventListener('click',()=>select(node));
  }
  for (const button of viewButtons) {
    button.addEventListener('click',()=>{
      const [key,,keys] = architectureViews.find(([key])=>key===button.dataset.archView);
      selectLens(keys,key,null);
    });
  }
  for (const button of stepButtons) {
    button.addEventListener('click',()=>{
      const index = Number(button.dataset.archStep);
      selectLens(architectureStages[index].nodes,null,index);
    });
  }
  scroll.addEventListener('scroll',()=>{ if (hovered) hideTooltip(); });
}
