/**
 * Pujol, arXiv:2612.41257v1, Corollary 3 and Proposition 5:
 * two-edge-coloured planar graphs map to odd six-bit words at distances 2/4.
 * Theorem 6 concerns inversion diameter, not preference uncertainty.
 * Build a planar subgraph using a circular embedding, then solve its constraints.
 */
export function distance(a, b) {
  let x = a ^ b, count = 0;
  while (x) { count++; x &= x - 1; }
  return count;
}
const words = Array.from({length: 64}, (_, i) => i).filter(i => distance(i,0) % 2);
export function encode(weights, history) {
  const n = weights.length;
  const edges = new Map();
  for (const {winner: u, loser: v} of history) {
    const a = Math.min(u,v), b = Math.max(u,v);
    edges.set(a+','+b, {a,b,d: weights[u] >= weights[v] ? 2 : 4});
  }
  // Two faces of a cycle on the sphere. Add edges only within a face.
  const circle = Array.from({length:n}, (_,i) => i);
  const faces = [circle, [...circle].reverse()];
  const included = [], omitted = [];
  for (const edge of edges.values()) {
    const {a,b} = edge;
    const f = faces.findIndex(face => face.includes(a) && face.includes(b));
    if (f < 0) { omitted.push(edge); continue; }
    const face = faces[f], i = face.indexOf(a), j = face.indexOf(b);
    const lo = Math.min(i,j), hi = Math.max(i,j);
    if (hi-lo > 1 && !(lo === 0 && hi === face.length-1)) {
      faces.splice(f, 1, face.slice(lo,hi+1), [...face.slice(hi), ...face.slice(0,lo+1)]);
    }
    included.push(edge);
  }
  function assign(active) {
    const codes = Array(n).fill(null);
    let visits = 0;
    function search() {
      if (++visits > 100000) return false;
      let best = -1, choices = null;
      for (let i=0; i<n; i++) if (codes[i] === null) {
        const links = active.filter(e => e.a === i || e.b === i)
          .map(e => ({other: e.a === i ? e.b : e.a, d:e.d}))
          .filter(e => codes[e.other] !== null);
        const candidates = words.filter(w => links.every(e => distance(w,codes[e.other]) === e.d));
        if (choices === null || candidates.length < choices.length) { best = i; choices = candidates; }
      }
      if (best < 0) return true;
      for (const w of choices) {
        codes[best] = w;
        if (search()) return true;
        codes[best] = null;
      }
      return false;
    }
    return search() ? codes : null;
  }
  let codes = assign(included);
  while (!codes && included.length) {
    omitted.push(included.pop());
    codes = assign(included);
  }
  return { codes: codes || Array(n).fill(1), included, omitted };
}
