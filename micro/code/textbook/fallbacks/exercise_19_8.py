"""Exercise 19.8: Olley--Pakes on a simulated balanced plant panel.

Self-contained simulation of the chapter's Cobb-Douglas production function with
an AR(1) productivity process, linear investment demand and a labor rule that
carries an independent input-demand disturbance. No exit occurs, so the
unconditional AR(1) mean replaces the selected mean in the second stage.
"""
import json
import time
from pathlib import Path
import numpy as np
from scipy.optimize import brentq

SEED = 20261902
N, T = 400, 8
BETA_K_TRUE, BETA_L_TRUE = 0.30, 0.60
RHO, SIGMA_ETA = 0.70, 0.10
DELTA = 0.15
A0, A1, A2 = 0.20, 0.10, 0.30           # investment policy i = a0 + a1 k + a2 omega
L0, L1, L2 = 1.00, 0.30, 0.50           # labor rule l = l0 + l1 k + l2 omega + nu
SIGMA_NU, SIGMA_EPS = 0.15, 0.05
SEARCH_LOW, SEARCH_HIGH = 0.0, 1.0

started = time.perf_counter()
rng = np.random.default_rng(SEED)

sigma_omega = SIGMA_ETA / np.sqrt(1.0 - RHO**2)
omega = np.zeros((N, T))
k = np.zeros((N, T))
investment = np.zeros((N, T))
labor = np.zeros((N, T))
k[:, 0] = rng.normal(2.5, 0.3, N)
omega[:, 0] = rng.normal(0.0, sigma_omega, N)
for t in range(T):
    if t > 0:
        omega[:, t] = RHO * omega[:, t - 1] + rng.normal(0.0, SIGMA_ETA, N)
    investment[:, t] = A0 + A1 * k[:, t] + A2 * omega[:, t]
    labor[:, t] = L0 + L1 * k[:, t] + L2 * omega[:, t] + rng.normal(0.0, SIGMA_NU, N)
    if t < T - 1:
        k[:, t + 1] = (1.0 - DELTA) * k[:, t] + investment[:, t]
output = BETA_K_TRUE * k + BETA_L_TRUE * labor + omega + rng.normal(0.0, SIGMA_EPS, (N, T))

k_flat, l_flat, i_flat, y_flat = k.ravel(), labor.ravel(), investment.ravel(), output.ravel()

# Pooled OLS benchmark.
ols_design = np.column_stack([np.ones_like(k_flat), k_flat, l_flat])
ols_coefficients = np.linalg.lstsq(ols_design, y_flat, rcond=None)[0]

# Olley--Pakes first stage: y = beta_L l + Phi(k, i), Phi a degree-two polynomial.
control_design = np.column_stack([np.ones_like(k_flat), k_flat, i_flat,
                                  k_flat**2, k_flat * i_flat, i_flat**2])
first_stage_design = np.column_stack([l_flat, control_design])
first_stage_coefficients = np.linalg.lstsq(first_stage_design, y_flat, rcond=None)[0]
beta_l_hat = float(first_stage_coefficients[0])
phi_hat = control_design @ first_stage_coefficients[1:]

omega_candidate = np.empty((N, T))


def selected_innovation(beta_k):
    """AR(1) residual of the candidate productivity, with an intercept."""
    omega_candidate[:, :] = (phi_hat - beta_k * k_flat).reshape(N, T)
    lagged = omega_candidate[:, :-1].ravel()
    lead = omega_candidate[:, 1:].ravel()
    design = np.column_stack([np.ones_like(lagged), lagged])
    coefficients = np.linalg.lstsq(design, lead, rcond=None)[0]
    return lead - design @ coefficients


def capital_moment(beta_k):
    """Sample analogue of E[eta_it k_it] = 0 in the balanced panel."""
    innovation = selected_innovation(beta_k)
    return float(np.mean(innovation * k[:, 1:].ravel()))


grid = np.linspace(SEARCH_LOW, SEARCH_HIGH, 2001)
values = np.array([capital_moment(value) for value in grid])
roots = []
for left, right, f_left, f_right in zip(grid[:-1], grid[1:], values[:-1], values[1:]):
    if f_left == 0.0:
        roots.append(float(left))
    elif f_left * f_right < 0.0:
        roots.append(float(brentq(capital_moment, left, right, xtol=1e-14)))
beta_k_hat = roots[0] if roots else float("nan")

innovation_at_estimate = selected_innovation(beta_k_hat)
innovation_at_truth = selected_innovation(BETA_K_TRUE)

result = {
    "exercise": "19.8",
    "seed": SEED,
    "adaptation": ("Self-contained balanced panel with no exit: simultaneity is present and "
                   "the selected conditional mean is unnecessary. Investment is an exact "
                   "function of (k, omega), so the polynomial control recovers the composite "
                   "control; labor carries an independent input-demand disturbance."),
    "plants": N,
    "periods": T,
    "truth": {
        "beta_k": BETA_K_TRUE, "beta_l": BETA_L_TRUE, "rho": RHO,
        "sigma_eta": SIGMA_ETA, "delta": DELTA,
        "investment_policy": [A0, A1, A2], "labor_rule": [L0, L1, L2],
        "sigma_nu": SIGMA_NU, "sigma_epsilon": SIGMA_EPS,
    },
    "ols": {
        "constant": float(ols_coefficients[0]),
        "beta_k": float(ols_coefficients[1]),
        "beta_l": float(ols_coefficients[2]),
    },
    "first_stage": {"beta_l": beta_l_hat},
    "second_stage": {
        "beta_k": beta_k_hat,
        "roots": roots,
        "moment_at_truth": capital_moment(BETA_K_TRUE),
        "moment_at_estimate": capital_moment(beta_k_hat),
        "innovation_sd_at_estimate": float(np.std(innovation_at_estimate, ddof=1)),
        "innovation_sd_at_truth": float(np.std(innovation_at_truth, ddof=1)),
    },
    "bias": {
        "ols_beta_k": float(ols_coefficients[1] - BETA_K_TRUE),
        "ols_beta_l": float(ols_coefficients[2] - BETA_L_TRUE),
        "proxy_beta_k": beta_k_hat - BETA_K_TRUE,
        "proxy_beta_l": beta_l_hat - BETA_L_TRUE,
    },
    "support": {
        "minimum_investment": float(investment.min()),
        "zero_investment_rows": int(np.sum(investment <= 0.0)),
        "minimum_labor": float(labor.min()),
        "observations": int(N * T),
    },
    "runtime_seconds": time.perf_counter() - started,
}
destination = Path(__file__).resolve().parents[3] / "results/exercises/exercise_19_8.json"
destination.write_text(json.dumps(result, indent=2, sort_keys=True) + "\n")
print(json.dumps(result, indent=2))
