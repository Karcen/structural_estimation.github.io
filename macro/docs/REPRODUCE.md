# Reproducing the textbook

Run these commands from the repository root. The saved data and results define the printed experiments. Refreshing data defines a new analysis and requires refitting the dependent models.

## Environment and build

The numerical package uses Python 3.12. Install the locked environment with:

```sh
sh scripts/setup_env.sh
```

The book requires LuaLaTeX, latexmk and BibTeX. The readers require Pandoc; the browser checks use Playwright. Build the manuscript from `latex/main.tex` with:

```sh
.venv/bin/python scripts/build_records.py
sh scripts/build_book.sh
```

The PDF is written to `book/Structural_Estimation_in_Macroeconomics.pdf`. Each referee task is checked against the original warning list with:

```sh
.venv/bin/python scripts/referee_audit.py T9
```

The two baseline `unicode-math`/`mathtools` warnings are recorded in `audit/baseline/metrics.json`. The task audit rejects undefined references and warnings absent from that baseline.

## Numerical runs and their inputs

The original examples and the full RBC posterior are generated with:

```sh
.venv/bin/python scripts/run_examples.py
.venv/bin/python scripts/run_rbc_bayes.py
```

The referee experiments have separate entry points. Run them in this order:

```sh
.venv/bin/python scripts/run_observed_multiseries.py
.venv/bin/python scripts/render_observed_revision.py
.venv/bin/python scripts/run_recovery_study.py --benchmark
.venv/bin/python scripts/run_recovery_study.py --run all --workers 4
.venv/bin/python scripts/run_recovery_study.py --summarize
.venv/bin/python scripts/run_forecast_comparison.py
.venv/bin/python scripts/run_method_examples.py
.venv/bin/python scripts/run_bayes_filter_workshops.py
.venv/bin/python scripts/redraw_observed_gdp.py
```

`results/referee/t1/` contains information matrices, Schur-complement diagnostics, optimization starts, boundary checks, measurements and paired forecasts. `results/referee/t2/` contains every recovery sample's result, all Bayesian chains, summary statistics and forecast tests. `results/referee/t3/` contains the response-matching inputs and weak-identification simulation draws. `results/referee/t6/` contains the Gaussian-evidence calculations and every particle-filter likelihood estimate. Tables are generated from these saved outputs.

The recovery code uses the optional Numba dependency pinned in `environment/requirements.lock.txt`. Its benchmark compares the accelerated likelihood with the original implementation before the repeated studies. The MLE and Bayesian studies use 300 and 100 independent samples. Their master seed entropies are `2026111301` and `2026111302`, with replication indices as spawn keys. Each sample has separate data and estimation streams. The configuration, chain lengths, proposal distributions, stopping rules and individual statuses are stored with the run.

The original one-sample MLE uses seed `20261107`; the original Bayesian RBC sample uses `11107`. These are different observations and different computations. The legacy Python API example is:

```python
from structmacro.rbc import RBCParameters, solve, simulate
from structmacro.inference import fit_rbc

parameters = RBCParameters(rho_z=0.85, sd_z=0.007)
solution = solve(parameters)
sample = simulate(solution, periods=240, seed=20261107)
estimate = fit_rbc(sample["data"])
```

`scripts/run_method_examples.py` stores its response-matching seeds and uses `2026111303` for weak-identification draws. The primary forecast bootstrap uses `2026111303`; its sensitivity runs use distinct documented offsets. The Gaussian-evidence sample uses `2026111305`. The stochastic-volatility sample, independent particle-filter runs and variance bootstrap use `2026111306`, `2026111307` and `2026111308`. The linear particle-filter check uses `2026111310`. The corresponding JSON configuration is the authoritative record.

Changing the order or dimensions of random draws can change a sequence at a fixed seed. The code uses explicit NumPy generator objects and independent child streams. Save the realized sample, generating parameters, measurement covariance and observation definition with each estimate. Reuse the same realized observations when comparing optimizers. Reuse the same aggregate history across Krusell--Smith coefficient updates to keep the finite-simulation map fixed. Independent histories assess simulation variability.

## Data snapshots and refresh

`data/provenance.json` documents the original GDPC1 snapshot retrieved on October 2, 2026. Its raw-file SHA-256 is `98b49f0d39e65b473af31014174a64d4f886dbea0447c2b3a7cfb0a9ca6e5680`. It was reused from the supplied microeconomics reference project's record. The referee run verified that the new GDP download and the original baseline levels agree exactly.

The additional FRED snapshots and their actual retrieval times, source URLs, units, hashes and transformations appear in `data/referee/provenance.json`. The acquisition command is:

```sh
.venv/bin/python scripts/fetch_data.py --referee
```

