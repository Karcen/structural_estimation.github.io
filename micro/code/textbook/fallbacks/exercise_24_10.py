"""Exercise 24.10: analytic fake news and nonlinear HA equilibrium comparison.

Finite asset choice with known centered EV tastes is a declared toy closure.
Finite differences are used only as an independent household-Jacobian oracle.
"""
import json
from pathlib import Path
import numpy as np
from scipy.optimize import brentq, root
from scipy.special import logsumexp

SEED = 20263415
assets = 8*np.linspace(0., 1., 16)**2
a = np.repeat(assets, 2)
earnings = np.tile([.5, 1.5], len(assets))
P = np.array([[.9, .1], [.1, .9]])
T = np.array([np.kron(np.eye(len(assets)), P[i % 2][None, :]) for i in range(len(a))])
beta, delta, scale = .96, .025, .15


def step(value, interest, wage):
    consumption = (1+interest)*a[:, None]+wage*earnings[:, None]-assets
    utility = np.where(consumption > 0, -1/np.maximum(consumption, 1e-100), -np.inf)
    total = utility+beta*np.einsum('ikj,j->ik', T, value)
    integrated = scale*logsumexp(total/scale, axis=1)
    probability = np.exp((total-integrated[:, None])/scale)
    return integrated, probability, consumption


def stationary(capital):
    interest, wage = capital**(-2/3)/3-delta, 2*capital**(1/3)/3
    value = np.zeros(len(a))
    for iteration in range(3000):
        new_value, probability, consumption = step(value, interest, wage)
        residual = float(np.max(abs(new_value-value)))
        value = new_value
        if residual < 1e-10:
            break
    if residual >= 1e-10:
        raise RuntimeError('steady-state Bellman iteration limit')
    _, probability, consumption = step(value, interest, wage)
    Q = np.einsum('ik,ikj->ij', probability, T)
    system = np.vstack((Q.T-np.eye(len(a)), np.ones(len(a))))
    mass, _, rank, _ = np.linalg.lstsq(system, np.r_[np.zeros(len(a)), 1.], rcond=None)
    if rank != len(a) or mass.min() < -1e-10 or np.max(abs(Q.T@mass-mass)) > 1e-10:
        raise RuntimeError('stationary distribution identification failed')
    return a@mass-capital, value, probability, consumption, Q, mass, residual


def fake_news(probability, consumption, Q, mass, horizon, price):
    loading = a if price == 'r' else earnings
    marginal = np.divide(1., consumption**2, out=np.zeros_like(consumption), where=consumption > 0)
    news_value = np.zeros(len(a))
    direct, distribution_news = [], []
    for lag in range(horizon):
        action_derivative = marginal*loading[:, None] if lag == 0 else beta*np.einsum('ikj,j->ik', T, news_value)
        news_value = np.sum(probability*action_derivative, axis=1)
        policy_derivative = probability*(action_derivative-news_value[:, None])/scale
        direct.append(float(mass @ ((policy_derivative*consumption).sum(axis=1)+(loading if lag == 0 else 0.))))
        distribution_news.append(np.einsum('i,ik,ikj->j', mass, policy_derivative, T))
    D = np.array(distribution_news).T
    output = np.column_stack(((probability*consumption).sum(axis=1), a))
    expectation = output.copy()
    F = np.zeros((2, horizon+1, horizon))
    F[0, 0] = direct
    for date in range(1, horizon+1):
        F[:, date] = expectation.T @ D
        expectation = Q @ expectation
    J = F.copy()
    for date in range(1, horizon+1):
        J[:, date, 1:] += J[:, date-1, :-1]
    return J, float(np.max(abs(D.sum(axis=0))))


def household_path(value, mass, interests, wages):
    policies, consumptions = [], []
    for interest, wage in zip(interests[::-1], wages[::-1]):
        value, probability, consumption = step(value, interest, wage)
        policies.append(probability)
        consumptions.append((probability*consumption).sum(axis=1))
    capitals, aggregate_consumption = [float(a@mass)], []
    for probability, consumption in zip(policies[::-1], consumptions[::-1]):
        aggregate_consumption.append(float(consumption@mass))
        mass = np.einsum('i,ik,ikj->j', mass, probability, T)
        capitals.append(float(a@mass))
    return np.array(capitals), np.array(aggregate_consumption)


