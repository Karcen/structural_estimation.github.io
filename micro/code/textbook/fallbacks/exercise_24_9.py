"""Exercise 24.9: actual KS forecast iteration in a declared small HA model.

Finite asset control has known centered EV tastes. Income and aggregate shocks
are independent here; this is not the original joint-employment calibration.
"""
import json
from pathlib import Path
import numpy as np
from scipy.special import logsumexp

SEED = 20263414
assets = 8*np.linspace(0., 1., 16)**2
capital_grid = np.geomspace(.05, 8., 10)
income = np.array([.5, 1.5])
productivity = np.array([.99, 1.01])
P = np.array([[.9, .1], [.1, .9]])
Pz = np.array([[.875, .125], [.125, .875]])
beta, delta, scale = .96, .025, .15


def interpolate(value, capital):
    if not capital_grid[0] <= capital <= capital_grid[-1]:
        raise RuntimeError('aggregate-capital forecast outside the household grid')
    upper = min(np.searchsorted(capital_grid, capital, side='right'), len(capital_grid)-1)
    lower = max(upper-1, 0)
    weight = (capital-capital_grid[lower])/(capital_grid[upper]-capital_grid[lower])
    return (1-weight)*value[..., lower]+weight*value[..., upper]


def policy(value, coefficients, regime, capital):
    forecast = np.exp(coefficients[regime] @ [1., np.log(capital)])
    continuation = np.einsum('ef,g,afg->ae', P, Pz[regime], interpolate(value, forecast))
    interest = productivity[regime]*capital**(-2/3)/3-delta
    wage = 2*productivity[regime]*capital**(1/3)/3
    consumption = (1+interest)*assets[:, None, None]+wage*income[None, :, None]-assets[None, None, :]
    utility = np.where(consumption > 0, -1/np.maximum(consumption, 1e-100), -np.inf)
    total = utility+beta*continuation.T[None, :, :]
    integrated = scale*logsumexp(total/scale, axis=2)
    probability = np.exp((total-integrated[:, :, None])/scale)
    return integrated, probability, consumption


def household(coefficients, value):
    for iteration in range(3000):
        new_value = np.empty_like(value)
        for regime in range(2):
            for j, capital in enumerate(capital_grid):
                new_value[:, :, regime, j] = policy(value, coefficients, regime, capital)[0]
        residual = float(np.max(np.abs(new_value-value)))
        value = new_value
        if residual < 1e-9:
            return value, residual
    raise RuntimeError('household Bellman iteration limit')


def simulate(value, coefficients, draws, burn=2000):
    mass = np.zeros((len(assets), 2))
    mass[np.argmin(abs(assets-3.))] = .5
    regime = 0
    rows, budget_error, off_grid_error = [], 0., 0.
    for period, uniform in enumerate(draws):
        capital = float(assets @ mass.sum(axis=1))
        integrated, probability, consumption = policy(value, coefficients, regime, capital)
        off_grid_error = max(off_grid_error, float(np.max(abs(integrated-interpolate(value, capital)[:, :, regime]))))
        new_mass = np.einsum('ae,aek,ef->kf', mass, probability, P)
        next_capital = float(assets @ new_mass.sum(axis=1))
        aggregate_consumption = float(np.einsum('ae,aek,aek->', mass, probability, consumption))
        budget_error = max(budget_error, abs(aggregate_consumption+next_capital-(1-delta)*capital-productivity[regime]*capital**(1/3)))
        if period >= burn:
            rows.append([regime, capital, next_capital])
        mass = new_mass
        regime = int(uniform > Pz[regime, 0])
    return np.array(rows), budget_error, off_grid_error


def regress(rows):
    coefficients, ranks = [], []
    for regime in range(2):
        sample = rows[rows[:, 0] == regime]
        design = np.column_stack((np.ones(len(sample)), np.log(sample[:, 1])))
        fitted, _, rank, _ = np.linalg.lstsq(design, np.log(sample[:, 2]), rcond=None)
        if rank != 2 or len(sample) < 50:
            raise RuntimeError('forecast regression lacks regime observations or rank')
        coefficients.append(fitted)
        ranks.append({'observations': len(sample), 'rank': int(rank)})
    return np.array(coefficients), ranks


