"""Exercise 19.7: stationary mass of a five-state productivity chain.

The calculation is deterministic: the recorded seed is unused because no random
draw enters the model. The transition comes from an AR(1) mapped to the nearest
grid value, and exit is probabilistic with state-specific exit probabilities.
"""
import json
import time
from pathlib import Path
import numpy as np

SEED = 20261901
omega = np.array([-2.0, -1.0, 0.0, 1.0, 2.0])
rho = 0.7
eta_support = np.array([-1.0, 0.0, 1.0])
eta_probability = np.array([0.25, 0.5, 0.25])
exit_probability = np.array([0.30, 0.15, 0.05, 0.01, 0.005])
entry_distribution = np.array([0.4, 0.3, 0.2, 0.1, 0.0])
entry_mass = 1.0

started = time.perf_counter()

# Nearest-grid AR(1) transition, with the mapped state kept inside the grid.
transition = np.zeros((len(omega), len(omega)))
for j, state in enumerate(omega):
    for eta, probability in zip(eta_support, eta_probability):
        target = min(max(rho * state + eta, omega[0]), omega[-1])
        nearest = int(np.argmin(np.abs(omega - target)))
        transition[j, nearest] += probability
assert np.max(np.abs(transition.sum(axis=1) - 1.0)) < 1e-14

# T is substochastic: row j transitions survive state j's exit event.
T = (1.0 - exit_probability)[:, None] * transition
identity = np.eye(len(omega))
mu = entry_mass * entry_distribution @ np.linalg.inv(identity - T)
balance_residual = float(np.max(np.abs(mu - (entry_mass * entry_distribution + mu @ T))))
entry_exit_gap = float(mu @ (identity - T) @ np.ones(len(omega)) - entry_mass)
survivor_weights = mu * (1.0 - exit_probability)
survivor_mass = float(survivor_weights.sum())
mean_productivity = float(mu @ omega / mu.sum())
survivor_mean = float(survivor_weights @ omega / survivor_mass)

# Counterfactual: add 0.10 to the exit probability at the two lowest states.
exit_high = exit_probability.copy()
exit_high[:2] += 0.10
T_high = (1.0 - exit_high)[:, None] * transition
mu_high = entry_mass * entry_distribution @ np.linalg.inv(identity - T_high)
survivor_weights_high = mu_high * (1.0 - exit_high)
survivor_mass_high = float(survivor_weights_high.sum())
survivor_mean_high = float(survivor_weights_high @ omega / survivor_mass_high)

result = {
    "exercise": "19.7",
    "seed": SEED,
    "adaptation": ("Deterministic five-state productivity chain; the AR(1) is mapped to the "
                   "nearest grid value and exit is probabilistic by state. No random draw is "
                   "sampled, so the seed is recorded but unused."),
    "omega_grid": omega.tolist(),
    "persistence": rho,
    "eta_support": eta_support.tolist(),
    "eta_probability": eta_probability.tolist(),
    "transition": transition.tolist(),
    "exit_probability": exit_probability.tolist(),
    "entry_distribution": entry_distribution.tolist(),
    "entry_mass": entry_mass,
    "stationary_mass_pre_exit": mu.tolist(),
    "mass_balance_residual": balance_residual,
    "entry_minus_exit_mass": entry_exit_gap,
    "total_pre_exit_mass": float(mu.sum()),
    "survivor_mass": survivor_mass,
    "mean_productivity_pre_exit": mean_productivity,
    "mean_productivity_survivors": survivor_mean,
    "high_exit_states": [int(omega[0]), int(omega[1])],
    "high_exit_increment": 0.10,
    "stationary_mass_high_exit": mu_high.tolist(),
    "survivor_mass_high_exit": survivor_mass_high,
    "mean_productivity_survivors_high_exit": survivor_mean_high,
    "survivor_mean_productivity_change": survivor_mean_high - survivor_mean,
    "runtime_seconds": time.perf_counter() - started,
}
destination = Path(__file__).resolve().parents[3] / "results/exercises/exercise_19_7.json"
destination.write_text(json.dumps(result, indent=2, sort_keys=True) + "\n")
print(json.dumps(result, indent=2))
