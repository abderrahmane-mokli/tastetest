import assert from 'node:assert/strict';
import {analyze, nextPair, scheduleSize} from '../src/engine/pipeline.js';
import {distance} from '../src/engine/signedGraphEncoder.js';
for (let n=3; n<=10; n++) {
  const options = Array.from({length:n}, (_,i) => 'Option '+i);
  const history = [];
  for (let t=0; t<scheduleSize(n); t++) {
    const a = analyze(options,history);
    const pair = nextPair(n,history,a.weights);
    assert(pair && pair[0] !== pair[1]);
    const last = history.at(-1);
    assert(!last || ![last.winner,last.loser].every(i => pair.includes(i)));
    history.push({winner:pair[0],loser:pair[1]});
  }
  const a = analyze(options,history);
  assert(a.weights.every(w => Number.isFinite(w) && Math.abs(w)<=4));
  assert(a.counts.every(c => c>0));
  assert(a.graph.codes.every(c => distance(c,0)%2 === 1));
  assert(a.graph.included.every(e => distance(a.graph.codes[e.a],a.graph.codes[e.b]) === e.d));
  if (n<=5) assert.equal(new Set(history.map(h => [h.winner,h.loser].sort().join(','))).size,scheduleSize(n));
}
console.log('Engine checks passed for 3–10 options.');
