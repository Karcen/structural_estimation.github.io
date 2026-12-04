# Structural Estimation in Microeconomics

*Identification, Computation, and Counterfactual Analysis*

Chief editor: Ning Zhang  
Associate editors: Jiacheng Zheng and Xiangcai Meng

[Chinese guide](README_ZH.md)

A graduate textbook and companion learning project connecting economic questions to identification, estimation, computation, and policy counterfactuals. The 24 chapters include derivations, worked examples, exercises with reference answers, Python implementations, and notebooks. Readers should have prior coursework in microeconomics, basic econometrics, probability, calculus, linear algebra, and introductory Python.

## Read and study

- [English textbook PDF](book/Structural_Estimation_in_Microeconomics.pdf)
- [Full English manuscript reader](companion/index.html), with English and Chinese navigation
- [English and Chinese interactive course](interactive_html/index.html)

The PDF and manuscript reader contain the English textbook. The interactive course provides lessons in both languages. Both websites open locally and work offline; keep the project folders together so figures, notebook downloads, and code links remain available.

Chapters 1–17 form the microeconomics core, from travel choice and market models to dynamic decisions, firm dynamics, and dynamic games. Chapters 18–21 provide an optional bridge to aggregate methods. Chapters 22–24 cover differentiation, surrogate models, and reproducible research. Reference-answer links include printed page numbers for readers using the PDF or a paper copy.

## Project layout

| Directory | Contents |
| --- | --- |
| `book/` | Compiled textbook and cover exports |
| `latex/` | Manuscript entry point, chapter folders, bibliography, and editable figure sources |
| `results/` | Retained numerical results, tables, exported figures, and run provenance |
| `code/`, `notebooks/` | Model implementations, examples, and chapter notebooks |
| `data/` | Raw inputs, processed teaching extracts, and provenance records |
| `companion/`, `interactive_html/` | Manuscript reader, bilingual course, and resource index |
| `formal/` | Lean proofs and their mapping to textbook results |
| `environment/` | Python and browser dependencies, version records, and package lockfile |
| `scripts/`, `tests/`, `editorial/` | Build tools, tests, and content registries |
| `build/` | Generated logs, validation records, and executed notebook copies |

The editable resource index is `companion/repository_index.yaml`. Publication figures are registered in `editorial/figure_registry.csv` and have PDF, PNG, and SVG exports.

## Build the textbook and reader

Run commands from the project root. The recorded Python environment uses Python 3.12; tested versions are listed in `environment/requirements-validated.txt`. Book compilation requires LuaLaTeX, BibTeX, the `lettrine` package, and TeX Gyre fonts.

```sh
PYTHON=python3.12 sh scripts/setup_env.sh
.venv/bin/python scripts/sync_companion.py
.venv/bin/python scripts/generate_repository_index.py
sh scripts/build_book.sh
.venv/bin/python scripts/build_revision_companion.py --aux build/book/main.aux
.venv/bin/python scripts/build_course_exercises.py
```

References use natbib and BibTeX with the bundled `latex/structest-authoryear.bst` style: the leading author's surname comes first, followed by the year in parentheses; entries are alphabetized with hanging indents. Use `\citet{Rust1987}` for “Rust (1987)” and `\citep{Rust1987}` for “(Rust, 1987)”. Bibliographic records remain in the two `.bib` files under `latex/backmatter/` and `latex/shared/`.

The PDF is written to `book/Structural_Estimation_in_Microeconomics.pdf`. The reader build refreshes printed references from the compiled book. Course lessons are authored under `interactive_html/data/`; synchronized exercises use the English LaTeX source and Chinese translations under `interactive_html/content/exercises/`.

To rerun the bundled numerical examples and notebooks and regenerate figures, the book, and website resources:

```sh
.venv/bin/python scripts/reproduce.py
```

Full reproduction also requires Poppler and the browser dependencies below. Evidence labels in the book distinguish historical records, observed teaching extracts, simulated data, and analytical diagrams.


To rebuild the cover after a book build, supply the printer's paper thickness and binding allowance:

```sh
.venv/bin/python scripts/build_cover.py --paper-thickness-um 100 --binding-allowance-mm 0 --bleed-mm 3
```

The values above are provisional. The script reads the installed PDF, counts physical leaves and writes the cover under `book/cover/`; it rejects an interior page size that differs from 155 × 235 mm.

## Checks and formal proofs

