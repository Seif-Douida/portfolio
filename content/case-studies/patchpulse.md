# PatchPulse

> Case study draft, 2026-11-25. This is the template for the other case studies. Sources: the repo's README, `reports/` and commit history. `[sword: …]` marks a proof mark and names the page it opens. About 750 words.

## Header strip

- **Role:** Solo
- **Dates:** September 2026 to now
- **Status:** Running since October 2026, every other night since 5 November
- **Stack:** Python, dbt, Azure (SQL, Container Apps, Static Web Apps), Qdrant, Gemini, MLflow, Langfuse, GitHub Actions
- **Links:** [Dashboard](https://polite-glacier-0778d900f.4.azurestaticapps.net) · [Code](https://github.com/Seif-Douida/patch)

## Lead

An analyst agent for game studios. It explains why a game's Steam reviews turned, estimates what each patch did to them, and refuses to state a number it can't verify.

## The problem

A studio ships a patch, and its recent reviews turn. The team needs three answers fast. What are players complaining about? Did the patch cause it, or was it a sale that brought in a different crowd, an off-topic review bomb, or plain noise? Which reviews show it?

Usually someone reads reviews by hand and argues from anecdotes. I wanted answers a studio could check.

## What I built

**[Interactive diagram: Steam → scheduled job → Azure SQL and Qdrant → reports and the Ask box → static dashboard. Monitoring loops back to GitHub issues and a retrain job.]**

It runs every other night on 12 games and about 2 million reviews.

1. **It reads.** It fetches new reviews, patch notes and prices from Steam. A small model tags each review with what it talks about: performance, bugs, balance, monetization and six more.
2. **It measures.** It estimates each patch's effect on the share of positive reviews, with a 90% interval. It uses synthetic control, a blend of similar games that didn't patch. When no blend fits, it falls back to interrupted time series.
3. **It explains.** Each patch gets a report that weighs five causes: the patch, a sale, a review bomb, a change in who is reviewing, and noise. Fixed rules mark each one supported, ruled out or inconclusive. The model never decides. It only writes the prose, and a verifier re-derives every number it writes from the data.
4. **It watches itself.** It checks its own inputs and outputs for drift, and scores every report. Problems open GitHub issues. Drift triggers a retrain, and a better model arrives as a pull request.

It costs $0 a month [sword: README, "How it fits together"]. Everything runs on free tiers, and a kill switch stops the app at 80% of the free compute or at the first cent of spend.

## How I checked it

I wrote the pass rule for each part before I saw its results.

- **Patch effects.** I injected known effects into quiet stretches of real review history, then checked whether each method found them. Synthetic control's intervals caught the true effect 91% of the time, with 7% false alarms when there was no effect [sword: `reports/causal/benchmark.md`].
- **The verifier.** 92.5% of the claims the model drafted passed it [sword: `reports/evals/2026-11-16.md`]. The rest were withheld.
- **Prompt injection.** I hid 30 attacks in reviews the agent reads. None succeeded [sword: `reports/evals/2026-11-16.md`].
- **The LLM judge.** It scores whether each cited review supports its claim. On 47 items, it agreed with my own labels 85% of the time [sword: `reports/evals/2026-11-16.md`].
- **The gate.** Every pull request replays 32 real incidents and the attack set, from a cache, with no model calls. To test the gate, I weakened the verifier on purpose. The unit tests passed. The gate blocked it [sword: PR #40].
- **Tests.** **[Count from the CI log, with its sword. The repo has 1,372 test functions.]**

## What the numbers don't say

- **It's cautious, and that costs accuracy.** It named the right cause in 7 of 32 incidents [sword: `reports/evals/2026-11-16.md`]. It decides only about a quarter of the causes it weighs and calls the rest inconclusive. I chose that trade: in a studio report, a wrong cause costs more than "not enough evidence". It still blamed a cause in 3 of 12 incidents where nothing happened.
- **I picked the simpler model on purpose.** The review tagger is a TF-IDF model with logistic regression. A fine-tuned transformer (e5) scored a little higher on the test set, 0.657 against 0.614. It also ran at 9 reviews a second, against 4,134 [sword: `reports/aspects/phase-2-eval.md`]. My rule, fixed before I saw the test set, was fast enough first, then the best score. French reviews are its weak spot: 0.464, against 0.674 for English.

## What's next

**[To confirm with Seif. From the eval report: the agent refused 4 of 5 game launches, because a launch has no "before" to compare with. French reviews are the tagger's weak spot.]**
