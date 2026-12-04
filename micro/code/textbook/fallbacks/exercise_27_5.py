"""Exercise 27.5: achieved residual, iteration cap, and the contraction bound.

A two-state contraction is solved exactly and by value iteration. The runs
compare a requested tolerance that is never achieved because of the iteration
cap with a tolerant run that converges, and check the contraction inequality on
two initial functions.
"""
import json
import time
from pathlib import Path
import numpy as np

SEED = 20262701
TRANSITION = np.array([[0.80, 0.20], [0.10, 0.90]])
REWARD = np.array([1.0, 2.0])
DISCOUNT = 0.95

started = time.perf_counter()
rng = np.random.default_rng(SEED)
fixed_point = np.linalg.solve(np.eye(2) - DISCOUNT * TRANSITION, REWARD)


def bellman(value):
    return REWARD + DISCOUNT * TRANSITION @ value


def residual(value):
    return float(np.max(np.abs(bellman(value) - value)))


def value_iteration(initial, tolerance, max_iterations):
    value = np.array(initial, dtype=float).copy()
    reason = "iteration cap"
    for iteration in range(1, max_iterations + 1):
        updated = bellman(value)
        change = float(np.max(np.abs(updated - value)))
        value = updated
        if change < tolerance:
            reason = "tolerance"
            return value, iteration, reason
    return value, max_iterations, reason


runs = {}
specifications = [
    ("capped", np.zeros(2), 1e-10, 100),
    ("capped_tight_request", np.zeros(2), 1e-12, 100),
    ("converged", np.zeros(2), 1e-8, 5000),
]
for name, initial, tolerance, max_iterations in specifications:
    value, iterations, reason = value_iteration(initial, tolerance, max_iterations)
    achieved = residual(value)
    runs[name] = {
        "requested_tolerance": tolerance,
        "max_iterations": max_iterations,
        "iterations": iterations,
        "termination_reason": reason,
        "achieved_residual": achieved,
        "solution_error_vs_exact": float(np.max(np.abs(value - fixed_point))),
        "contraction_error_bound": achieved / (1.0 - DISCOUNT),
        "returned_value": value.tolist(),
    }

# Contraction check on two initial functions.
initial_a = np.zeros(2)
initial_b = rng.normal(0.0, 1.0, 2)
initial_distance = float(np.max(np.abs(initial_a - initial_b)))
value_a, value_b = initial_a.copy(), initial_b.copy()
measured_ratios, discount_bounds = [], []
for step in range(20):
    value_a, value_b = bellman(value_a), bellman(value_b)
    measured_ratios.append(float(np.max(np.abs(value_a - value_b)) / initial_distance))
    discount_bounds.append(float(DISCOUNT ** (step + 1)))

result = {
    "exercise": "27.5",
    "seed": SEED,
    "adaptation": ("Two-state deterministic contraction. The exact fixed point is a linear "
                   "solve; value iteration records the achieved residual and termination reason "
                   "rather than the requested tolerance. The random start uses the recorded seed."),
    "transition": TRANSITION.tolist(),
    "reward": REWARD.tolist(),
    "discount": DISCOUNT,
    "amplification_factor": 1.0 / (1.0 - DISCOUNT),
    "exact_fixed_point": fixed_point.tolist(),
    "runs": runs,
    "contraction_check": {
        "initial_sup_distance": initial_distance,
        "final_ratio": measured_ratios[-1],
        "discount_power_20": discount_bounds[-1],
        "maximum_ratio_over_bound": float(np.max(np.array(measured_ratios) / np.array(discount_bounds))),
        "measured_ratios": measured_ratios,
        "discount_bounds": discount_bounds,
    },
    "runtime_seconds": time.perf_counter() - started,
}
destination = Path(__file__).resolve().parents[3] / "results/exercises/exercise_27_5.json"
destination.write_text(json.dumps(result, indent=2, sort_keys=True) + "\n")
print(json.dumps(result, indent=2))
