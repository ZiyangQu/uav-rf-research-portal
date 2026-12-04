const root = document.querySelector('#main');
let zh = false;
try { zh = localStorage.getItem('uav-locale') === 'zh'; } catch {}
const t = (en, cn) => zh ? cn : en;
const link = (id, label) => '<a href="#'+id+'">'+label+'</a>';
const section = (id, title, intro, body, soft = false) => '<section id="'+id+'" class="section '+(soft?'soft':'')+'"><div class="wrap"><div class="section-heading"><h2>'+title+'</h2><p class="intro">'+intro+'</p></div>'+body+'</div></section>';
const card = (title, body) => '<article class="card"><h3>'+title+'</h3>'+body+'</article>';
const node = (title, detail = '') => '<div class="node">'+title+(detail?'<small>'+detail+'</small>':'')+'</div>';
const arrow = '<span class="arrow" aria-hidden="true">↓</span>';
const chain = (...items) => items.join(arrow);
const grid = (...items) => '<div class="grid">'+items.join('')+'</div>';

function hero() {
  return `<section class="research-hero" id="overview" aria-labelledby="project-title"><div class="wrap layout-grid">
    <div class="hero-copy">
      <div class="hero-eyebrow">${t('RF sensing research','射频感知研究')}</div>
      <h1 id="project-title">${t('Beyond <span class="title-unit">Closed-Set</span>','超越闭集')} <span class="title-line">${t('Discriminability.','可分性。')}</span></h1>
      <p class="hero-subtitle">${t('Hierarchical Predictive Reciprocal Learning for Fine-Grained UAV RF Open-Set Recognition.','面向无人机射频细粒度开集识别的分层预测互反学习。')}</p>
      <p class="hero-intro">${t('We investigate how to shape radio-frequency representations for reliable fine-grained open-set recognition through predictive learning, hierarchical semantics, and reciprocal geometry.','我们研究如何通过预测学习、层次语义与互反几何塑造射频表征，以实现可靠的细粒度开集识别。')}</p>
      <div class="research-links">${link('method',t('Explore the method','查看研究方法'))}</div>
      <ul class="hero-keywords" aria-label="${t('Research keywords','研究关键词')}">
        <li>${t('RF sensing','射频感知')}</li><li>JEPA</li><li>${t('Open-set recognition','开集识别')}</li>
      </ul>
    </div>
    <figure class="research-figure">
      <div class="visualization-panel hero-plate">
        <div class="hero-plate-heading"><span>${t('Signal processing pipeline','信号处理流程')}</span><span>${t('Illustrative','概念示意')}</span></div>
        ${heroFigure(t)}
      </div>
      <figcaption class="hero-caption">
        <span>${t('Proposed method · synthetic RF spectrum','拟议方法 · 合成射频时频谱')}</span>
        <span class="hero-math">u<sub>k</sub> = z<sub>f</sub> ⊙ q<sub>k</sub></span>
      </figcaption>
    </figure>
  </div></section>`;
}

function equation(tex, fallback) {
  return '<div class="research-equation" data-tex="'+tex+'">'+fallback+'</div>';
}

function problem() {
  return '<div class="research-split"><p>'+t('A closed-set classifier assumes every test observation belongs to a known model. An open-set system must also decide whether there is sufficient evidence to assign a known label.','闭集分类假定测试样本来自已知机型。开集系统还需要判断证据是否足以接受某个已知机型。')+'</p><figure class="research-plate"><div class="compare-input">'+t('Test input · unseen Model A3','测试输入 · 未见机型 A3')+'</div><div class="compare-rows"><p><strong>'+t('Closed set','闭集')+'</strong><span>'+t('Assigns a known label, e.g. A1','分配已知标签，例如 A1')+'</span></p><p><strong>'+t('Open set','开集')+'</strong><span class="research-unknown">Unknown</span></p></div><figcaption>'+t('Illustrative decision for the same input.','同一输入的判决示意。')+'</figcaption></figure></div>';
}

