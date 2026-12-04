"""Regression tests for Chapter 11. All observations are SIMULATED DATA."""
import sys
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "code/ch11"))
from auction import (
    equilibrium_bid_uniform,
    analytic_bid_cdf_density_uniform,
    gpv_inverse,
    kernel_gpv_pseudovalues,
    simulate_uniform_auctions,
    reserve_outcomes_uniform,
)


def test_equilibrium_bids_monotone_and_shaded():
    v = np.linspace(0.01, 1.0, 500)
    for n in (2, 4, 8):
        b = equilibrium_bid_uniform(v, n)
        assert np.all(np.diff(b) > 0)
        assert np.all(b < v + 1e-14)
        assert np.max(np.abs(b / v - (n - 1) / n)) < 1e-13


def test_analytic_gpv_recovers_values():
    n = 5
    v = np.linspace(0.02, 0.98, 400)
    b = equilibrium_bid_uniform(v, n)
    G, g = analytic_bid_cdf_density_uniform(b, n)
    vhat = gpv_inverse(b, G, g, n)
    assert np.max(np.abs(vhat - v)) < 2e-14


def test_kernel_gpv_reasonable_interior_accuracy():
    n = 4
    values, bids = simulate_uniform_auctions(2500, n, seed=1101)
    sample = bids.reshape(-1)
    # deterministic interior grid avoids boundary bias by design
    idx = np.argsort(sample)
    eval_b = sample[idx[int(0.15*len(idx)):int(0.85*len(idx)):20]]
    true_v = n / (n - 1) * eval_b
    bandwidth = 1.06 * sample.std(ddof=1) * sample.size ** (-1/5)
    vhat = kernel_gpv_pseudovalues(eval_b, sample, n, bandwidth)
    mae = np.mean(np.abs(vhat - true_v))
    assert mae < 0.035
    assert np.corrcoef(vhat, true_v)[0,1] > 0.995


def test_bidder_count_changes_shading_not_values():
    v = np.linspace(0.1, 0.95, 300)
    b2 = equilibrium_bid_uniform(v, 2)
    b8 = equilibrium_bid_uniform(v, 8)
    assert np.all(b8 > b2)
    for b, n in ((b2, 2), (b8, 8)):
        G, g = analytic_bid_cdf_density_uniform(b, n)
        vhat = gpv_inverse(b, G, g, n)
        assert np.max(np.abs(vhat-v)) < 2e-14


def test_reserve_changes_sale_probability_and_unconditional_revenue():
    n = 4
    values, _ = simulate_uniform_auctions(120000, n, seed=777)
    sale0, pay0, _ = reserve_outcomes_uniform(values, n, 0.0)
    r = 0.45
    sale1, pay1, _ = reserve_outcomes_uniform(values, n, r)
    assert sale0.mean() == 1.0
    assert abs(sale1.mean() - (1-r**n)) < 0.003
    assert np.all(pay1[sale1] >= r - 1e-12)
    # A moderate reserve raises expected revenue relative to zero for U[0,1].
    assert pay1.mean() > pay0.mean()


if __name__ == "__main__":
    tests = [
        test_equilibrium_bids_monotone_and_shaded,
        test_analytic_gpv_recovers_values,
        test_kernel_gpv_reasonable_interior_accuracy,
        test_bidder_count_changes_shading_not_values,
        test_reserve_changes_sale_probability_and_unconditional_revenue,
    ]
    for fn in tests:
        fn(); print(f"PASS {fn.__name__}")