The command refreshes GDPC1, PCECC96, HOANBS, CPIAUCSL, FEDFUNDS and GDPPOT. The quarterly panel is `data/referee/quarterly_panel.csv`. A frozen-data reproduction skips acquisition. The older single-series acquisition command is `scripts/fetch_data.py` without `--referee`.

The author-approved measurement follow-up has its own frozen plan and data directory:

```sh
.venv/bin/python scripts/fetch_measurement_data.py
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 .venv/bin/python scripts/run_measurement_reestimate.py
```

Acquisition reuses `data/measurement_followup/provenance.json` when present. An explicit `--refresh` creates new dated raw files. The panel adds CNP16OV, PCND, PCESV, GDPDEF and OUTNFB. Population uses a complete three-month arithmetic mean; the quarterly merge requires a unique, matched key for every series. The long panel and source codebook are saved alongside the wide likelihood input. The earlier GDPC1, PCECC96 and HOANBS observations are unchanged.

`audit/measurement_reestimate_plan.json` fixes the primary design, transformations, support, identification rule and forecast comparison. `results/measurement_followup/` contains all eight fits, initial optimizer results, confirmation searches, profile points, forecast arrays and paired-loss tests. The initial run is preserved in `initial_summary.json`. `audit/measurement_solver_confirmation_plan.json` records the confirmation rule after a false-success optimizer flag: three central-difference L-BFGS-B searches and a separately initialized bounded Powell search followed by polishing. Their likelihood spread must be below 0.01 and each maximum absolute projected score below 0.001. The alpha support remains unchanged. Re-running the command recomputes all fits from the same original starts. The bootstrap uses the previously documented forecast-comparison seed and sensitivity offsets.

The original first-party Python modules, scripts and tests carry `GPL-3.0-or-later` SPDX identifiers. `LICENSE-CODE` contains the full GPL text, and the wheel includes that file with the matching license expression. The license scope and package check are recorded in `audit/code_license_receipt.json`.

## Formal proofs and source correspondence

The proof project pins Lean and mathlib to 4.35.0. Prepare and check it with:

```sh
sh scripts/setup_lean.sh
.venv/bin/python scripts/check_lean.py
```

`formal/theorems.json` maps the checked statements to textbook uses. The five general contraction certificates adapt the microeconomics companion's source with hypotheses preserved. The other mapped statements cover finite probability transport, interpolation, observational equivalence, scalar Gaussian learning and labor-flow accounting. A formal check establishes its exact statement under its hypotheses. The textbook's existence arguments supply complete invariant-domain conditions; numerical tests connect the mathematical objects to the implemented operators.

The Lean version, library revision, proof audit and admitted-proof checks are recorded in `formal/` and `build/lean/verification.json`. These records describe formal verification. They do not supply data or a likelihood for an empirical application.

## Figures and validation

Quantitative figures retain their source arrays and plotting code. The requested exports are PNG, PDF and SVG. The Nature Skills source is `/Users/karcenzheng/Downloads/SKILLS/nature-skills-main/skills/nature-figure/`. Rendered text size, collisions and panel alignment are checked on the exported artifact. The copied validation utilities preserve their attribution and license in `scripts/figure_qa/ATTRIBUTION.md` and `SOURCE_LICENSE`. Single-panel figures record panel alignment as inapplicable.

The book's typography, author--year bibliography conventions and resource organization follow the supplied microeconomics companion. Local KaTeX assets retain their bundled license. Originating Pfeifer programs retain their GPL notices. The factual code-comparison audit is `audit/pfeifer_code_relationship.md`.

Run the existing numerical tests with:

```sh
.venv/bin/python -m pytest -q
```

`scripts/reproduce.py` is the dependency-ordered entry point for the original examples, formal checks, book, notebooks and readers. It accepts `--stage`. The referee commands above add the new studies; they must precede rebuilding their printed tables. Website synchronization follows the textbook revision.

## Bilingual websites

Build the English and Chinese readers and course together:

```sh
.venv/bin/python scripts/build_web.py
.venv/bin/python scripts/check_bilingual.py
.venv/bin/python scripts/check_browser.py
.venv/bin/python scripts/validate_project.py --scope current
```

The English LaTeX is the textbook source. `scripts/build_bilingual.py` assembles its Chinese reference bundle and the parallel static reader in `companion/zh/`. `web/locale/source/` records those source units; `web/locale/zh/` contains their Chinese renderings. `ui.zh.json` and `labs.zh.json` translate the shared controls and the eight additional laboratories. The shared runtime is generated in `companion/assets/locale.js`. Equation source, code, citation entries, anchors and textbook answer keys are preserved. Figure captions and alternative descriptions have Chinese text; the printed book's figure assets remain unchanged.

