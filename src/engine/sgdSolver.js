/**
 * Projected hinge-loss subgradient replay. Inspired by de Feo, arXiv:2612.41420v1,
 * Theorem 1.1 and (2.16). The theorem assumes unbiased bounded subgradients
 * of a fixed objective. Replay on adaptive observations does not certify confidence.
 */
export const MU = 0.25;
export function solve(n, history) {
  let w = Array(n).fill(0);
  history.forEach(({ winner: u, loser: v }, i) => {
    const g = w.map(x => MU * x);
    if (w[u] - w[v] < 1) { g[u] -= 1; g[v] += 1; }
    const eta = 1 / (MU * (i + 1));
    w = w.map((x, k) => Math.max(-4, Math.min(4, x - eta * g[k])));
  });
  return w;
}
export function threshold(t) {
  return Math.sqrt(2 * Math.log(t + 1) / (MU * (t + 1)));
}
