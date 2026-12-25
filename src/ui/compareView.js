import {esc, icon, steps} from './common.js';
export function compareView(s, canFinish) {
  const t = s.history.length;
  return `${steps('compare')}
    <div class="page-heading"><p class="eyebrow"><span></span> COMPARISON ARENA</p>
    <h1>Which do you prefer?</h1><p class="lede">Choose the option you would pick today.</p></div>
    <section class="arena panel">
      <div class="arena-top"><div><p class="eyebrow">YOUR PROGRESS</p><h2>Tap ${t+1} <span class="muted">of ${s.goal}</span></h2></div>
        <span class="count-pill">${s.options.length} options</span></div>
      <div class="progress" role="progressbar" aria-label="Comparisons completed" aria-valuenow="${Math.min(t,s.goal)}" aria-valuemin="0" aria-valuemax="${s.goal}"><i style="width:${Math.min(100,100*t/s.goal)}%"></i></div>
      <div class="choices">${s.pair.map((i,k) => `<button class="choice choice-${k}" data-pick="${i}">
        <span class="choice-top"><span>OPTION ${String(i+1).padStart(2,'0')}</span><kbd>${k+1}</kbd></span>
        <span class="choice-name">${esc(s.options[i])}</span>
        <span class="choice-foot">Choose this option ${icon('arrow')}</span></button>`).join('')}</div>
      <div class="arena-actions"><button class="secondary" data-action="undo" ${s.undo.length ? '' : 'disabled'}>${icon('undo')} Undo</button>
        <button class="secondary" data-action="add-option" ${s.options.length >= 10 ? 'disabled' : ''}>${icon('plus')} Add option</button>
        <button class="primary" data-action="finish" ${canFinish ? '' : 'disabled'}>Finish now ${icon('arrow')}</button></div>
      <p class="muted small keyboard-hint">Keyboard: 1 / 2 or ← / → to choose · Ctrl+Z to undo</p>
      <form id="add-form" class="inline-form" hidden><label for="new-option">New option</label>
        <div><input id="new-option" maxlength="80" required placeholder="Enter an option"><button class="primary">Add</button>
        <button type="button" class="secondary" data-action="cancel-add">Cancel</button></div><p class="error" id="add-error" role="status"></p></form>
    </section>`;
}
