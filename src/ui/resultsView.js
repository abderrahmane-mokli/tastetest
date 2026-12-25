import {esc, icon, steps} from './common.js';
import {distance} from '../engine/signedGraphEncoder.js';
export function resultsView(s, a) {
  return `${steps('results')}
    <div class="page-heading"><p class="eyebrow"><span></span> YOUR RESULTS</p>
    <h1>Your ranked shortlist.</h1><p class="lede">Based on ${s.history.length} pairwise comparison${s.history.length === 1 ? '' : 's'}. Close calls are marked below.</p></div>
    <div class="podium">${a.ranked.slice(0,3).map((r,i) => `<article class="podium-card rank-${i}"><span class="eyebrow">RANK 0${i+1}</span>
      <h2>${esc(r.name)}</h2><span class="small">Score ${r.score}</span></article>`).join('')}</div>
    <section class="panel results-panel"><div class="panel-heading"><div><p class="eyebrow">THE FULL PICTURE</p><h2>Complete ranking</h2></div></div>
      <ol class="ranking">${a.ranked.map((r,i) => `<li><span class="rank-number">${i+1}</span><strong>${esc(r.name)}</strong><span class="score">${r.score}</span></li>
        ${r.close ? '<li class="close-row"><span class="badge">Too close to call</span></li>' : ''}`).join('')}</ol>
    </section>
    <details class="panel inspector"><summary>Under the hood <span>Math &amp; graph inspector</span></summary>
      <p class="muted">Scores and badges are heuristic. A close call indicates a small score gap or a distance of four between codes. Unconnected codes can also have distance four.</p>
      <div class="table-wrap"><table><thead><tr><th>Option</th><th>Weight</th><th>Code</th><th>Exposure</th><th>Target</th></tr></thead>
      <tbody>${s.options.map((name,i) => `<tr><th>${esc(name)}</th><td>${a.weights[i].toFixed(3)}</td><td><code>${a.graph.codes[i].toString(2).padStart(6,'0')}</code></td><td>${a.counts[i]}</td><td>${(100*a.targets[i]).toFixed(1)}%</td></tr>`).join('')}</tbody></table></div>
      <h3>Hamming distances</h3><div class="table-wrap"><table><thead><tr><th>Option</th>${s.options.map((_,i) => `<th>${i+1}</th>`).join('')}</tr></thead>
      <tbody>${s.options.map((name,i) => `<tr><th>${esc(name)}</th>${a.graph.codes.map(c => `<td>${distance(a.graph.codes[i],c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="muted small">Encoded edges: ${a.graph.included.length}. Edges outside the backbone: ${a.graph.omitted.length}. Close-call gap threshold: ${a.limit.toFixed(3)}.</p>
    </details>
    <div class="result-actions"><button class="primary" data-action="refine">Keep refining ${icon('arrow')}</button>
      <button class="secondary" data-action="share">${icon('share')} Share link</button>
      <button class="secondary" data-action="reset">Start over</button>
      ${s.undo.length ? `<button class="secondary" data-action="undo">${icon('undo')} Undo</button>` : ''}</div>
    <p class="muted small">A shared link includes your option names and comparison history.</p>`;
}
