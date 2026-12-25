# TasteTest

**Pick your favorite, two choices at a time.**

Imagine you are choosing between three games. Picking the best one from a long list feels hard. TasteTest makes it easier by showing you two games at a time. You pick the one you like more. The app uses your picks to build a ranked list.

## Try it

Visit [TasteTest](https://abderrahmane-mokli.github.io/tastetest/).

1. Enter 3 to 10 choices. You can also try an example.
2. Press **Start ranking**.
3. Pick your favorite from each pair. Use the cards, the 1 and 2 keys, or the arrow keys.
4. Press **Undo** if you picked the wrong one. You can also add a choice while playing.
5. Press **Finish now** once every choice has appeared, or keep comparing.
6. See your top three and the full list. **Keep refining** lets you make more picks.

## How does it work?

TasteTest borrows ideas from three research papers.

### 1. Give choices a fair turn

The app counts how often each choice appears. It tries to give less-seen choices more turns and sometimes compares choices from far apart in the ranking.

This idea comes from [research on taking turns](https://arxiv.org/abs/2612.41215v1). The paper studies sharing chores. TasteTest adapts the idea to pairs.

### 2. Look for disagreements

You might prefer A over B, B over C, and C over A. That makes a circle of preferences. The app draws a mathematical version of comparisons and gives choices six-digit codes made of 0s and 1s.

The codes come from [research on colored graphs](https://arxiv.org/abs/2612.41257v1). The app can encode only part of the comparison graph. The inspector shows how many edges were left out.

### 3. Update the scores

The app gives each choice a score and adjusts the scores using your picks. It uses a method called gradient descent, which takes small mathematical steps toward a better fit.

This is inspired by [research on the last step of gradient descent](https://arxiv.org/abs/2612.41420v1). The method gives a ranking at any point in the session.

**Too close to call** means the scores are close together or the codes meet the app's distance rule. It is a helpful hint, not a proven measure of confidence. Codes can also be far apart for choices that were never compared.

## Where is my data?

Your choices and picks are saved in your browser when local storage is available. Refreshing the page should keep your progress. Clearing browser data can erase it.

**Share link** puts your choice names and picks inside the link. Anyone with that link can read them. Avoid sharing private information.

## Run it on your computer

You need Python installed. Open a terminal in this folder and run

```sh
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. No build step or server account is needed.

## What's in the folders?

* `index.html` opens the app.
* `styles/` controls how it looks on phones and computers.
* `src/ui/` contains the setup, comparison, and results screens.
* `src/state/` saves progress and makes share links.
* `src/engine/` schedules pairs, encodes comparisons, and calculates scores.
* `tests/` checks the engine for lists of 3 to 10 choices.

## Publish on GitHub Pages

Open the repository's **Settings → Pages**. Choose **Deploy from a branch**, then select **main** and **/(root)**. Save and wait for GitHub to publish the site.

## Run the tests

With Node.js 22 or newer, run

```sh
node tests/engine.test.js
```
