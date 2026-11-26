# Projects: card copy

Draft, 2026-11-25. Sources: each project's repo, README and reports. `[sword: …]` marks a proof mark and names the page it opens.

Section label (small, gold): Releases. Heading: Projects.

Intro: Three AI systems I built on my own. A gold sword after a number opens its source. (Add back "all live" only when every demo is up.)

## Main cards (AI work, in this order)

### PatchPulse

- **Label:** Agents · Causal inference
- **Status:** Runs every other night
- **Line:** An analyst agent that explains why a game's Steam reviews turned, and refuses to state a number it can't verify.
- **Proof:** 0 of 30 prompt injections got through [sword: `reports/evals/2026-11-16.md`]. 12 games, about 2 million reviews, $0 a month [sword: README, "How it fits together"].
- **Role and stack:** Solo · Python · dbt · Azure · Qdrant · Gemini
- **Links:** Case study · [Dashboard](https://polite-glacier-0778d900f.4.azurestaticapps.net) · [Code](https://github.com/Seif-Douida/patch)

### Job Insight

- **Label:** LLM extraction · Data
- **Status:** Running daily
- **Line:** Reads job adverts with an LLM and shows what employers actually ask for, with the sample size next to every figure.
- **Proof:** Skills extracted at 81% precision and 80% recall [sword: `docs/methodology.md`]. Refusals cut from 18% to 5.4% once I found the real quota [sword: README, "Engineering notes"].
- **Role and stack:** Solo · Python · Airflow · dbt · Postgres · Next.js
- **Links:** Case study · [Demo](https://job-insight-five.vercel.app) · [Code](https://github.com/Seif-Douida/job-insight)

### Elden Path

- **Label:** RAG · Retrieval
- **Status:** Demo offline (its API returns 503; back to "Live demo" when Seif fixes it)
- **Line:** An Elden Ring lore and guide assistant that answers only from the wiki, and says so when the wiki is silent.
- **Proof:** Type "Melania" and it still finds Malenia. I tested a neural reranker, saw it rank the wrong characters higher, and removed it. **[Number to add after Seif's eval work, with its sword]**
- **Role and stack:** Solo · FastAPI · Qdrant · Gemma · Next.js · GCP
- **Links:** Case study · [Code](https://github.com/Seif-Douida/Elden-Lore). The [Demo](https://elden-path.vercel.app) link is hidden while it's offline, and the preview frame links to the case study instead.

## Also built (private repos)

Smaller cards under the main three. The sword opens an output hosted on the site, never code.

### Waqtach

- **Label:** Backend · Real-time
- **Status:** In development · Private repo
- **Line:** A live patient queue for clinics in Algeria. Patients wait at home and get an alert when their turn is near.
- **Proof:** 125 tests, including race tests I checked fail when their lock is removed [sword: a screenshot of the test run, to add].
- **Role and stack:** Backend, with Mohamed Bouzekri on the frontend · Node.js · Express · Postgres · Web Push
- **Links:** Case study

### Jardin de Parfums

- **Label:** Client work · E-commerce
- **Status:** Live preview · Private repo
- **Line:** A French and Arabic shop for a perfume boutique in Constantine, with ordering and cash on delivery across Algeria.
- **Proof:** Delivery priced for all 69 wilayas. The server recomputes every total, so it never trusts a price sent by the browser.
- **Role and stack:** Solo, for the shop's owner · Next.js · Payload CMS · Supabase
- **Links:** Case study · [Preview](https://jardin-de-parfums.vercel.app)
