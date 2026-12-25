import {load, save, snapshot, undo, share, fresh, validOptions} from './state/store.js';
import {analyze, scheduleSize, nextPair} from './engine/pipeline.js';
import {setupView, presets} from './ui/setupView.js';
import {compareView} from './ui/compareView.js';
import {resultsView} from './ui/resultsView.js';

const app = document.querySelector('#app'), notice = document.querySelector('#notice');
let state = load();
let timer;
function message(text) {
  notice.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => { notice.textContent = ''; }, 4000);
}
function persist() {
  if (location.hash.startsWith('#share=')) history.replaceState(null,'',location.pathname + location.search);
  if (!save(state)) message('Local saving is unavailable in this browser.');
}
function render() {
  const a = analyze(state.options, state.history);
  const covered = a.counts.every(x => x > 0);
  app.innerHTML = state.view === 'setup' ? setupView(state) :
    state.view === 'compare' ? compareView(state,covered) : resultsView(state,a);
}
function update() { persist(); render(); }
function choosePair() {
  const a = analyze(state.options,state.history);
  const pair = nextPair(state.options.length,state.history,a.weights,state.start);
  return pair && (Math.random() < .5 ? pair : pair.reverse());
}
function pick(i) {
  if (state.view !== 'compare' || !state.pair?.includes(i)) return;
  const loser = state.pair.find(x => x !== i);
  state = {...snapshot(state), history:[...state.history,{winner:i,loser}]};
  if (state.history.length >= state.goal || state.history.length >= 1000) {
    state = {...state,view:'results',pair:null};
  } else state = {...state,pair:choosePair()};
  update();
  if (state.view === 'results') app.querySelector('h1')?.focus();
}
app.addEventListener('input', e => {
  if (e.target.matches('[data-option]')) {
    const options = [...state.options];
    options[Number(e.target.dataset.option)] = e.target.value;
    state = {...state,options}; persist();
    const error = document.querySelector('#validation');
    if (error) error.textContent = '';
  }
});
app.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button || button.disabled) return;
  const d = button.dataset;
  if (d.pick !== undefined) return pick(Number(d.pick));
  if (d.preset) { state = {...state,options:[...presets[d.preset]]}; return update(); }
  if (d.remove !== undefined && state.options.length > 3) {
    state = {...state,options:state.options.filter((_,i) => i !== Number(d.remove))}; return update();
  }
  switch (d.action) {
    case 'add':
      if (state.options.length < 10) {
        state = {...state,options:[...state.options,'']}; update();
        app.querySelector('#option-'+(state.options.length-1))?.focus();
      } break;
    case 'start': {
      const options = state.options.map(x => x.trim());
      if (!validOptions(options)) {
        document.querySelector('#validation').textContent = 'Enter 3–10 unique, non-empty options.';
        return;
      }
      state = {...fresh(),options,view:'compare',goal:scheduleSize(options.length)};
      state = {...state,pair:choosePair()}; update(); break;
    }
    case 'undo': state = undo(state); update(); break;
    case 'finish':
      if (analyze(state.options,state.history).counts.every(x => x > 0)) {
        state = {...snapshot(state),view:'results',pair:null}; update();
      } break;
    case 'add-option':
      app.querySelector('#add-form').hidden = false; app.querySelector('#new-option').focus(); break;
    case 'cancel-add': app.querySelector('#add-form').hidden = true; break;
    case 'refine':
      if (state.history.length >= 1000) return message('This session has reached the comparison limit.');
      state = {...snapshot(state),view:'compare',start:state.history.length,
        goal:Math.min(1000,state.history.length+scheduleSize(state.options.length))};
      state = {...state,pair:choosePair()}; update(); break;
    case 'reset':
      if (confirm('Start over? Your current local session will be replaced.')) {
        state = fresh(); update();
      } break;
    case 'share': copyLink(); break;
  }
});
app.addEventListener('submit', e => {
  if (e.target.id !== 'add-form') return;
  e.preventDefault();
  const name = app.querySelector('#new-option').value.trim();
  if (!name || state.options.length >= 10 || state.options.some(x => x.toLowerCase() === name.toLowerCase())) {
    app.querySelector('#add-error').textContent = 'Enter a unique, non-empty option.'; return;
  }
  const options = [...state.options,name];
  state = {...snapshot(state),options,start:state.history.length,
    goal:Math.min(1000,state.history.length+scheduleSize(options.length))};
  state = {...state,pair:choosePair()}; update();
});
async function copyLink() {
  const url = share(state);
  try { await navigator.clipboard.writeText(url); message('Share link copied.'); }
  catch {
    if (navigator.share) {
      try { await navigator.share({title:'TasteTest results',url}); return; } catch {}
    }
    prompt('Copy this link to share your results',url);
  }
}
document.addEventListener('keydown', e => {
  if (e.target.matches('input,textarea,select') || e.altKey || e.metaKey) return;
  if ((e.ctrlKey && e.key.toLowerCase() === 'z' || e.key === 'Backspace') && state.view !== 'setup' && state.undo.length) {
    e.preventDefault(); state = undo(state); update(); return;
  }
  if (state.view !== 'compare' || e.ctrlKey) return;
  const index = ['ArrowLeft','1'].includes(e.key) ? 0 : ['ArrowRight','2'].includes(e.key) ? 1 : -1;
  if (index >= 0 && state.pair) { e.preventDefault(); pick(state.pair[index]); }
});
render();