def main():
    rng = np.random.default_rng(SEED)
    training_draws, testing_draws = rng.random(12000), rng.random(12000)
    coefficients = np.array([[.03, .97], [.03, .97]])
    value = np.zeros((len(assets), 2, 2, len(capital_grid)))
    history, failure = [], None
    try:
        for outer in range(80):
            value, bellman_error = household(coefficients, value)
            training, budget_error, interpolation_error = simulate(value, coefficients, training_draws)
            estimate, ranks = regress(training)
            difference = float(np.max(abs(estimate-coefficients)))
            history.append({'iteration': outer, 'coefficients': coefficients.tolist(), 'estimated': estimate.tolist(), 'coefficient_residual': difference, 'bellman_residual': bellman_error})
            if difference < 2e-6:
                break
            coefficients = .5*coefficients+.5*estimate
        else:
            raise RuntimeError('KS outer iteration limit')
        testing, test_budget, test_interpolation = simulate(value, coefficients, testing_draws)
        prediction = np.exp(coefficients[testing[:, 0].astype(int), 0]+coefficients[testing[:, 0].astype(int), 1]*np.log(testing[:, 1]))
        supported = np.zeros(len(testing), dtype=bool)
        support = []
        for regime in range(2):
            train = training[training[:, 0] == regime, 1]
            support.append([float(train.min()), float(train.max())])
            supported |= (testing[:, 0] == regime) & (testing[:, 1] >= train.min()) & (testing[:, 1] <= train.max())
        recursive = testing[0, 1]
        recursive_error, recursive_supported = [], []
        for regime, _, realized_next in testing:
            lower, upper = support[int(regime)]
            recursive_supported.append(lower <= recursive <= upper)
            recursive = float(np.exp(coefficients[int(regime)] @ [1., np.log(recursive)]))
            recursive_error.append(recursive-realized_next)
        actual_log = np.log(testing[:, 2])
        error = np.log(prediction)-actual_log
        diagnostics = {'heldout_rows': len(testing), 'supported_rows': int(supported.sum()), 'unsupported_rows': int((~supported).sum()),
                       'heldout_supported_log_rmse': float(np.sqrt(np.mean(error[supported]**2))) if supported.any() else None,
                       'heldout_all_log_rmse': float(np.sqrt(np.mean(error**2))), 'heldout_log_R2': float(1-np.sum(error**2)/np.sum((actual_log-actual_log.mean())**2)),
                       'recursive_K_rmse': float(np.sqrt(np.mean(np.array(recursive_error)**2))), 'recursive_unsupported_rows': int(len(testing)-sum(recursive_supported)),
                       'capital_support_by_regime': support, 'regression_ranks': ranks, 'maximum_resource_residual': max(budget_error, test_budget),
                       'maximum_off_grid_Bellman_interpolation_error': max(interpolation_error, test_interpolation)}
        diagnostics['supported_counts_by_regime'] = [int(np.sum(supported & (testing[:, 0] == regime))) for regime in range(2)]
        accepted = bool(min(diagnostics['supported_counts_by_regime']) >= 50 and diagnostics['maximum_resource_residual'] < 1e-8 and bellman_error < 1e-9 and difference < 2e-6)
    except Exception as error:
        failure, diagnostics, accepted = str(error), {}, False
    result = {'exercise': '24.9', 'seed': SEED, 'accepted_numerically': accepted, 'failure': failure,
              'adaptation': 'Endogenous continuum distribution simulation, 16 finite asset choices, 2 income states, 10 aggregate-capital points, independent income/productivity transitions, known centered EV scale .15. Both regime intercepts/slopes are estimated; no imposed aggregate AR law. Discrete-choice Bellman residual replaces the inapplicable continuous-control Euler error.',
              'training_periods_after_burn': 10000, 'heldout_periods_after_burn': 10000, 'coefficients': coefficients.tolist(), 'outer_iterations': history, 'diagnostics': diagnostics,
              'training_rows_regime_K_Knext': training.tolist() if 'training' in locals() else [], 'heldout_rows_regime_K_Knext': testing.tolist() if 'testing' in locals() else []}
    destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_24_9.json'
    destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
    print(json.dumps({k: v for k, v in result.items() if k != 'outer_iterations' and not k.endswith('K_Knext')}, indent=2))


if __name__ == '__main__':
    main()
