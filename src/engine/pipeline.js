import {solve, threshold} from './sgdSolver.js';
import {encode, distance} from './signedGraphEncoder.js';
import {exposure, targets, scheduleSize, nextPair} from './pickingScheduler.js';

export function analyze(options, history) {
  const n = options.length, weights = solve(n, history);
  const graph = encode(weights, history);
  const ranked = options.map((name,i) => ({name,i,w:weights[i], score:Math.round(1000+100*weights[i])}))
    .sort((a,b) => b.w-a.w || a.i-b.i);
  const limit = threshold(history.length);
  ranked.forEach((r,k) => {
    const next = ranked[k+1];
    r.close = !!next && (Math.abs(r.w-next.w) < limit ||
      (graph.included.some(e => (e.a === r.i && e.b === next.i || e.b === r.i && e.a === next.i) && e.d === 4)));
  });
  return {weights, graph, ranked, counts:exposure(n,history), targets:targets(n), limit};
}
export {scheduleSize, nextPair};
