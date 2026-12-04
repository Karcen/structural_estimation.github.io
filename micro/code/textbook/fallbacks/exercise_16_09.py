#!/usr/bin/env python3
"""Reproduce Exercise 16.9 with the canonical Deaton implementation.

The unit of simulation is a household observed for 25 decision periods; the
retained sample has 500 households and fixed seed 20262119.  The risky baseline
uses log-income shock standard deviation 0.25.  Its riskless comparison raises
the log-income intercept by the baseline shock variance divided by two, so
analytical expected income agrees at every age.  Raw data are not used.
"""
from __future__ import annotations

import argparse
from dataclasses import replace
import importlib.util
import json
from pathlib import Path
import re
import sys

import numpy as np

ROOT = Path(__file__).resolve().parents[3]
CANONICAL = ROOT / "code/ch16/deaton.py"
SPEC = importlib.util.spec_from_file_location("structest_deaton_exercise16", CANONICAL)
deaton = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = deaton
SPEC.loader.exec_module(deaton)
DeatonModel, DeatonParameters = deaton.DeatonModel, deaton.DeatonParameters

SEED = 20262119
BASELINE = DeatonParameters(n_periods=25, n_grid=100, max_wealth=75.0,
                            n_quadrature=10, n_sims=500, interest_rate=0.05,
                            beta=0.95, sigma=0.25, theta=1.0,
                            income_const=0.75, income_age=0.04,
                            income_age_sq=0.0004, initial_wealth=(0.0, 30.0))


def make_models():
    """Keep the risky calibration fixed and match its analytical income mean."""
    risky = DeatonModel(BASELINE)
    safe = DeatonModel(replace(BASELINE, sigma=0.0,
                               income_const=BASELINE.income_const
                               + 0.5 * BASELINE.sigma**2))
    return risky, safe


def consumption(model, period, wealth):
    return np.interp(wealth, *model.policy[period])


def euler_residual(model, period, wealth):
    current = consumption(model, period, wealth)
    savings = wealth - current
    next_wealth = model.next_period_wealth(period, savings)
    next_consumption = consumption(model, period + 1, next_wealth)
    rhs = (model.params.beta * (1.0 + model.params.interest_rate)
           * (model._quad_weights @ model.marginal_utility(next_consumption)))
    lhs = model.marginal_utility(current)
    absolute = lhs - rhs
    return absolute, absolute / lhs


def mpc(model, period, wealth):
    grid, values = model.policy[period]
    index = int(np.clip(np.searchsorted(grid, wealth), 1, len(grid) - 1))
    return float((values[index] - values[index - 1])
                 / (grid[index] - grid[index - 1]))


def run_example():
    risky, safe = make_models()
    risky.solve_egm(compute_value=False)
    safe.solve_egm(compute_value=False)
    levels = (5.0, 20.0, 50.0)
    fixed = {}
    for period in (1, 10):
        low = risky.policy[period][0][1]
        wealth = np.linspace(low, 70.0, 201)
        absolute, relative = euler_residual(risky, period, wealth)
        fixed[str(period)] = dict(
            maximum_absolute=float(np.max(np.abs(absolute))),
            maximum_relative=float(np.max(np.abs(relative))),
            median_relative=float(np.median(np.abs(relative))),
            wealth_at_maximum=float(wealth[int(np.argmax(np.abs(relative)))]))
    endogenous_wealth = risky.policy[1][0][1:]
    absolute, relative = euler_residual(risky, 1, endogenous_wealth)
    endogenous = dict(maximum_absolute=float(np.max(np.abs(absolute))),
                      maximum_relative=float(np.max(np.abs(relative))))

    wealth_grid = np.linspace(0.0, 60.0, 601)
    gap = consumption(safe, 1, wealth_grid) - consumption(risky, 1, wealth_grid)
    peak = int(np.argmax(gap))
    precautionary = dict(
        maximum_gap=float(gap[peak]), wealth_at_maximum=float(wealth_grid[peak]),
        gap_at_wealth={str(w): float(consumption(safe, 1, w)
                                    - consumption(risky, 1, w)) for w in levels})
    simulation = risky.simulate(seed=SEED)
    wealth_in = simulation["wealth0"]
    p = risky.params
    return dict(
        exercise="16.9", seed=SEED,
        canonical_implementation=str(CANONICAL.relative_to(ROOT)),
        parameters=dict(beta=p.beta, interest_rate=p.interest_rate,
                        sigma=p.sigma, periods=p.n_periods, grid=p.n_grid,
                        max_wealth=p.max_wealth, quadrature=p.n_quadrature,
                        income_const=p.income_const, income_age=p.income_age,
                        income_age_squared=p.income_age_sq),
        mean_preserving_comparison=dict(
            risky_income_const=p.income_const, risky_sigma=p.sigma,
            riskless_income_const=safe.params.income_const,
            riskless_sigma=safe.params.sigma,
            intercept_increase=0.5 * p.sigma**2,
            analytical_mean="exp(income_const + age profile + sigma^2/2)"),
        constrained_threshold={str(t): float(risky.policy[t][0][1])
                               for t in (1, 10, 24)},
        consumption_period1={str(w): float(consumption(risky, 1, w))
                             for w in levels},
        saving_rate_period1={str(w): float(1.0 - consumption(risky, 1, w) / w)
                             for w in levels},
        mpc_period1={str(w): mpc(risky, 1, w) for w in levels},
        euler_endogenous_period1=endogenous, euler_fixed_wealth=fixed,
        precautionary=precautionary,
        simulation=dict(households=p.n_sims, periods=p.n_periods,
                        share_below_one=float(np.mean(np.min(wealth_in, axis=1) < 1.0)),
                        median_terminal_wealth=float(np.median(wealth_in[:, -1])),
                        mean_terminal_wealth=float(np.mean(wealth_in[:, -1])),
                        median_wealth_all_periods=float(np.median(wealth_in))))