Browser checks use Node.js 20 or later, [Playwright](https://playwright.dev/docs/library), and an installed Chrome or Chromium browser. Dependencies are pinned in `environment/package-lock.json`:

```sh
npm ci --prefix environment --ignore-scripts --include=dev
.venv/bin/python scripts/validate_repo.py
```

Set `CHROME` to the browser executable when using a location other than the default macOS Chrome path. Validation covers Python tests, website content and mathematics, exercises, interactive controls, links, and offline rendering. Results are written under `build/validation/`.

The Chapter 11 flagship notebook validates the retained 999-resample run, reconstructs its summaries, and refits the baseline and first resample. Its registered batch entry point performs all 999 fresh fits. Retained source snapshots and execution hashes are stored under `results/provenance/`.

The Lean project checks 22 theorems and supporting lemmas for Chapter 10's finite-state logit Bellman operator and the corresponding Appendix B error bounds. Coverage includes contraction, fixed-point existence and uniqueness, value-iteration convergence, residual bounds, and stopping certificates over exact real numbers.

```sh
sh scripts/setup_lean.sh
sh scripts/check_lean.sh
```

Lean and mathlib are pinned to 4.35.0. Automatic toolchain installation supports Apple Silicon macOS; on other platforms, install that Lean version and set `STRUCTEST_LEAN_BIN` to its `bin` directory. `formal/theorems.json` records the assumptions and textbook mapping. The check rebuilds the library, rejects admitted proofs and custom axioms, and writes `build/lean/verification.json`.

<a id="whats-new"></a>

## What's New

Detailed revision notes are in [What's New (Chinese)](WHATS_NEW.md).

- **Revision summary:** The book was reorganized into 24 chapters across seven parts (consolidating former Chapters 10+13, 11+14, and 12+15 and ordering dynamic firms, games, general equilibrium, filtering, and DSGE systematically). All 24 chapter-opening drop caps, exercises, answers, citations, and code links are synchronized.
- **Must Fix, corrected:** Quiz feedback and playground widgets typeset mathematics with KaTeX across prose, readouts, controls, and policy environments. New bilingual sidebar links open chapter Python/notebook resources, Lean sources, the manuscript reader, the PDF, credits, and the top of the page.
- **Must Fix, corrected:** Chapter 17 removes the unconditional claim that selection-rule misspecification makes an estimator inconsistent; its effect depends on observable probabilities and inferential target.
- **Should Fix, corrected:** Chapters 19, 22, and 23 clarify the symmetric-proposal condition in the displayed PMMH ratio, limited-memory BFGS updates, derivative solve counts, hypothetical HMC budgets, expected improvement, and surrogate-error bounds.
- The reader and bilingual course explanations are synchronized with the 24-chapter layout, and cover PDF/PNG/SVG exports reflect the current interior page count. Chapters 18–21 retain their optional aggregate-method bridge role.

## Validation Status

The revised 24-chapter manuscript builds cleanly with LuaLaTeX and BibTeX at 155 × 235 mm with zero undefined references, zero undefined citations, and zero overfull boxes. All Python tests (`pytest tests/python/`), website content and Playwright browser gates (`interactive_html/tools/` and `companion/check.mjs`), and Lean 4 formal proofs (`formal/`) are verified directly against the current files.

## Remaining Issues

- **Must Fix before public distribution:** confirm the Rust extract and originating lecture/quotation permissions, manuscript/code licenses, editorial consent and the selected publisher's disclosure requirements. The current neutral cover needs no publisher-logo authorization.
- **Should Fix before printing:** confirm paper caliper, binding allowance and bleed. The provisional 40.7 mm spine uses 407 leaves at 100 μm, zero allowance and 3 mm bleed; ISBN/barcode details are still needed.

## Attribution and permissions

The retained Rust teaching materials credit Fedor Iskhakov, Bertel Schjerning, and John Rust's August 2021 [MATLAB Zurcher course code](https://github.com/bschjerning/dp_ucph/tree/main/2_dynamic_discrete_choice/zurcher_matlab). Dataset records and the textbook's credits provide source-specific attribution.

This edition is a course draft. Redistribution terms for the manuscript, code, originating lecture materials, Partridge quotation and Rust extract remain to be confirmed. [Federal Reserve Board materials](https://www.federalreserve.gov/disclaimer.htm) carry a public-domain default unless otherwise indicated; preserve SCF attribution and check item-specific exceptions before release. Included source licenses retain their stated scope and conditions.
