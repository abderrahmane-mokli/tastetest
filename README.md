# TasteTest

A static, mobile-friendly pairwise ranking workspace. Enter 3–10 options, compare them, review a shortlist, and optionally share a link. All session data stays in the browser until you share it.

## Run locally

Serve this directory with `python -m http.server 8000` and open http://localhost:8000. No installation or build step is required. ES modules need an HTTP server.

## GitHub Pages

In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. The site will be available at `https://<username>.github.io/<repo>/` after deployment. All asset paths are relative.

## Research and implementation

The engines adapt three supplied preprints:

* Lin, Sun and Wu, [Optimal Picking Sequences for Chores](https://arxiv.org/abs/2612.41215v1), Lemmas 3.3–3.4. Exposure deficits guide two-option scheduling. The paper's limiting ratio is used to shape larger-list targets. It concerns chore allocation, and does not prove optimal pair scheduling here.
* Pujol, [Universal targets for two-edge-coloured and signed planar graphs](https://arxiv.org/abs/2612.41257v1), Corollary 3 and Proposition 5. A greedy planar backbone is embedded on a circle and encoded by odd six-bit words at Hamming distances 2 and 4. Edges that do not fit the embedding or search budget are omitted and counted in the inspector. Theorem 6 concerns inversion diameter. A distance of 4 is used as a heuristic conflict marker.
* de Feo, [Optimal Last-Iterate Rates for Strongly Convex Stochastic Gradient Descent](https://arxiv.org/abs/2612.41420v1), Theorem 1.1 and equation (2.16). The solver replays observed hinge-loss subgradients with step size 1/(μj), projects to [-4,4], and returns the last iterate. The theorem assumes bounded unbiased subgradients of a fixed objective. A single pass over adaptive comparisons does not establish a statistical confidence bound.

Close-call badges use the requested score-gap threshold or a conflicting encoded edge. Scores are relative and can change when more choices are made. Six-bit codes for unconnected vertices have no independent confidence interpretation. The inspector exposes omitted edges and the threshold.

## Controls and privacy

Choose cards with touch, mouse, 1/2 or the arrow keys. Undo with the button, Ctrl+Z or Backspace. Add an option during a session, finish once every option has appeared, or refine the results. Progress is saved in localStorage when available. Shared URLs contain option names and comparison history in the fragment. Anyone with the link can read them. Browser storage can be cleared by the browser or user.

## Checks

Run `node --experimental-default-type=module tests/engine.test.js` with a current Node.js version. Node is only needed for tests.
