import {esc, icon, steps, art} from './common.js';
export const presets = {
  Apartments:['The courtyard','The loft','The studio'],
  Laptops:['Everyday ultrabook','Creative workstation','Travel laptop'],
  'Job Offers':['Offer at Northstar','Offer at Meridian','Offer at Atlas']
};
export function setupView(s) {
  return `${steps('setup')}
    <div class="page-heading"><p class="eyebrow"><span></span> YOUR WORKSPACE</p>
    <h1>Make a shortlist.</h1><p class="lede">Turn a tough decision into a series of simple choices.</p></div>
    <div class="setup-grid">
      <section class="panel setup-panel" aria-labelledby="setup-title">
        <div class="panel-heading"><div><p class="eyebrow">STEP 01</p><h2 id="setup-title">Your options</h2></div><span class="count-pill">${s.options.length} / 10</span></div>
        <p class="muted">Enter 3–10 options, or start with an example.</p>
        <div class="presets" aria-label="Example presets">${Object.keys(presets).map(p =>
          `<button class="preset" data-preset="${esc(p)}">${esc(p)}</button>`).join('')}</div>
        <div class="option-list">${s.options.map((name,i) => `<div class="option-row">
          <span class="option-index">${String(i+1).padStart(2,'0')}</span>
          <label class="sr-only" for="option-${i}">Option ${i+1}</label>
          <input id="option-${i}" data-option="${i}" value="${esc(name)}" maxlength="80" placeholder="Enter an option">
          <button class="remove" data-remove="${i}" aria-label="Remove option ${i+1}" ${s.options.length <= 3 ? 'disabled' : ''}>${icon('x')}</button>
        </div>`).join('')}</div>
        <button class="text-button add" data-action="add" ${s.options.length >= 10 ? 'disabled' : ''}>${icon('plus')} Add an option</button>
        <p class="error" id="validation" role="status"></p>
        <div class="panel-bottom"><span class="muted small">Your progress saves locally.</span>
          <button class="primary" data-action="start">Start ranking ${icon('arrow')}</button></div>
      </section>
      <aside class="guide"><div class="guide-visual">${art()}</div>
        <div class="guide-copy"><p class="eyebrow">THE METHOD</p><h2>One choice at a time.</h2>
        <p>Pick the option you prefer in each matchup. TasteTest builds a ranking as you go.</p>
        <div class="guide-list"><div><b>01</b><span>List your contenders</span></div><div><b>02</b><span>Compare two at a time</span></div><div><b>03</b><span>Review your ranked shortlist</span></div></div></div>
      </aside>
    </div>`;
}
