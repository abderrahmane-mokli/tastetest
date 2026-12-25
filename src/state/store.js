const KEY = 'tastetest.v1';
const fresh = () => ({view:'setup', options:['The courtyard','The loft','The studio'], history:[], undo:[], pair:null, goal:0, start:0});
const validOptions = a => Array.isArray(a) && a.length >= 3 && a.length <= 10 &&
  a.every(s => typeof s === 'string' && s.trim().length > 0 && s.length <= 80) &&
  new Set(a.map(s => s.trim().toLowerCase())).size === a.length;
function validHistory(h,n) {
  return Array.isArray(h) && h.length <= 1000 && h.every(p => p && Number.isInteger(p.winner) &&
    Number.isInteger(p.loser) && p.winner >= 0 && p.loser >= 0 && p.winner < n && p.loser < n && p.winner !== p.loser);
}
function valid(s) {
  const draft = s?.view === 'setup' && Array.isArray(s.options) && s.options.length >= 3 && s.options.length <= 10 &&
    s.options.every(x => typeof x === 'string' && x.length <= 80);
  return s && (draft || validOptions(s.options)) && validHistory(s.history,s.options.length) &&
    ['setup','compare','results'].includes(s.view) && Array.isArray(s.undo) &&
    Number.isInteger(s.goal) && Number.isInteger(s.start) && s.start >= 0 && s.start <= s.history.length &&
    (!s.pair || Array.isArray(s.pair) && s.pair.length === 2 && s.pair[0] !== s.pair[1] &&
      s.pair.every(i => Number.isInteger(i) && i >= 0 && i < s.options.length));
}
export function load() {
  try {
    if (location.hash.startsWith('#share=')) {
      const data = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(7)), c => c.charCodeAt(0))));
      if (validOptions(data.options) && validHistory(data.history,data.options.length)) {
        return {...fresh(), options:data.options, history:data.history, view:'results', goal:data.history.length};
      }
    }
    const s = JSON.parse(localStorage.getItem(KEY));
    if (valid(s)) return {...s, undo:s.undo.filter(x => valid({...x,undo:[]})).slice(-1000)};
  } catch {}
  return fresh();
}
export function save(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; }
}
export function snapshot(s) {
  const {undo, ...rest} = s;
  return {...s, undo:[...undo,rest].slice(-1000)};
}
export function undo(s) {
  if (!s.undo.length) return s;
  return {...s.undo.at(-1), undo:s.undo.slice(0,-1)};
}
export function share(s) {
  const bytes = new TextEncoder().encode(JSON.stringify({options:s.options, history:s.history}));
  const encoded = btoa(Array.from(bytes, b => String.fromCharCode(b)).join(''));
  return location.href.split('#')[0] + '#share=' + encoded;
}
export {fresh, validOptions};
