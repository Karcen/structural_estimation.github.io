"""Exercise 20.6: grid feasibility sets for a simulated two-firm entry game.

The simulation uses the pure-equilibrium priority selector of the chapter. Two
sample sets are computed on the same grid: the outer set defined by the
best-response count-mean inequalities, and the narrower set defined by the exact
count law within two binomial standard errors per cell.
"""
import json
import time
from pathlib import Path
import numpy as np
from scipy.stats import norm

SEED = 20262001
GAMMA_TRUE, BETA_TRUE = 0.8, 1.2
X_LEVELS = np.array([0.5, 1.0, 1.5, 2.0, 2.5, 3.0])
MARKETS = 60000
GAMMA_GRID = np.linspace(0.4, 1.2, 161)
BETA_GRID = np.linspace(0.4, 2.0, 241)
TOLERANCE_STANDARD_ERRORS = 2.0

started = time.perf_counter()
rng = np.random.default_rng(SEED)
x = rng.choice(X_LEVELS, size=MARKETS)
epsilon_1 = rng.normal(size=MARKETS)
epsilon_2 = rng.normal(size=MARKETS)
alpha = x * GAMMA_TRUE

# Pure-strategy equilibrium regions under beta > 0.
stay_out = (epsilon_1 <= -alpha) & (epsilon_2 <= -alpha)
enter_both = (epsilon_1 >= BETA_TRUE - alpha) & (epsilon_2 >= BETA_TRUE - alpha)
enter_first = (epsilon_1 >= -alpha) & (epsilon_2 <= BETA_TRUE - alpha)
enter_second = (epsilon_2 >= -alpha) & (epsilon_1 <= BETA_TRUE - alpha)
# Priority selector: (0,0), then (1,1), then (1,0), then (0,1).
count = np.where(stay_out, 0,
                 np.where(enter_both, 2,
                          np.where(enter_first | enter_second, 1, -1)))
assert count.min() >= 0, "priority selector failed to choose an equilibrium"

cells = []
for level in X_LEVELS:
    selected = x == level
    markets = int(selected.sum())
    a = norm.cdf(-level * GAMMA_TRUE)
    b_complement = norm.cdf(level * GAMMA_TRUE - BETA_TRUE)
    cells.append({
        "x": float(level),
        "markets": markets,
        "mean_count": float(count[selected].mean()),
        "freq_0": float((count[selected] == 0).mean()),
        "freq_1": float((count[selected] == 1).mean()),
        "freq_2": float((count[selected] == 2).mean()),
        "population_q0": float(a**2),
        "population_q1": float(1.0 - a**2 - b_complement**2),
        "population_q2": float(b_complement**2),
    })

G, B = np.meshgrid(GAMMA_GRID, BETA_GRID, indexing="ij")
outer = np.ones_like(G, dtype=bool)
sharp = np.ones_like(G, dtype=bool)
for cell in cells:
    level = cell["x"]
    a = norm.cdf(-level * G)
    b_complement = norm.cdf(level * G - B)
    lower = 2.0 * b_complement
    upper = 2.0 * norm.cdf(level * G)
    outer &= (cell["mean_count"] >= lower - 1e-12) & (cell["mean_count"] <= upper + 1e-12)
    q0, q2 = a**2, b_complement**2
    q1 = 1.0 - q0 - q2
    for model_probability, frequency in ((q0, cell["freq_0"]),
                                        (q1, cell["freq_1"]),
                                        (q2, cell["freq_2"])):
        standard_error = np.sqrt(max(frequency * (1.0 - frequency), 1e-12) / cell["markets"])
        sharp &= np.abs(model_probability - frequency) <= TOLERANCE_STANDARD_ERRORS * standard_error


def bounds(mask):
    gamma_index, beta_index = np.where(mask)
    if len(gamma_index) == 0:
        return None
    return {
        "gamma_min": float(GAMMA_GRID[gamma_index].min()),
        "gamma_max": float(GAMMA_GRID[gamma_index].max()),
        "beta_min": float(BETA_GRID[beta_index].min()),
        "beta_max": float(BETA_GRID[beta_index].max()),
        "grid_points": int(mask.sum()),
    }


truth_gamma_index = int(np.argmin(np.abs(GAMMA_GRID - GAMMA_TRUE)))
truth_beta_index = int(np.argmin(np.abs(BETA_GRID - BETA_TRUE)))
result = {
    "exercise": "20.6",
    "seed": SEED,
    "adaptation": ("Synthetic isolated markets with iid standard-normal payoff shocks and the "
                   "chapter's priority selector. The sharp set treats the cell frequencies as "
                   "estimates and uses a two-standard-error band; it is a numerical comparison "
                   "of the outer and exact count-law restrictions, not a confidence region."),
    "markets": MARKETS,
    "x_levels": X_LEVELS.tolist(),
    "truth": {"gamma": GAMMA_TRUE, "beta": BETA_TRUE},
    "cells": cells,
    "grid": {
        "gamma_points": len(GAMMA_GRID), "beta_points": len(BETA_GRID),
        "gamma_min": float(GAMMA_GRID.min()), "gamma_max": float(GAMMA_GRID.max()),
        "gamma_step": float(GAMMA_GRID[1] - GAMMA_GRID[0]),
        "beta_min": float(BETA_GRID.min()), "beta_max": float(BETA_GRID.max()),
        "total_grid_points": int(G.shape[0] * G.shape[1]),
    },
    "outer_count_mean_set": bounds(outer),
    "sharp_count_law_set": bounds(sharp),
    "truth_in_outer_set": bool(outer[truth_gamma_index, truth_beta_index]),
    "truth_in_sharp_set": bool(sharp[truth_gamma_index, truth_beta_index]),
    "sharp_standard_error_band": TOLERANCE_STANDARD_ERRORS,
    "runtime_seconds": time.perf_counter() - started,
}
destination = Path(__file__).resolve().parents[3] / "results/exercises/exercise_20_6.json"
destination.write_text(json.dumps(result, indent=2, sort_keys=True) + "\n")
print(json.dumps(result, indent=2))