function predictive() {
  return '<div class="research-split"><div><p>'+t('The Context Encoder feeds the Predictor. The Target Encoder supplies the comparison target. Candidate class conditioning is optional, and the masking protocol remains to be finalized.','Context Encoder 为 Predictor 提供输入。Target Encoder 提供比较目标。候选类别条件可选，遮蔽协议待定。')+'</p>'+
    equation(String.raw`Z_C=f_\theta(X_C),\quad Z_T=f_{\bar\theta}(X_T)`,'Z_C = fθ(X_C), Z_T = fθ̄(X_T)')+
    equation(String.raw`\hat Z_T^{(k)}=P_\phi(Z_C,c_k),\quad \Delta_k=\hat Z_T^{(k)}-Z_T`,'Ẑ_T⁽ᵏ⁾ = Pφ(Z_C, c_k), Δ_k = Ẑ_T⁽ᵏ⁾ − Z_T')+
    '<p>'+t('The residual retains its patch and feature dimensions. A stop-gradient EMA target is a training convention. Residual-based inference still requires target and predictor computation.','残差保留 patch 和特征维度。停止梯度和 EMA 适用于训练中的目标分支。基于残差的推理仍需计算目标和预测。')+'</p></div><figure class="research-plate"><strong>'+t('Inspect the latent prediction','查看潜在预测过程')+'</strong>'+choices('jepa',[t('Context view','上下文'),t('Target view','目标'),t('Residual','残差')])+'<figcaption>'+t('Illustrative masks and latent values.','遮蔽区域及潜在向量示意。')+'</figcaption></figure></div>';
}

function hierarchy() {
  return '<div class="research-split"><figure class="research-plate taxonomy"><strong>'+t('UAV RF signals','无人机射频信号')+'</strong><details open><summary>'+t('Brand A · known brand','品牌 A · 已知品牌')+'</summary><ul><li>A1 · '+t('Known model','已知机型')+'</li><li>A2 · '+t('Known model','已知机型')+'</li><li>A3 · <span class="research-unknown">'+t('Unseen model','未见机型')+'</span></li></ul></details><details><summary>'+t('Brand B','品牌 B')+'</summary><ul><li>B1 · '+t('Known model','已知机型')+'</li></ul></details><figcaption>'+t('Illustrative taxonomy. Brand labels depend on the dataset.','标签树示意。品牌标签取决于数据集。')+'</figcaption></figure><div><dl class="research-definitions"><div><dt>'+t('Coarse representation','粗粒度表征')+'</dt><dd>'+t('Captures brand semantics for hierarchical supervision.','捕捉品牌语义，用于层次监督。')+'</dd></div><div><dt>'+t('Fine representation','细粒度表征')+'</dt><dd>'+t('Distinguishes models and provides the feature that the predictive gate modulates.','区分机型，并提供由预测门控调制的特征。')+'</dd></div></dl>'+
    equation(String.raw`h=E_{\theta}(X),\quad z_c=P_c(h),\quad z_f=P_f(h)`,'h = Eθ(X), z_c = P_c(h), z_f = P_f(h)')+'</div></div>';
}

function reciprocal() {
  return '<div class="reciprocal-equations">'+
    equation(String.raw`v_{k,j}=\frac{1}{M}\sum_{i=1}^{M}\Delta_{k,ij}^2`,'v_(k,j) = meanᵢ Δ²_(k,ij)')+
    equation(String.raw`q_k=\exp(-A v_k),\quad u_k=z_f\odot q_k`,'q_k = exp(−Av_k), u_k = z_f ⊙ q_k')+
    equation(String.raw`s_k(x)=\mathcal{S}(u_k,r_k),\quad S(x)=\max_k s_k(x)`,'s_k(x) = S(u_k, r_k), S(x) = maxₖ s_k(x)')+'</div>'+
    '<div class="research-split"><div><p>'+t('The first equation averages squared residuals over M patches and preserves channel j. The proposed mapping A produces a gate aligned with the fine feature. Gate parameterization, stability and the score convention remain open.','第一式在 M 个 patch 上对残差平方取均值，保留通道 j。拟议映射 A 生成与细粒度特征对齐的门控。门控参数化、稳定性和评分约定仍待验证。')+'</p><p>'+t('Under the illustrated convention, the highest compatibility score must meet a threshold calibrated on validation data. Scores below the threshold are rejected as Unknown.','按示意中的分数约定，最高相容度必须达到验证数据校准的阈值。低于阈值时拒识为 Unknown。')+'</p></div><figure class="research-plate"><strong>'+t('Inspect feature-wise modulation','查看逐维特征调制')+'</strong>'+choices('modulation',[t('Weak attenuation','较弱衰减'),t('Selective attenuation','选择性衰减')])+'<figcaption>'+t('Illustrative values. Multiply corresponding entries in z_f and q_k to obtain u_k.','数值为示意。将 z_f 和 q_k 的对应元素相乘得到 u_k。')+'</figcaption></figure></div>';
}

