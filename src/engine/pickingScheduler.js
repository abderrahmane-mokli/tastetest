/**
 * Exposure scheduling inspired by Lin, Sun & Wu, arXiv:2612.41215v1,
 * Lemmas 3.3–3.4. Their floor-capacity condition applies to single picks.
 * Here each round has two distinct picks, so this is an adaptation.
 */
export function targets(n) {
  const raw = Array.from({ length: n }, (_, i) => n <= 5 ? 1 : 1.527 ** (i / (n - 1)));
  const sum = raw.reduce((a, b) => a + b, 0);
  return raw.map(x => x / sum);
}
export function scheduleSize(n) {
  return n <= 5 ? n * (n - 1) / 2 : Math.ceil(2.75 * n);
}
export function exposure(n, history) {
  const t = Array(n).fill(0);
  history.forEach(({ winner, loser }) => { t[winner]++; t[loser]++; });
  return t;
}
export function nextPair(n, history, weights, start = 0) {
  const t = exposure(n, history), x = targets(n);
  const last = history.at(-1);
  const seen = new Map();
  const key = (a, b) => [Math.min(a,b), Math.max(a,b)].join(',');
  history.forEach(h => seen.set(key(h.winner,h.loser), (seen.get(key(h.winner,h.loser)) || 0) + 1));
  const pairs = [];
  for (let a = 0; a < n; a++) for (let b = a+1; b < n; b++) {
    if (last && key(a,b) === key(last.winner,last.loser)) continue;
    const k = history.length - start + 1;
    const deficit = i => 2 * k * x[i] - (t[i] - (history.slice(0,start).reduce((s,h) => s + Number(h.winner === i || h.loser === i),0)));
    const repeat = seen.get(key(a,b)) || 0;
    const explore = history.length % 5 === 4;
    const overlap = last ? Number([last.winner,last.loser].includes(a)) + Number([last.winner,last.loser].includes(b)) : 0;
    const priority = -1000 * Number(n <= 5 && repeat > 0) - 8 * repeat
      + deficit(a) + deficit(b) - 0.4 * overlap
      + (explore ? Math.abs(weights[a]-weights[b]) : -0.35 * Math.abs(weights[a]-weights[b]));
    pairs.push({ a,b,priority });
  }
  pairs.sort((a,b) => b.priority - a.priority || a.a-b.a || a.b-b.b);
  return pairs[0] ? [pairs[0].a,pairs[0].b] : null;
}