def scientific_tex(value):
    mantissa, exponent = f"{value:.1e}".split("e")
    return rf"{mantissa}\times10^{{{int(exponent)}}}"


def reference_answer(result, language="en"):
    """Render both reference answers from the same recomputed quantities."""
    t = result["constrained_threshold"]
    c, s, m = (result[k] for k in ("consumption_period1", "saving_rate_period1", "mpc_period1"))
    e, f = result["euler_endogenous_period1"], result["euler_fixed_wealth"]
    p, sim = result["precautionary"], result["simulation"]
    absolute, relative = scientific_tex(e["maximum_absolute"]), scientific_tex(e["maximum_relative"])
    median1, median10 = (scientific_tex(f[k]["median_relative"]) for k in ("1", "10"))
    mean = result["mean_preserving_comparison"]
    if language == "zh":
        return rf"""\textbf{{Deaton 校准中的 Euler 方程与策略检查}}
(a) 第 1 期财富低于 ${t['1']:.4f}$ 时借款约束绑定，第 10 期的相应界限为 ${t['10']:.4f}$。第 1 期财富为 $5$、$20$、$50$ 时，消费分别为 ${c['5.0']:.4f}$、${c['20.0']:.4f}$、${c['50.0']:.4f}$，储蓄率分别为 ${s['5.0']:.5f}$、${s['20.0']:.5f}$、${s['50.0']:.5f}$。相应边际消费倾向为 ${m['5.0']:.6f}$、${m['20.0']:.6f}$、${m['50.0']:.6f}$。这些值在同一组插值财富点计算。

(b) 第 1 期内生网格上的最大绝对 Euler 残差为 ${absolute}$，最大相对残差为 ${relative}$：网格的构造使 \eqref{{eq:deaton-euler}} 在这些点成立至浮点精度。在从约束界限到 $70$ 的固定财富网格上，第 1 期最大绝对残差为 ${scientific_tex(f['1']['maximum_absolute'])}$，最大相对残差为 ${f['1']['maximum_relative']:.6f}$，位于财富 ${f['1']['wealth_at_maximum']:.4f}$；第 10 期相应数值为 ${scientific_tex(f['10']['maximum_absolute'])}$、${f['10']['maximum_relative']:.6f}$ 与 ${f['10']['wealth_at_maximum']:.4f}$。相对残差中位数分别为 ${median1}$ 和 ${median10}$。固定网格的残差来自内生网格点间的策略插值；在受约束分支与内部分支交界附近，插值误差尤其值得检查。

(c) 保留有风险基准 $\sigma_0=0.25$ 与 $\iota_0=0.75$。无风险比较取 $\sigma=0$，并将截距提高 $\frac{{\sigma_0^2}}{{2}}={mean['intercept_increase']:.5f}$，得到 ${mean['riskless_income_const']:.5f}$。由于 $\E[y_t]=\exp(\iota_0+\iota_1\mathrm{{age}}_t-\iota_2\mathrm{{age}}_t^2+\frac{{\sigma^2}}{{2}})$，两个模型在各年龄的解析期望收入相同。第 1 期无风险消费减去有风险消费的最大差距为 ${p['maximum_gap']:.6f}$，位于财富 ${p['wealth_at_maximum']:.1f}$；财富为 $5$、$20$ 时，差距分别为 ${p['gap_at_wealth']['5.0']:.6f}$ 和 ${p['gap_at_wealth']['20.0']:.6f}$。在低、中财富处，有风险策略消费更少；当借款约束使两者都消费当前财富时，差距消失。由于 $u'(c)=\frac{{1}}{{c}}$ 为凸函数，固定储蓄时，下一期消费的保持均值扩散提高期望边际效用，从而提高内部最优点处的储蓄激励。

(d) 使用种子 20262119，初始财富在 $[0,30]$ 上均匀分布，500 个模拟家庭中有 ${100 * sim['share_below_one']:.1f}\%$ 在某个年龄的财富低于 $1$；进入最后一期时的财富中位数为 ${sim['median_terminal_wealth']:.4f}$。这是消费前财富；终期消费后的资产为零。实现、输入和保留输出见 \hyperref[repo:ch13]{{第~13~章资源索引}}。
\par\smallskip\noindent
\hyperref[ex:ch13:09]{{返回习题~13.9（第~\pageref*{{ex:ch13:09}}~页）。}}
"""
    return rf"""(a) The borrowing constraint binds below wealth ${t['1']:.4f}$ in period 1 and below ${t['10']:.4f}$ in period 10. Period-1 consumption at wealth $5$, $20$, and $50$ is ${c['5.0']:.4f}$, ${c['20.0']:.4f}$, and ${c['50.0']:.4f}$, giving saving rates ${s['5.0']:.5f}$, ${s['20.0']:.5f}$, and ${s['50.0']:.5f}$. The corresponding marginal propensities to consume are ${m['5.0']:.6f}$, ${m['20.0']:.6f}$, and ${m['50.0']:.6f}$. These values use the same interpolated wealth points.

(b) On the period-1 endogenous grid the maximum absolute Euler residual is ${absolute}$ and the maximum relative residual is ${relative}$: the grid is constructed to satisfy \eqref{{eq:deaton-euler}} to floating-point precision at those points. On a fixed wealth grid from the constraint threshold to $70$, the period-1 maximum absolute residual is ${scientific_tex(f['1']['maximum_absolute'])}$ and the maximum relative residual is ${f['1']['maximum_relative']:.6f}$ at wealth ${f['1']['wealth_at_maximum']:.4f}$; the period-10 figures are ${scientific_tex(f['10']['maximum_absolute'])}$, ${f['10']['maximum_relative']:.6f}$, and ${f['10']['wealth_at_maximum']:.4f}$. Median relative residuals are ${median1}$ and ${median10}$. Fixed-grid residuals arise from policy interpolation between endogenous grid points; the junction between constrained and interior branches deserves particular attention.

(c) Retain the risky baseline $\sigma_0=0.25$ and $\iota_0=0.75$. For the riskless comparison set $\sigma=0$ and increase the intercept by $\frac{{\sigma_0^2}}{{2}}={mean['intercept_increase']:.5f}$ to ${mean['riskless_income_const']:.5f}$. Since $\E[y_t]=\exp(\iota_0+\iota_1\mathrm{{age}}_t-\iota_2\mathrm{{age}}_t^2+\frac{{\sigma^2}}{{2}})$, the two models have the same analytical expected income at every age. The largest riskless-minus-risky period-1 consumption gap is ${p['maximum_gap']:.6f}$ at wealth ${p['wealth_at_maximum']:.1f}$; the gaps at wealth $5$ and $20$ are ${p['gap_at_wealth']['5.0']:.6f}$ and ${p['gap_at_wealth']['20.0']:.6f}$. The risky policy consumes less at low and moderate wealth, and the gap vanishes where the borrowing constraint makes both policies consume current wealth. Because $u'(c)=\frac{{1}}{{c}}$ is convex, a mean-preserving spread in next-period consumption raises expected marginal utility at fixed saving and increases the incentive to save at an interior optimum.

(d) With seed 20262119 and initial wealth uniform on $[0,30]$, ${100 * sim['share_below_one']:.1f}\%$ of the 500 simulated households have wealth below $1$ at some age, and median wealth entering the last period is ${sim['median_terminal_wealth']:.4f}$. This is pre-consumption wealth; post-consumption terminal assets are zero. The implementation, inputs, and retained outputs are listed in the \hyperref[repo:ch13]{{Chapter~13 repository entry}}.
\par\smallskip\noindent
\hyperref[ex:ch13:09]{{Return to Exercise~13.9 (page~\pageref*{{ex:ch13:09}}).}}
"""


def write_outputs(result):
    target = ROOT / "results/exercises/exercise_16_09.json"
    target.write_text(json.dumps(result, indent=2, sort_keys=True, allow_nan=False) + "\n")
    path = ROOT / "latex/answers/ch13.tex"
    source = path.read_text()
    pattern = r"(\\begin\{referenceanswer\}\{13\.9\}\[[^\]]*\])\s*.*?(\\end\{referenceanswer\})"
    source, count = re.subn(pattern, lambda m: m[1] + "\n" + reference_answer(result) + m[2], source, flags=re.S)
    if count != 1:
        raise ValueError("Expected exactly one Exercise 13.9 reference answer")
    path.write_text(source)
    path = ROOT / "interactive_html/content/exercises/ch13.zh.json"
    content = json.loads(path.read_text())
    content["exercises"]["13.9"]["answer"] = reference_answer(result, "zh")
    path.write_text(json.dumps(content, ensure_ascii=False, indent=2) + "\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Regenerate the result and both reference answers.")
    args = parser.parse_args()
    result = run_example()
    if args.write:
        write_outputs(result)
    print(json.dumps(result, indent=2, sort_keys=True, allow_nan=False))


if __name__ == "__main__":
    main()