def comparison(capital, state, horizon, amplitude):
    _, value, probability, consumption, Q, mass, bellman = state
    Jr, mass_r = fake_news(probability, consumption, Q, mass, horizon, 'r')
    Jw, mass_w = fake_news(probability, consumption, Q, mass, horizon, 'w')
    rK, rz = -2*capital**(-5/3)/9, capital**(-2/3)/3
    wK, wz = 2*capital**(-2/3)/9, 2*capital**(1/3)/3
    shock = np.zeros(horizon)
    shock[0] = amplitude
    matrix = np.eye(horizon)-Jr[1, :horizon]*rK-Jw[1, :horizon]*wK
    dK = np.zeros(horizon)
    dK[1:] = np.linalg.solve(matrix[1:, 1:], ((Jr[1, :horizon]*rz+Jw[1, :horizon]*wz)@shock)[1:])
    dr, dw = rK*dK+rz*shock, wK*dK+wz*shock
    full_dK = Jr[1]@dr+Jw[1]@dw
    dC = Jr[0, :horizon]@dr+Jw[0, :horizon]@dw
    baseline_C = float(mass @ (probability*consumption).sum(axis=1))
    z = 1+shock

    def residual(candidate):
        capital_path = np.r_[capital, candidate]
        if np.any(capital_path <= 0):
            return np.full(horizon-1, 1e6)
        interests = z*capital_path**(-2/3)/3-delta
        wages = 2*z*capital_path**(1/3)/3
        actual_K, _ = household_path(value.copy(), mass.copy(), interests, wages)
        return candidate-actual_K[1:horizon]

    fit = root(residual, capital+dK[1:], method='hybr', options={'xtol': 1e-9})
    capital_path = np.r_[capital, fit.x]
    actual_K, actual_C = household_path(value.copy(), mass.copy(), z*capital_path**(-2/3)/3-delta, 2*z*capital_path**(1/3)/3)
    nonlinear_residual = float(np.max(abs(residual(fit.x))))
    resource = actual_C+actual_K[1:]-(1-delta)*capital_path-z*capital_path**(1/3)
    linear_resource = dC+full_dK[1:]-(1-delta)*dK-capital**(-2/3)*dK/3-capital**(1/3)*shock
    rng = np.random.default_rng(SEED)
    column = int(rng.integers(0, horizon))
    direction = np.zeros(horizon)
    direction[column] = 1.
    rate, wage = capital**(-2/3)/3-delta, 2*capital**(1/3)/3
    oracle_errors = []
    for step_size in [1e-4, 5e-5]:
        plus = household_path(value.copy(), mass.copy(), rate+step_size*direction, np.full(horizon, wage))
        minus = household_path(value.copy(), mass.copy(), rate-step_size*direction, np.full(horizon, wage))
        oracle_errors.append(float(max(np.max(abs((plus[0]-minus[0])/(2*step_size)-Jr[1, :, column])), np.max(abs((plus[1]-minus[1])/(2*step_size)-Jr[0, :horizon, column])))))
    return {'horizon': horizon, 'shock_fraction': amplitude, 'optimizer_success': bool(fit.success), 'optimizer_message': str(fit.message),
            'accepted_numerically': bool(nonlinear_residual < 1e-8 and np.max(abs(resource)) < 1e-8),
            'capital_market_residual': nonlinear_residual, 'resource_residual': float(np.max(abs(resource))), 'linear_resource_residual': float(np.max(abs(linear_resource))),
            'news_mass_residual': max(mass_r, mass_w), 'bellman_residual': bellman,
            'finite_difference_oracle_column': column, 'finite_difference_oracle_errors': oracle_errors,
            'consumption_linearization_error_max': float(np.max(abs(actual_C-baseline_C-dC))), 'terminal_K_gap': float(actual_K[-1]-capital),
            'linear_consumption_response': dC.tolist(), 'nonlinear_consumption_response': (actual_C-baseline_C).tolist(),
            'linear_capital_response': full_dK.tolist(), 'nonlinear_capital_response': (actual_K-capital).tolist()}


def main():
    capital = brentq(lambda k: stationary(k)[0], 4., 8., xtol=1e-10)
    state = stationary(capital)
    runs = [comparison(capital, state, horizon, amplitude) for horizon, amplitude in [(100, .01), (100, .005), (200, .01)]]
    result = {'exercise': '24.10', 'seed': SEED, 'steady_K': capital, 'steady_capital_residual': float(state[0]),
              'adaptation': 'Finite asset choice with known centered EV scale .15; no borrowing, two persistent incomes, Cobb-Douglas production. Analytical backward policy news, distribution news, expectation vectors and diagonal accumulation construct J. Both endogenous prices and resource clearing enter GE. Nonlinear counterpart is the matched anticipated perfect-foresight HA path, not the original stochastic KS calibration. K0 is predetermined; KH is implied; terminal household value is steady-state and horizon sensitivity is reported.',
              'runs': runs, 'horizon_first_50_C_difference': float(np.max(abs(np.array(runs[0]['linear_consumption_response'])[:50]-np.array(runs[2]['linear_consumption_response'])[:50])))}
    destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_24_10.json'
    destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
    print(json.dumps({**result, 'runs': [{k: v for k, v in row.items() if not k.endswith('_response')} for row in runs]}, indent=2))


if __name__ == '__main__':
    main()