function choices(group, labels) {
  return '<div class="choices" data-group="'+group+'">'+labels.map((label,i)=>'<button type="button" data-choice="'+i+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')+'</div><div class="demo" id="'+group+'" aria-live="polite"></div>';
}

function experiments() {
  const plan = [
    [t('Dataset and protocol','数据集与协议'),t('Record the acquisition setup, label taxonomy, sample counts, split unit and known/unknown protocol. Final protocol pending.','记录采集设置、标签层次、样本数、划分单位和已知／未知协议。最终协议待定。')],
    [t('Baseline comparison','基线对比'),t('Consider MSP, MLS, Energy, OpenMax, ARPL, S3R and Open-RFNet where inputs, labels and protocols are comparable.','在输入、标签和评价协议可比的情况下，考虑 MSP、MLS、Energy、OpenMax、ARPL、S3R 和 Open-RFNet。')],
    [t('Ablation study','消融实验'),t('Compare RF-only and predictive models, flat and hierarchical supervision, alternative fusion and modulation, and the effects of reciprocal geometry and candidate conditioning.','对比纯 RF 与预测模型、平坦与层次监督、不同融合与调制方式，以及互反几何和候选条件的作用。')],
    [t('Feature evidence','表征证据'),t('Inspect real embeddings, per-channel residual maps and score distributions after evaluation.','评估完成后检查真实嵌入、逐通道残差图和得分分布。')]
  ];
  return '<dl class="evaluation-plan">'+plan.map(([label, detail])=>'<div><dt>'+label+'</dt><dd>'+detail+'</dd></div>').join('')+'</dl>'+
    '<div class="evaluation-metrics"><strong>'+t('Planned metrics','计划指标')+'</strong><p>AUROC · OSCR · FPR95 · '+t('Known-class accuracy · Unknown recall','已知类准确率 · 未知召回率')+'</p></div>';
}

const vector = (name, values) => '<div class="vector"><strong>'+name+'</strong>'+values.map(v=>'<span>'+v+'</span>').join('')+'</div>';

function demo(group,i) {
  if (group === 'modulation') {
    const fine = [0.8,0.4,0.6,0.2];
    const gate = i ? [0.95,0.25,0.8,0.4] : [0.95,0.9,0.92,0.85];
    return vector('z_f',fine)+vector('q_k',gate)+vector('u_k',fine.map((v,j)=>(v*gate[j]).toFixed(2)));
  }
  if (group === 'jepa') {
    if (i === 2) return vector('Predictor · Ẑ_T',[0.7,0.2,0.4])+vector('Target · Z_T',[0.6,0.5,0.3])+vector('Residual · Δ_k',[0.1,-0.3,0.1]);
    const cells = Array.from({length:36},(_,j)=>{
      const x=j%12,y=Math.floor(j/12),target=x>=7&&x<=9;
      return '<rect x="'+(x*20)+'" y="'+(y*13)+'" width="18" height="11" fill="'+((i===1)===target?['#356aca','#8160c7','#2e8a89'][(j*7+y)%3]:'#dce5f2')+'"/>';
    }).join('');
    return '<svg viewBox="0 0 240 40" width="300" role="img" aria-label="'+t('Masked spectrogram illustration','遮蔽时频谱示意')+'">'+cells+'</svg>'+ (i===0?vector('Context Encoder · Z_C',[0.5,0.1,0.8]):vector('Target Encoder · Z_T',[0.6,0.5,0.3]));
  }
}

const portalGroups = [
  ['/research','Research','研究',[
    ['/research/problem','Problem Definition','问题定义'],
    ['/research/motivation','Research Motivation','研究动机']
  ]],
  ['/method','Proposed Method','拟议方法',[
    ['/method/architecture','Overall Architecture','整体架构'],
    ['/method/rf','RF Representation Branch','射频表征分支'],
    ['/method/jepa','JEPA Predictive Branch','JEPA 预测分支'],
    ['/method/hierarchy','Hierarchical Learning','层次学习'],
    ['/method/modulation','Vector-wise Feature Modulation','逐维特征调制'],
    ['/method/reciprocal','Reciprocal Geometry','互反几何']
  ]],
  ['/experiments','Experiments','实验',[
    ['/experiments/datasets','Dataset & Protocol','数据集与协议'],
    ['/experiments/baselines','Baseline Comparison','基线对比'],
    ['/experiments/metrics','Evaluation Metrics','评估指标'],
    ['/experiments/ablations','Ablation Studies','消融研究'],
    ['/experiments/features','Feature Visualization','特征可视化']
  ]],
  ['/resources','Resources','资源',[
    ['/resources/publications','Publications','论文'],
    ['/resources/datasets','Dataset Sources','数据集来源'],
    ['/resources/code','Code & Citation','代码与引用']
  ]]
];

const portalRoutes = new Map([['/', ['Overview','概览']], ...portalGroups.flatMap(([path,en,cn,entries]) =>
  [[path, [en,cn]], ...entries.map(([route,english,chinese]) => [route,[english,chinese]])])]);
const moduleOrder = portalGroups.flatMap(([, , , entries]) => entries.map(([path])=>path));
const routeLink = (path, label) => '<a href="#'+path+'">'+label+'</a>';
const routeName = path => t(...portalRoutes.get(path));

function portalOverview() {
  const entries = [
    ['/research',t('Research Problem','研究问题'),t('Known-model recognition and unknown rejection.','已知机型识别与未知机型拒识。')],
    ['/method',t('Method','研究方法'),t('Follow the signal through the proposed architecture.','沿信号流浏览拟议架构。')],
    ['/experiments',t('Experiments','实验'),t('Read the evaluation protocol and planned comparisons.','查看评估协议与计划开展的对比。')],
    ['/resources',t('Resources','研究资源'),t('Find the manuscript and implementation status.','查看稿件和实现状态。')]
  ];
  return '<div class="portal-overview"><div class="portal-intro"><p class="portal-abstract">'+t(
    'We investigate how to shape radio-frequency representations for fine-grained UAV open-set recognition through predictive learning, hierarchical semantics, and reciprocal geometry. The system must recognize known models and reject observations from unseen models, including those from familiar brands.',
    '我们研究如何结合预测学习、层次语义与互反几何，塑造用于无人机细粒度开集识别的射频表征。系统既需识别已知机型，也需拒识未见机型，包括熟悉品牌中的新机型。')+
    '</p><div class="portal-status"><strong>'+t('Research status','研究状态')+'</strong><p>'+t('Method design and implementation planning. Experimental results pending.','目前处于方法设计与实现规划阶段。实验结果待补充。')+'</p></div>'+

    '<div class="portal-entries">'+entries.map(([path,title,description])=>'<div>'+routeLink(path,title)+'<p>'+description+'</p></div>').join('')+'</div></div>'+
    '<figure class="portal-diagram visualization-panel">'+heroFigure(t)+'<figcaption>'+t('Proposed signal flow · synthetic spectrum','拟议信号流 · 合成频谱')+' · '+routeLink('/method/architecture',t('Open explorer','打开架构浏览器'))+'</figcaption></figure></div>';
}

function workspaceLinks(group, path) {
  if (!['/experiments','/resources'].includes(group[0])) return '';
  return '<nav class="workspace-links" aria-label="'+t('Workspace pages','工作区页面')+'">'+
    group[3].map(([route])=>'<a href="#'+route+'"'+(path===route?' aria-current="page"':'')+'>'+routeName(route)+'</a>').join('')+'</nav>';
}

function hubContent(group) {
  const index = group[0];
  const intro = {
    '/research': t('Define the known and unknown recognition problem, then examine why hierarchical and predictive learning are proposed.','先明确已知机型识别和未知机型拒识问题，再了解采用层次学习与预测学习的动机。'),
    '/method': t('Follow the proposed signal flow from raw I/Q to the final decision, or open a module directly.','沿拟议的信号流程，从原始 I/Q 浏览到最终判决，也可直接进入各模块。'),
    '/experiments': t('Read the evaluation plan. Experimental results are pending.','查看评估计划。实验结果待补充。'),
    '/resources': t('Find publications, dataset sources, and code and citation information as they become available.','资料就绪后，可在这里查找论文、数据集来源、代码和引用信息。')
  }[index];
  return '<p class="portal-abstract">'+intro+'</p>'+workspaceLinks(group,index)+
    '<div class="portal-entries module-index">'+group[3].map(([path])=>'<div>'+routeLink(path,routeName(path))+'<p>'+t(...modulePages[path].intro)+'</p></div>').join('')+'</div>'+
    (index==='/experiments'?experiments():'');
}

function baselinePreview() {
  return '<table class="module-table"><caption>'+t('Candidate methods. Results pending.','候选方法。结果待补充。')+'</caption>'+
    '<thead><tr><th scope="col">'+t('Method','方法')+'</th><th scope="col">'+t('Results','结果')+'</th></tr></thead><tbody>'+
    window.evidence.baselines.map(name=>'<tr><th scope="row">'+name+'</th><td>'+t('Pending','待补充')+'</td></tr>').join('')+'</tbody></table>';
}

function modulePage(path, group) {
  const page = modulePages[path];
  const existing = {
    '/research/problem': problem,
    '/method/jepa': predictive,
    '/method/hierarchy': hierarchy,
    '/method/modulation': reciprocal,
    '/experiments/baselines': baselinePreview
  }[path];
  const ordinal = moduleOrder.indexOf(path);
  const previous = moduleOrder[ordinal-1] || group[0];
  const next = moduleOrder[ordinal+1];
  const guidance = !existing
    ? '<div class="module-placeholder"><p>'+t(...page.visual)+'</p><p class="module-placeholder-label">'+t('Planned','计划中')+'</p></div>'
    : existing();
  return workspaceLinks(group,path)+'<p class="portal-abstract module-intro">'+t(...page.intro)+'</p>'+
    '<section class="module-part" aria-labelledby="module-visual"><h2 id="module-visual">'+t('Visualization','可视化')+'</h2>'+guidance+'</section>'+
    '<section class="module-part" aria-labelledby="module-technical"><h2 id="module-technical">'+t('Technical Content','技术内容')+'</h2>'+
    '<details class="module-technical"><summary>'+t('Module Notes','模块说明')+'</summary><p>'+t(...page.technical)+'</p></details></section>'+
    '<section class="module-part" aria-labelledby="module-related"><h2 id="module-related">'+t('Related Modules','相关模块')+'</h2><ul class="module-related">'+
    page.related.map(route=>'<li>'+routeLink(route,routeName(route))+'</li>').join('')+'</ul></section>'+
    '<nav class="module-sequence" aria-label="'+t('Module sequence','模块顺序')+'">'+
    '<a href="#'+previous+'"><small>'+t('Previous','上一页')+'</small>'+routeName(previous)+'</a>'+
    (next?'<a href="#'+next+'"><small>'+t('Next','下一页')+'</small>'+routeName(next)+'</a>':'')+'</nav>';
}

function architectureHeader() {
  return `<div class="portal-heading architecture-heading">
    <nav class="portal-kicker architecture-crumb" aria-label="${t('Breadcrumb','面包屑导航')}">
      ${routeLink('/method',t('Method','拟议方法'))}<span aria-hidden="true">/</span><span aria-current="page">${routeName('/method/architecture')}</span>
    </nav>
    <p class="architecture-eyebrow">${t('Proposed framework','拟议框架')}</p>
    <h1>${routeName('/method/architecture')}</h1>
    <p class="architecture-subtitle">${t('A dual-branch framework for predictive representation shaping and hierarchical open-set recognition.','通过预测信息塑造表征，实现层次化开集识别的双分支框架。')}</p>
  </div>`;
}

function architectureIntroduction() {
  return `<div class="architecture-intro">
    <p>${t('The RF branch learns coarse-to-fine features. JEPA predicts target latents from context, and its multi-dimensional residual modulates the fine RF feature through a vector-wise gate. Reciprocal geometry then evaluates known-class compatibility and supports unknown rejection.','射频分支学习从粗到细的特征。JEPA 从上下文预测目标潜在表征，其多维残差通过逐维门控调制细粒度射频特征。互反几何随后评估已知类相容度，并支持未知拒识。')}</p>
    <details class="architecture-abstract">
      <summary>${t('Research overview','研究概述')}</summary>
      <h2>${t('A Hierarchical Predictive Reciprocal Framework for Fine-Grained UAV RF Open-Set Recognition.','面向无人机射频细粒度开集识别的分层预测互反框架。')}</h2>
      <p>${t('We propose a dual-branch framework that combines discriminative RF features with complementary predictive information in latent space. A vector-wise gate uses the predictive residual to refine the fine-grained feature, and reciprocal geometry uses the modulated feature to evaluate compatibility with known classes. The aim is to distinguish known UAV models and recognize observations from outside the training label space.','我们提出双分支框架，将判别式射频特征与潜在空间中的预测信息结合。逐维门控利用预测残差细化特征，互反几何利用调制后的特征评价已知类相容度。目标是区分已知无人机机型，并识别训练标签空间之外的观测。')}</p>
    </details>
    <ul class="architecture-concepts" aria-label="${t('Research concepts','研究概念')}">
      <li>${t('Hierarchical Discrimination','层次判别')}</li>
      <li>${t('Predictive Representation','预测表征')}</li>
      <li>${t('Reciprocal Rejection','互反拒识')}</li>
    </ul>
  </div>`;
}

function architectureExplanation() {
  const related = ['rf','jepa','hierarchy','modulation','reciprocal'].map(name=>'/method/'+name);
  return `<section class="module-part" aria-labelledby="architecture-streams-title">
    <h2 id="architecture-streams-title">${t('Two Complementary Representation Streams','两条互补的表征分支')}</h2>
    <p>${t('STFT transforms raw I/Q time series into a shared time–frequency representation for both branches.','短时傅里叶变换将原始 I/Q 时间序列转换为两条分支共用的时频表征。')}</p>
    <div class="architecture-editorial">
      <article>
        <h3>${t('Discriminative Representation Learning','判别表征学习')}</h3>
        <p>${t('The RF Feature Encoder learns class-discriminative features under coarse-to-fine supervision. Where labels support the hierarchy, the coarse representation captures brand-level information and the fine representation distinguishes UAV models.','射频特征编码器在粗细粒度监督下学习类别判别特征。当数据标签支持该层级时，粗粒度表征捕捉品牌信息，细粒度表征区分无人机机型。')}</p>
      </article>
      <article>
        <h3>${t('Predictive Representation Learning','预测表征学习')}</h3>
        <p>${t('The Context Encoder supplies contextual features to the Predictor. Its prediction is compared with the latent representation from the Target Encoder. The discrepancy retains multiple dimensions and provides complementary predictive information.','上下文编码器为预测器提供上下文特征。预测值与目标编码器生成的潜在表征比较，得到保留多个维度的差值，提供互补的预测信息。')}</p>
      </article>
    </div>
  </section>
  <section class="module-part" aria-labelledby="architecture-modulation-title">
    <h2 id="architecture-modulation-title">${t('Predictive Residual-guided Feature Modulation','预测残差引导的特征调制')}</h2>
    <p>${t('A scalar rejection score would discard the residual’s per-dimension information. A vector-wise gate instead uses that information to refine the RF representation one feature dimension at a time.','标量拒识分数会丢失残差的逐维信息。逐维门控利用这些信息，按特征维度调节细粒度射频表征。')}</p>
    <div class="architecture-math-flow">${t('Multi-dimensional Residual → Vector-wise Gate → Fine Feature Refinement','多维残差 → 逐维门控 → 细粒度特征调制')}</div>
    ${equation(String.raw`q_k=G(\Delta_k),\qquad \tilde z_f=z_f\odot q_k`,'q_k = G(Δ_k), z̃_f = z_f ⊙ q_k')}
    <p>${t('In this conceptual notation, G maps the multi-dimensional residual Δₖ to the gate qₖ. Element-wise multiplication of z_f by qₖ gives the modulated fine feature z̃_f.','在此概念记号中，G 将多维残差 Δₖ 映射为门控 qₖ。将 z_f 与 qₖ 逐元素相乘，得到调制后的细粒度特征 z̃_f。')}</p>
  </section>
  <section class="module-part architecture-decision" aria-labelledby="architecture-decision-title">
    <h2 id="architecture-decision-title">${t('Reciprocal Open-Set Decision','互反几何开集判决')}</h2>
    <p>${t('The proposed reciprocal geometry is inspired by ARPL. Learned reciprocal representations pₖ provide class-wise compatibility scores for the modulated feature. Higher compatibility indicates stronger evidence for a known class under the convention below. The score function and threshold calibration follow the eventual implementation.','拟议的互反几何受 ARPL 启发。学习得到的互反表征 pₖ 用于计算调制特征与各已知类的相容度。按下面的约定，相容度越高，已知类证据越强。评分函数和阈值校准以最终实现为准。')}</p>
    ${equation(String.raw`s_k(x)=\operatorname{ReciprocalScore}(\tilde z_f,p_k),\quad s_{\max}(x)=\max_k s_k(x)`,'s_k(x) = ReciprocalScore(z̃_f, p_k), s_max(x) = maxₖ s_k(x)')}
    ${equation(String.raw`\hat y=\begin{cases}\arg\max_k s_k(x), & s_{\max}(x)\geq\tau \\ \text{Unknown}, & s_{\max}(x)<\tau\end{cases}`,t('ŷ = arg maxₖ s_k(x) if s_max(x) ≥ τ; otherwise Unknown.','若 s_max(x) ≥ τ，取最大得分对应的类别；否则判为 Unknown。'))}
  </section>
  <section class="module-part" aria-labelledby="architecture-related-title">
    <h2 id="architecture-related-title">${t('Related Modules','相关模块')}</h2>
    <ul class="module-related">${related.map(path=>'<li>'+routeLink(path,routeName(path))+'</li>').join('')}</ul>
  </section>`;
}

const expandedGroups = new Map();

function render() {
  const target = location.hash.slice(1) || '/';
  const requested = target === '/resources/references' ? '/resources/publications' : target;
  const path = portalRoutes.has(requested) ? requested : '/';
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  const header = document.querySelector('#header');
  const sidebar = document.querySelector('#sidebar');
  header.innerHTML = '<div class="wrap top"><button type="button" class="portal-side-toggle" aria-controls="sidebar">'+t('Contents','目录')+'</button><a class="brand" href="#/">UAV-RF OSR</a><button type="button" class="locale" aria-label="'+t('Switch to Chinese','切换至英文')+'">EN / 中文</button></div>';
  const area = portalGroups.find(([groupPath, , , entries])=>groupPath===path || entries.some(([route])=>route===path));
  const sideLink = route => '<a href="#'+route+'"'+(path===route?' aria-current="page"':'')+'>'+routeName(route)+'</a>';
  sidebar.innerHTML = '<nav aria-label="'+t('Research modules','研究模块')+'">'+sideLink('/')+portalGroups.map(([groupPath,en,cn,entries],index)=>{
    const open = area?.[0]===groupPath || (expandedGroups.get(groupPath) ?? groupPath==='/method');
    const listId = 'portal-nav-group-'+index;
    return '<div class="portal-nav-group"><div class="portal-nav-row">'+sideLink(groupPath)+
      '<button type="button" class="portal-nav-disclosure" data-area="'+groupPath+'" aria-label="'+t(en,cn)+'" aria-controls="'+listId+'" aria-expanded="'+open+'"></button></div>'+
      '<div id="'+listId+'" class="portal-nav-children"'+(open?'':' hidden')+'>'+entries.map(([route])=>sideLink(route)).join('')+'</div></div>';
  }).join('')+'</nav>';
  for(const button of sidebar.querySelectorAll('.portal-nav-disclosure')){
    button.onclick = () => {
      const open = button.getAttribute('aria-expanded')==='true';
      expandedGroups.set(button.dataset.area,!open);
      button.setAttribute('aria-expanded',String(!open));
      document.getElementById(button.getAttribute('aria-controls')).hidden = open;
    };
  }

  const title = path==='/' ? t('Hierarchical Predictive Reciprocal Learning for Fine-Grained UAV RF Open-Set Recognition','面向无人机射频细粒度开集识别的分层预测互反学习') : routeName(path);
  const heading = path==='/' && zh ? title.replace('开集识别','<span class="type-keep">开集识别</span>') : title;
  const detail = Boolean(area && area[0]!==path);
  const crumbs = path==='/' ? t('Research overview','研究概览') : routeLink('/',routeName('/'))+' / '+
    (detail ? routeLink(area[0],routeName(area[0]))+' / '+title : title);
  if (path === '/method/architecture') {
    root.innerHTML = '<article class="portal-page architecture-page">'+architectureHeader()+architectureIntroduction()+portalExplorer()+architectureExplanation()+'</article>';
  } else {
    const content = path==='/' ? portalOverview() : detail ? modulePage(path,area) : hubContent(area);
    root.innerHTML = '<article class="portal-page"><div class="portal-heading"><p class="portal-kicker">'+crumbs+'</p><h1'+(path==='/'?' class="portal-project-title"':'')+'>'+heading+'</h1></div>'+content+'</article>';
  }
  document.title = (path==='/' ? 'Overview' : title)+' · UAV-RF OSR';
  const toggle = header.querySelector('.portal-side-toggle');
  const mobile = matchMedia('(max-width: 900px)');
  const syncToggle = () => toggle.setAttribute('aria-expanded',String(mobile.matches ? document.body.classList.contains('sidebar-open') : !document.body.classList.contains('sidebar-closed')));
  toggle.onclick = () => {
    document.body.classList.toggle(mobile.matches ? 'sidebar-open' : 'sidebar-closed');
    syncToggle();
  };
  sidebar.onclick = event => {
    if(event.target.closest('a')) {
      document.body.classList.remove('sidebar-open');
      syncToggle();
    }
  };
  header.onkeydown = sidebar.onkeydown = event => {
    if(event.key==='Escape' && document.body.classList.contains('sidebar-open')) {
      document.body.classList.remove('sidebar-open');
      syncToggle();
      toggle.focus();
    }
  };
  window.onresize = syncToggle;
  syncToggle();
  header.querySelector('.locale').onclick = () => {
    zh = !zh;
    try { localStorage.setItem('uav-locale',zh?'zh':'en'); } catch {}
    render();
    header.querySelector('.locale').focus();
  };
  if(path==='/method/architecture') bindPortalExplorer(root);
  if (window.katex) {
    for (const block of root.querySelectorAll('[data-tex]')) window.katex.render(block.dataset.tex, block, { throwOnError: false });
  }
  for (const control of root.querySelectorAll('[data-group]')) {
    const group = control.dataset.group;
    const panel = document.getElementById(group);
    panel.innerHTML = demo(group,0);
    control.onclick = event => {
      const button = event.target.closest('button');
      if (!button) return;
      for (const item of control.querySelectorAll('button')) item.setAttribute('aria-pressed',String(item === button));
      panel.innerHTML = demo(group,Number(button.dataset.choice));
    };
  }
}
window.addEventListener('hashchange', () => { render(); window.scrollTo(0,0); root.focus({preventScroll:true}); });
render();












