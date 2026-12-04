# Structural Estimation in Macroeconomics

*Identification, Computation, and Policy Analysis*

A standalone English graduate textbook and Python learning companion, developed from the supplied macroeconomics and structural-estimation courses and the cited methodological literature. The 28 chapters connect economic questions to equilibrium, measurement, identification, solution, inference, and policy experiments.

- [Read the textbook](book/Structural_Estimation_in_Macroeconomics.pdf)
- [Open the bilingual microeconomics and macroeconomics portal](index.html)
- [Open the complete English manuscript reader](companion/index.html)
- [打开完整中文教材阅读器](companion/zh/index.html)
- [Open the interactive learning course](interactive_html/index.html)
- [Read the referee revision report](audit/report_after.md)

Both websites support English and Chinese and work offline. Use the language control to open the same chapter in the other language. The course shares notes, progress, quiz responses and experiment settings across languages, and search accepts English or Chinese terms. Keep the folders together: chapter pages link to the book, figures, notebooks, Python modules, exercises, and worked answers. The interactive course uses the microeconomics companion's base, theme, and responsive styles in `interactive_html/css/`. The macroeconomics palette and activity components are defined in `interactive_html/course.css`. Both courses share typography, column widths, navigation, cards, and mobile breakpoints; the macroeconomics course keeps its teal palette.

The course has 28 independently written bilingual lessons and 28 chapter experiments with 707 Python-computed parameter settings. Each lesson asks a question, states the experiment, invites a prediction, and connects the resulting model behavior to a derivation and a calculation with feedback. Learners can pin a setting for comparison, inspect plot values with the keyboard, download the data, and record their reasoning. Predictions, calculation attempts, derivation progress and notes persist across languages. Eight additional model laboratories provide 1,232 further parameter combinations.

The chapter routes open the learning activities. Complete textbook chapters, proofs and the 224 textbook exercises remain available through the separate reader and each lesson's supporting-resource links. The lesson content is maintained in `web/learning/lessons/`; its numerical results come from `scripts/build_learning.py`.

## Research questions

What makes a macroeconomic parameter structural? Which equilibrium restrictions identify it from observed aggregates or distributions? How do approximation, measurement, and statistical uncertainty affect the policy question? The text develops these questions through growth, business cycles, monetary and fiscal policy, labor markets, household inequality, and firm dynamics.

The six parts cover:

1. Questions, measurement, and equilibrium.
2. Solving macroeconomic models.
3. Identification and statistical inference.
4. Structural macroeconomic applications.
5. Heterogeneity and distributional dynamics.
6. Sensitivity, policy assessment, and reproducibility.

## Results

The project contains 28 chapters and 224 exercises, nine executed notebooks, 21 figure triplets, 18 Lean-checked mathematical declarations, a full manuscript reader, and an interactive course. Exercise and reference-answer totals are computed from the current LaTeX source in the validation record.

The computational evidence is deliberately varied:

- The repeated recovery study uses 300 independent MLE samples of 240 quarters and 100 independent Bayesian samples of 120 quarters. Bias, RMSE, interval coverage, and failed-run counts are reported from the saved samples and chains.
- Observed multiseries estimation uses output growth, consumption growth and hours, with identification diagnostics before releasing four parameters. An additional measurement comparison examines population scaling, nondurable-plus-services consumption, and a matched-sector output–hours pair. All eight design/window estimates reach the preset capital-share upper bound. The reduced three-equation NK estimation remains a workshop because its optimization starts do not agree stably.
- Forecast comparisons use common holdout dates and paired-loss inference within each target definition. DM–HLN and block-bootstrap results support the AR mean forecast in the baseline for both aggregate GDP and GDP per person. Their extended-window squared-loss comparisons do not reject equal accuracy; the original GDP-only comparison also does not reject.
- Response matching and weak-identification inference have executed examples. The Bayesian and filtering chapters add analytic prior-width evidence and repeated fixed-sample particle likelihood calculations.
- The Aiyagari and KS laboratories report household, market, distribution, and forecasting diagnostics separately. KS prediction errors for the rule households actually use are distinguished from residuals after refitting that rule.
- Sequence-space computation differentiates the one-asset household and distribution block and closes a linear capital-market system. The HANK chapter develops the nominal, labor, and fiscal equations of a monetary model.

The [printed computational record](companion/appendices/computational-record.html) consolidates calibrations, estimates, intervals, errors, data scope, and interpretation. Source tables and arrays remain under `results/`.

