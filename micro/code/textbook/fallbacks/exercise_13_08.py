#!/usr/bin/env python3
"""Self-contained three-state renewal model for Exercise 13.8.

Reference payoff of keeping is zero at every state; renewal pays -RC + c*x.
The increment is binary, so keeping from state 0 and renewing from state 0
have the same transition row.  The script solves the Bellman equation,
simulates one panel, estimates the transition law and (RC, c), constructs the
discount-equivalent representations, and computes a replacement-cost welfare
comparison.  No external data are used.
"""
import json
import numpy as np
from scipy.optimize import minimize
from scipy.special import logsumexp

SEED = 20262118
BETA = 0.95
Q = 0.65
STATES = 3
TRUTH = np.array([1.5, 1.0])          # replacement cost RC, renewal slope c
BUSES, PERIODS = 400, 25
RC_COUNTERFACTUAL = 1.1

P_KEEP = np.array([[1.0 - Q, Q, 0.0],
                   [0.0, 1.0 - Q, Q],
                   [0.0, 0.0, 1.0]])
P_RENEW = np.array([[1.0 - Q, Q, 0.0],
                    [1.0 - Q, Q, 0.0],
                    [1.0 - Q, Q, 0.0]])


def payoff(theta):
    rc, slope = theta
    u = np.zeros((2, STATES))
    u[1] = -rc + slope * np.arange(STATES)
    return u


def solve(u, beta, p_keep=P_KEEP, p_renew=P_RENEW, tol=1e-14):
    v = np.zeros(STATES)
    for _ in range(200000):
        values = u + beta * np.stack([p_keep @ v, p_renew @ v])
        v_new = logsumexp(values, axis=0)
        if np.max(np.abs(v_new - v)) < tol:
            v = v_new
            break
        v = v_new
    values = u + beta * np.stack([p_keep @ v, p_renew @ v])
    ccp = np.exp(values - v[None, :])
    return v, ccp


def simulate(seed=SEED):
    rng = np.random.default_rng(seed)
    _, ccp = solve(payoff(TRUTH), BETA)
    x = rng.integers(0, STATES, BUSES)
    states = np.empty((BUSES, PERIODS + 1), int)
    actions = np.empty((BUSES, PERIODS), int)
    states[:, 0] = x
    for t in range(PERIODS):
        action = (rng.random(BUSES) < ccp[1, x]).astype(int)
        increment = (rng.random(BUSES) < Q).astype(int)
        nxt = np.where(action == 1, np.minimum(increment, STATES - 1),
                       np.minimum(x + increment, STATES - 1))
        actions[:, t] = action
        states[:, t + 1] = nxt
        x = nxt
    return states, actions


def estimate_transitions(states, actions):
    counts = np.zeros((2, STATES, STATES))
    for t in range(PERIODS):
        for a in (0, 1):
            for x in range(STATES):
                row = (states[:, t] == x) & (actions[:, t] == a)
                for nxt in range(STATES):
                    counts[a, x, nxt] += np.sum(row & (states[:, t + 1] == nxt))
    estimates = np.zeros((2, STATES, STATES))
    for a in (0, 1):
        for x in range(STATES):
            total = counts[a, x].sum()
            estimates[a, x] = (counts[a, x] / total if total > 0
                               else (P_KEEP if a == 0 else P_RENEW)[x])
    return estimates, counts


def negative_log_likelihood(theta, transitions, states, actions):
    if not (0.01 < theta[0] < 20.0 and -5.0 < theta[1] < 5.0):
        return 1e12
    _, ccp = solve(payoff(theta), BETA, transitions[0], transitions[1])
    ll = 0.0
    for t in range(PERIODS):
        for x in range(STATES):
            row = states[:, t] == x
            if row.any():
                chosen = actions[row, t]
                prob = np.where(chosen == 1, ccp[1, x], ccp[0, x])
                ll += np.sum(np.log(np.clip(prob, 1e-300, None)))
    return -ll