The main course is authored separately in the 28 bilingual JSON assets under `web/learning/lessons/`. The chapter route `#/ch/NN` opens its prediction, experiment, guided derivation, calculation and transfer task. The complete reference chapter is at `#/reader/NN`; textbook exercises remain at `#/exercises/NN`. Existing equation links continue to resolve to their textbook arguments. Edit lesson prose as continuous English and Chinese, preserving economic meaning and the shared mathematical expressions. The old reader's paragraph-placeholder order does not constrain the syntax of these new lessons.

`scripts/build_learning.py` computes the 707 chapter-experiment cases and writes `interactive_html/data/learning.json` plus its offline JavaScript bundle. The reproducible random seed is `20261114`, with chapter offsets for the normal-mean, importance-sampling and forecasting experiments. Particle cases use 100 independent replications, common particle draws across settings, and nested particle counts. The stored wage Jacobian's row zero concerns assets at date one; the plot prepends the predetermined date-zero response. The chapter-15 and chapter-16 workbenches reuse the existing RBC and NK solvers. The other blocks state their teaching-model assumptions in each lesson. These numerical activities introduce no new historical estimates.

For a lesson-only rebuild, run `.venv/bin/python scripts/build_learning.py`. Interface source is in `web/interactive/`; the full web build copies it to `interactive_html/`. Run `.venv/bin/python scripts/check_learning.py --content-only` for all 707 economic-identity checks, or omit the flag for both-language desktop/mobile learner journeys, calculation feedback, comparisons, downloads and offline checks. The existing `scripts/check_browser.py` entry point runs the reference-reader checks followed by the complete learning-course checks. Automated content checks establish object and numeric integrity; continuous language review establishes whether the prose reads coherently.

After changing English exposition, compile the book and use `scripts/build_web.py --english-only` for the source update. Run `scripts/build_bilingual.py --prepare` to refresh translation units, update their Chinese mappings, then run the full build above. Missing current translations or reordered protected placeholders stop the Chinese build. Source identities are content hashes. The bilingual check compares protected objects, numerical literals, raw quiz mathematics, anchors and links, then checks language switching, study state, search, responsive layout and offline files in a browser.

The course accepts `?lang=en` and `?lang=zh` before its hash route. A shared browser preference and matching static-reader links preserve the selected language. Both readers and the course include the requested Jiacheng Zheng credit and contact link. `audit/website_sync.json` and the bilingual validation records identify the checked bundles.

## Result records and editorial trace

The project separates model modules, source observations, numerical outputs, LaTeX exposition and learning interfaces. A result record saves the exact inputs and completed status of each dependency. A failed new calculation receives its own status; completed outputs remain linked to the configuration that produced them. Temporary run directories and immutable run identifiers are implementation choices for extensions.

The original engineering passages moved out of print are recorded verbatim in `audit/T5_migrated_passages.json`, with source locations. `audit/T5_applied_edits.json` records their replacements and the contextual review of process wording. `audit/number_trace.csv` connects added printed numbers to scripts and outputs. `audit/report_after.md` reports the referee decisions and validation results.

## Second referee revision

The boundary profiles and separate RBC relaxations use the frozen measurement panel:

```sh
env OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 .venv/bin/python scripts/run_boundary_revision.py --workers 4
```

The six-coordinate experiments save each independent dataset, posterior chains, ranks and diagnostic failures. Run the initial computations, the longer independence chains, and the random-walk confirmation of remaining failures in order. Repeat the last repair command until no diagnostic failures remain; this release required two passes. Each pass records its previous diagnostic receipt.

```sh
env OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 .venv/bin/python scripts/run_six_recovery.py --workers 4
env OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 .venv/bin/python scripts/run_six_recovery.py --repair
env OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 .venv/bin/python scripts/repair_recovery_chains.py
env OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 .venv/bin/python scripts/repair_recovery_chains.py
.venv/bin/python scripts/run_six_recovery.py --summarize
```

The first two ML recovery studies have 300 datasets each; the two Bayesian fixed-calibration studies have 100 each; prior-predictive calibration has 500. Failed ML interval checks remain in the output and the coverage denominator is explicit. Checkpoints preserve the generated observations; remove only the second-revision study folders to start a new reproduction.

The instructor PDF includes Appendix D. The student PDF omits that appendix and keeps the letter E for supplementary derivations.

```sh
bash scripts/build_book.sh both
.venv/bin/python scripts/fetch_post2020_panel.py
env OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 .venv/bin/python scripts/run_small_revision.py
```

The later holdout stops before the first unavailable native population observation. The saved manifest records the unavailable month and the exact response checksums. It preserves the raw missing value and performs no interpolation. To regenerate the added teaching figures, run `scripts/add_teaching_figures.py`; its CSV arrays and figure contracts accompany the exports.
