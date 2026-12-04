"""Exercise 21.6: solve the two-household exchange economy and test price adjustment.

The calculation is deterministic: the recorded seed is unused because no random
draw enters. Bisection solves the good-1 market with good 2 as numeraire;
discrete tatonnement and the Scarf simplex map are evaluated at the solution.
"""
import json
import time
from pathlib import Path
import numpy as np

SEED = 20262101


def excess_demand(p1, p2=1.0):
    """Excess demand for both goods in the two-household exchange economy."""
    income_1 = 2.0 * p1 + p2
    income_2 = p1 + 2.0 * p2
    demand_1 = income_1 / (2.0 * p1) + income_2 / (3.0 * p1)
    demand_2 = income_1 / (2.0 * p2) + 2.0 * income_2 / (3.0 * p2)
    return np.array([demand_1 - 3.0, demand_2 - 3.0])


def excess_demand_1(p1):
    return float(excess_demand(p1, 1.0)[0])


def tatonnement(start, speed, tolerance=1e-12, max_iterations=100000):
    p1 = float(start)
    previous = p1
    for iteration in range(1, max_iterations + 1):
        p1 = p1 + speed * excess_demand_1(p1)
        if abs(p1 - previous) < tolerance:
            return {"converged": True, "iterations": iteration, "price": p1,
                    "abs_excess_demand": abs(excess_demand_1(p1))}
        previous = p1
    return {"converged": False, "iterations": max_iterations, "price": p1,
            "abs_excess_demand": abs(excess_demand_1(p1))}


def scarc_map(price):
    price = np.asarray(price, dtype=float)
    positive = np.maximum(0.0, price + excess_demand(price[0], price[1]))
    return positive / positive.sum()


started = time.perf_counter()

# Bisection on the good-1 market with p_2 = 1.
low, high = 0.1, 3.0
for _ in range(200):
    middle = 0.5 * (low + high)
    if excess_demand_1(middle) > 0.0:
        low = middle
    else:
        high = middle
p1_star = 0.5 * (low + high)
z_star = excess_demand(p1_star, 1.0)
walras_product = float(p1_star * z_star[0] + 1.0 * z_star[1])

# Equilibrium allocation from each household's demand.
income_1 = 2.0 * p1_star + 1.0
income_2 = p1_star + 2.0
consumption_1 = np.array([income_1 / (2.0 * p1_star), income_1 / 2.0])
consumption_2 = np.array([income_2 / (3.0 * p1_star), 2.0 * income_2 / 3.0])
allocation_error = float(np.max(np.abs(consumption_1 + consumption_2 - np.array([3.0, 3.0]))))

runs = {}
for speed in (0.05, 0.10, 0.40):
    for start in (0.5, 1.5):
        runs[f"speed_{speed}_start_{start}"] = tatonnement(start, speed)

normalized = np.array([p1_star, 1.0]) / (p1_star + 1.0)
checks = {}
for name, price in {
    "equilibrium": normalized,
    "plus_0.05": np.array([normalized[0] + 0.05, normalized[1] - 0.05]),
    "minus_0.05": np.array([normalized[0] - 0.05, normalized[1] + 0.05]),
}.items():
    mapped = scarc_map(price)
    checks[name] = {
        "normalized_price": price.tolist(),
        "map_value": mapped.tolist(),
        "max_abs_distance": float(np.max(np.abs(mapped - price))),
    }

result = {
    "exercise": "21.6",
    "seed": SEED,
    "adaptation": ("Deterministic bisection, discrete tatonnement, and Scarf simplex-map "
                   "evaluation for the two-household exchange economy of Exercise 21.2. "
                   "The seed is recorded but unused because no random draw enters."),
    "bisection": {
        "price_p1": p1_star,
        "price_ratio_p1_over_p2": p1_star,
        "excess_demand_good_1": float(z_star[0]),
        "excess_demand_good_2": float(z_star[1]),
        "max_abs_excess_demand": float(np.max(np.abs(z_star))),
        "walras_product": walras_product,
        "allocation_household_1": consumption_1.tolist(),
        "allocation_household_2": consumption_2.tolist(),
        "allocation_feasibility_error": allocation_error,
    },
    "analytic_price_p1": 0.7,
    "tatonnement": runs,
    "scarf_checks": checks,
    "runtime_seconds": time.perf_counter() - started,
}
destination = Path(__file__).resolve().parents[3] / "results/exercises/exercise_21_6.json"
destination.write_text(json.dumps(result, indent=2, sort_keys=True) + "\n")
print(json.dumps(result, indent=2))