## Why this matters

Equilibrium residuals assess the solved allocation, chain diagnostics assess posterior simulation, and observed responses assess the economic mechanism. The text connects each conclusion to the calculation and observations that support it.

The fiscal and Japan chapters specify the source mechanism and the Python adaptation before reporting results. The Japan chapter uses Esteban-Pretel, Meng and Tanaka (2022) as its published numerical benchmark, with the course-version difference recorded once. [Source coverage and extensions](editorial/SOURCE_MAP.md) document those correspondences.

## Methods

The LaTeX manuscript follows the supplied microeconomics volume's 155 × 235 mm layout, typography, author–year bibliography, theorem conventions, and exercise/answer navigation. All numerical routines are independent Python implementations of the stated equations. Raw observations retain source fingerprints; simulated cases retain seeds and maintained restrictions.

Verification combines analytical solutions, direct Gaussian likelihood checks, probability and first-moment conservation, equilibrium residuals, grid refinement, chain diagnostics, formal proofs, rendered-figure inspection, and browser checks. The independent technical second pass and resolved corrections are recorded in [the review receipt](audit/technical_review.json). The [referee revision report](audit/report_after.md) gives the current counts, task checks, numerical trace and author decisions. Both language versions include the revised chapters, exercise classifications and supplementary derivations. Their equations, numerical entries, source links and quiz answer keys are checked together.

The formal library verifies the mapped contraction certificates and exact accounting, probability, identification, and scalar-filtering identities under their explicit hypotheses. The textbook supplies the existence arguments and links each certificate to its numerical use.

## Work with the source

| Folder | Contents |
| --- | --- |
| `latex/` | Main manuscript, chapter sources, complete answers, appendices, bibliography, and inherited style |
| `code/structmacro/` | Growth, RBC, filtering, inference, heterogeneous households, aggregate risk, and policy laboratories |
| `notebooks/` | Nine executed, editable Python laboratories |
| `data/` | Retained raw GDP snapshot, processed series, and provenance |
| `results/` | Numerical summaries, posterior draws, matrices, source tables, figures, and run records |
| `formal/` | Lean/mathlib project and theorem-to-text mapping |
| `companion/`, `interactive_html/` | Offline reader and interactive course |
| `web/locale/` | Reviewed Chinese text, interface labels, and the offline language runtime |
| `web/interactive/` | Maintained interface source for the interactive course |
| `web/learning/lessons/` | Original English/Chinese lessons, prediction feedback and guided derivations |
| `scripts/`, `tests/` | Reproduction, builds, mathematical tests, figure QA, and browser validation |
| `editorial/`, `audit/` | Chapter plan, source coverage, figure registry, review and validation records |

Set up the pinned Python environment:

```sh
sh scripts/setup_env.sh
```

The book requires LuaLaTeX, BibTeX, MakeIndex, and TeX Gyre fonts. The reader requires Pandoc. Formal checks use Lean/mathlib 4.35.0; the tested machine used the retained toolchain cache:

```sh
sh scripts/setup_lean.sh
.venv/bin/python scripts/check_lean.py
```

Recompute the numerical examples, posteriors, book, notebooks, course, reader, and validation in dependency order:

```sh
.venv/bin/python scripts/reproduce.py
```

Individual stages are available with `--stage numerical`, `formal`, `book`, `notebooks`, `web`, or `validation`. Browser checks use installed Google Chrome; set `STRUCTMACRO_CHROME` to another compatible executable when needed.

Routine reproduction uses retained data and requires no data-service key. An optional `.venv/bin/python scripts/fetch_data.py` downloads a fresh historical revision into a new raw snapshot and updates the processed data/provenance. It changes the evidence version and must be followed by recomputation. The delivered October 2, 2026 snapshot contains revised historical observations.

To rebuild the delivery archive after all checks:

```sh
.venv/bin/python scripts/package_project.py
```

## Python code license

The original Python implementation in `code/structmacro/`, the first-party Python files directly in `scripts/`, and `tests/` is licensed under the GNU General Public License, version 3 or any later version (`GPL-3.0-or-later`). The full license is in [LICENSE-CODE](LICENSE-CODE), and covered source files carry the matching SPDX identifier.

The figure-validation utilities in `scripts/figure_qa/` retain their existing source license and attribution. Other third-party assets follow their bundled licenses. Manuscript, data and website content have their own attribution and licensing records.
