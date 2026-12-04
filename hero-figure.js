function heroFigure(t) {
  const palette = [
    '#101e31', '#142a40', '#19364e', '#214960', '#275b71',
    '#30718b', '#408eaa', '#55b3ca', '#86d2dc', '#bee9e3'
  ];
  const spectrumPaths = palette.map(() => []);
  const columns = 80;
  const rows = 24;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const time = column / (columns - 1);
      const frequency = 1 - row / (rows - 1);
      const firstBurst = time > .09 && time < .43;
      const secondBurst = time > .51 && time < .90;
      const carrierFrequency = firstBurst ? .37 + .78 * (time - .09) : .58 - .48 * (time - .51);
      const carrier = Math.exp(-(((frequency - carrierFrequency) / .055) ** 2));
      const sideband = Math.exp(-(((frequency - carrierFrequency - .14) / .035) ** 2));
      const noise = ((column * 17 + row * 37 + row * column * 11) % 89) / 89;
      const intensity = noise * .18 + (firstBurst || secondBurst ? .80 * carrier + .34 * sideband : .03 * carrier);
      const level = Math.min(palette.length - 1, Math.floor(intensity * palette.length));
      spectrumPaths[level].push(`M${48 + column * 6} ${33 + row * 4}h6v4h-6Z`);
    }
  }

  const spectrum = spectrumPaths.map((paths, level) =>
    `<path fill="${palette[level]}" d="${paths.join(' ')}"/>`
  ).join('');
  const scale = palette.map((color, index) =>
    `<rect x="${448 + index * 8}" y="12" width="8" height="7" fill="${color}"/>`
  ).join('');

  return `<svg class="signal-diagram" viewBox="0 0 550 455" role="img" aria-labelledby="signal-diagram-title signal-diagram-description">
    <title id="signal-diagram-title">${t('Proposed UAV RF open-set recognition pipeline','拟议的无人机射频开集识别流程')}</title>
    <desc id="signal-diagram-description">${t(
      'An illustrative spectrogram from raw I/Q feeds hierarchical RF encoding and predictive JEPA. The context encoder feeds the predictor. The target encoder supplies the latent target for the multi-dimensional residual. A vector-wise gate modulates the fine RF feature before reciprocal class scoring and threshold-based rejection.',
      '原始 I/Q 生成的示意时频谱同时输入层次射频编码和 JEPA 预测分支。上下文编码器为预测器提供输入，目标编码器为多维残差提供潜在目标。逐维门控调制射频细粒度特征，随后进行互反点评分和阈值拒识。'
    )}</desc>
    <defs>
      <marker id="signal-arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0l6 3-6 3Z" fill="var(--text-muted)"/>
      </marker>
      <clipPath id="signal-plot-clip"><rect x="48" y="33" width="480" height="96"/></clipPath>
    </defs>

    <g class="signal-technical" fill="var(--text-primary)">
      <text x="14" y="19">${t('Raw I/Q','原始 I/Q')}</text>
      <text x="123" y="19">STFT</text>
      <path d="M92 14h21" stroke="var(--text-muted)" marker-end="url(#signal-arrow)"/>
      <text x="437" y="19" text-anchor="end" fill="var(--text-secondary)">${t('Relative power','相对功率')}</text>
      ${scale}
    </g>
    <g clip-path="url(#signal-plot-clip)">
      <g shape-rendering="crispEdges">${spectrum}</g>
      <path d="M48 57H528M48 81H528M48 105H528M168 33V129M288 33V129M408 33V129" fill="none" stroke="#9fcae8" stroke-opacity=".14"/>
      <path class="signal-scan" d="M48 33V129" stroke="var(--accent-rf)" stroke-width="2" opacity="0"/>
    </g>
    <path d="M48 33v96h480M48 33h-5m5 48h-5m5 48h-5" fill="none" stroke="var(--text-muted)"/>
    <g class="signal-technical" fill="var(--text-secondary)">
      <text x="37" y="38" text-anchor="end">1</text>
      <text x="37" y="134" text-anchor="end">0</text>
      <text x="16" y="81" text-anchor="middle" transform="rotate(-90 16 81)">${t('Norm. f','归一化频率')}</text>
      <text x="288" y="151" text-anchor="middle">${t('Normalized time','归一化时间')}</text>
    </g>

    <g fill="none" stroke="var(--text-muted)" stroke-width="1.25">
      <path d="M275 158v13M133 171h345"/>
      <path d="M133 171v10" marker-end="url(#signal-arrow)"/>
      <path d="M348 171v10" marker-end="url(#signal-arrow)"/>
      <path d="M478 171v10" marker-end="url(#signal-arrow)"/>
    </g>

    <g class="signal-branch-rf" color="var(--accent-rf)">
      <g fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".56">
        <rect x="12" y="184" width="242" height="34" rx="3"/>
        <rect x="12" y="237" width="115" height="46" rx="3"/>
        <rect x="139" y="237" width="115" height="46" rx="3"/>
      </g>
      <g fill="none" stroke="currentColor" stroke-opacity=".8" stroke-width="1.25">
        <path d="M133 218v8H69v11m64-11h64v11"/>
        <path d="M197 283v47h-9v14" marker-end="url(#signal-arrow)"/>
      </g>
      <g text-anchor="middle">
        <text class="signal-label" x="133" y="206" fill="currentColor">${t('RF Feature Encoder','RF 特征编码器')}</text>
        <text class="signal-label" x="69" y="256" fill="var(--text-primary)">${t('Coarse','粗粒度')}</text>
        <text class="signal-label" x="197" y="256" fill="var(--text-primary)">${t('Fine','细粒度')}</text>
        <text class="signal-technical" x="69" y="274" fill="var(--text-secondary)">z_c</text>
        <text class="signal-technical" x="197" y="274" fill="currentColor">z_f</text>
      </g>
    </g>

    <g class="signal-branch-jepa" color="var(--accent-jepa)">
      <g fill="currentColor" fill-opacity=".07" stroke="currentColor" stroke-opacity=".56">
        <rect x="285" y="184" width="126" height="42" rx="3"/>
        <rect x="415" y="184" width="126" height="42" rx="3"/>
        <rect x="285" y="240" width="159" height="27" rx="3"/>
        <rect x="285" y="281" width="256" height="25" rx="3"/>
      </g>
      <g fill="none" stroke="currentColor" stroke-width="1.25" stroke-opacity=".8">
        <path d="M348 226v13" marker-end="url(#signal-arrow)"/>
        <path d="M348 267v13" marker-end="url(#signal-arrow)"/>
        <path d="M478 226v54" marker-end="url(#signal-arrow)"/>
        <path d="M413 306v8" marker-end="url(#signal-arrow)"/>
        <path d="M413 333v5h-51v6" marker-end="url(#signal-arrow)"/>
      </g>
      <g class="signal-label" text-anchor="middle" fill="currentColor">
        <text x="348" y="201">${t('Context','上下文')}<tspan x="348" y="217"> ${t('Encoder','编码器')}</tspan></text>
        <text x="478" y="201">${t('Target','目标')}<tspan x="478" y="217"> ${t('Encoder','编码器')}</tspan></text>
        <text x="364" y="258">${t('JEPA Predictor','JEPA 预测器')}</text>
        <text x="413" y="298">${t('Latent Residual Vector','多维潜在残差')}</text>
        <text x="413" y="328" fill="var(--text-primary)">${t('Vector Gate','逐维门控')} <tspan class="signal-technical">q_k</tspan></text>
      </g>
    </g>

    <rect x="84" y="347" width="382" height="29" rx="3" fill="var(--bg-elevated)" stroke="var(--border-subtle)"/>
    <text class="signal-label" x="275" y="366" text-anchor="middle" fill="var(--text-primary)">${t('Fine Feature Modulation','细粒度特征调制')}</text>
    <path d="M275 376v7" stroke="var(--text-muted)" stroke-width="1.25" marker-end="url(#signal-arrow)"/>
    <rect x="84" y="386" width="382" height="29" rx="3" fill="var(--bg-secondary)" stroke="var(--border-subtle)"/>
    <text class="signal-label" x="275" y="405" text-anchor="middle" fill="var(--text-primary)">${t('Reciprocal Geometry','互反点几何')} <tspan class="signal-technical">· ${t('max score','最高得分')}</tspan></text>
    <path d="M275 415v10H133v5m142-5h143v5" fill="none" stroke="var(--text-muted)" stroke-width="1.25"/>
    <circle cx="72" cy="442" r="4" fill="var(--accent-known)"/>
    <path d="M365 437l5 5-5 5-5-5Z" fill="var(--accent-unknown)"/>
    <g class="signal-label">
      <text x="84" y="447" fill="var(--accent-known)"><tspan class="signal-technical">≥ τ ·</tspan> ${t('Known','已知')}</text>
      <text x="377" y="447" fill="var(--accent-unknown)"><tspan class="signal-technical">&lt; τ ·</tspan> ${t('Unknown','未知')}</text>
    </g>
  </svg>`;
}