def standard_errors(theta_hat, transitions, states, actions, step=1e-3):
    def criterion(theta):
        return negative_log_likelihood(theta, transitions, states, actions)

    hessian = np.zeros((2, 2))
    for i in range(2):
        for j in range(2):
            shifts = []
            for di, dj in ((1, 1), (1, -1), (-1, -1), (-1, 1)):
                point = theta_hat.copy()
                point[i] += di * step
                point[j] += dj * step
                shifts.append(criterion(point))
            hessian[i, j] = (shifts[0] - shifts[1] + shifts[2] - shifts[3]) / (4 * step**2)
    covariance = np.linalg.inv(hessian)
    return np.sqrt(np.diag(covariance))


states, actions = simulate()
transitions, counts = estimate_transitions(states, actions)
v_true, ccp_true = solve(payoff(TRUTH), BETA)

representation = {}
for beta_alt in (0.90, 0.95):
    v_alt = np.linalg.solve(np.eye(STATES) - beta_alt * P_KEEP,
                            -np.log(ccp_true[0]))
    utilities = np.empty((2, STATES))
    for a, transition in enumerate((P_KEEP, P_RENEW)):
        utilities[a] = (np.log(ccp_true[a]) + v_alt
                        - beta_alt * (transition @ v_alt))
    _, ccp_alt = solve(utilities, beta_alt)
    x = np.arange(STATES)
    slope, intercept = np.polyfit(x, utilities[1], 1)
    representation[f"{beta_alt:.2f}"] = dict(
        utility_renew=utilities[1].tolist(),
        max_ccp_discrepancy=float(np.max(np.abs(ccp_alt - ccp_true))),
        affine_intercept=float(intercept),
        affine_slope=float(slope),
        max_affine_deviation=float(np.max(np.abs(utilities[1] - (intercept + slope * x)))),
    )

fit = minimize(negative_log_likelihood, x0=np.array([1.0, 0.5]),
               args=(transitions, states, actions), method="Nelder-Mead",
               options=dict(xatol=1e-10, fatol=1e-12, maxiter=50000))
theta_hat = fit.x
value_hat, ccp_hat = solve(payoff(theta_hat), BETA, transitions[0], transitions[1])
values = payoff(theta_hat) + BETA * np.stack([transitions[0] @ value_hat,
                                              transitions[1] @ value_hat])
bellman_residual = float(np.max(np.abs(logsumexp(values, axis=0) - value_hat)))
se = standard_errors(theta_hat, transitions, states, actions)

policy_transition = np.vstack([ccp_true[0, x] * P_KEEP[x] + ccp_true[1, x] * P_RENEW[x]
                               for x in range(STATES)])
system = policy_transition.T - np.eye(STATES)
system[-1] = 1.0
stationary = np.linalg.solve(system, np.r_[np.zeros(STATES - 1), 1.0])
value_cf, _ = solve(payoff(np.array([RC_COUNTERFACTUAL, TRUTH[1]])), BETA)
value_change = value_cf - v_true
average_change = float(stationary @ value_change)

result = dict(
    exercise="13.8", seed=SEED, discount=BETA, increment_probability=Q,
    states=STATES, truth=TRUTH.tolist(),
    counterfactual_replacement_cost=RC_COUNTERFACTUAL,
    population_ccp=ccp_true.tolist(), population_value=v_true.tolist(),
    simulated=dict(buses=BUSES, periods=PERIODS,
                   observations=int(actions.size),
                   replacements=int(actions.sum()),
                   replacement_rate=float(actions.mean()),
                   transition_estimates=[transitions[a].tolist() for a in (0, 1)]),
    maximum_likelihood=dict(theta=theta_hat.tolist(),
                            standard_error=se.tolist(),
                            log_likelihood=float(-fit.fun),
                            bellman_residual=bellman_residual,
                            ccp=ccp_hat.tolist()),
    discount_equivalence=representation,
    stationary_distribution=stationary.tolist(),
    welfare=dict(value_change=value_change.tolist(),
                 average_value_change=average_change,
                 one_time_compensation=average_change,
                 recurring_compensation=float((1.0 - BETA) * average_change)),
)
print(json.dumps(result, sort_keys=True, allow_nan=False))
