"""24.11: five weighted synthetic wealth implicates and an actual household fit.

The small-open-economy closure fixes world r=.03 and wage1; overseas asset supply
is elastic. Synthetic wealth is one quarterly model bond times10,000 dollars.
This does not reproduce SCF observations or identify canonical GE parameters.
"""
import json
from pathlib import Path
import numpy as np
from scipy.special import logsumexp

SEED = 20263416
assets = -.2+8.2*np.linspace(0., 1., 20)**2
P = np.array([[.9, .1], [.1, .9]])
T = np.array([np.kron(np.eye(len(assets)), P[i % 2][None, :]) for i in range(2*len(assets))])


def household(beta, income_scale):
    earnings = np.exp(np.array([-income_scale, income_scale]))
    earnings /= earnings.mean()
    consumption = 1.03*np.repeat(assets, 2)[:, None]+np.tile(earnings, len(assets))[:, None]-assets
    utility = np.where(consumption > 0, -1/np.maximum(consumption, 1e-100), -np.inf)
    value = np.zeros(2*len(assets))
    for iteration in range(3000):
        total = utility+beta*np.einsum('ikj,j->ik', T, value)
        new_value = .08*logsumexp(total/.08, axis=1)
        error = float(np.max(abs(new_value-value)))
        value = new_value
        if error < 1e-9:
            break
    if error >= 1e-9:
        raise RuntimeError('Bellman limit')
    total = utility+beta*np.einsum('ikj,j->ik', T, value)
    probability = np.exp((total-.08*logsumexp(total/.08, axis=1)[:, None])/.08)
    Q = np.einsum('ik,ikj->ij', probability, T)
    system = np.vstack((Q.T-np.eye(len(value)), np.ones(len(value))))
    mass, _, rank, _ = np.linalg.lstsq(system, np.r_[np.zeros(len(value)), 1.], rcond=None)
    if rank != len(value) or mass.min() < -1e-9 or np.max(abs(Q.T@mass-mass)) > 1e-9:
        raise RuntimeError('stationary distribution failure')
    return mass.reshape(len(assets), 2).sum(axis=1), error


def moments(wealth, weights):
    order = np.argsort(wealth)
    wealth, weights = np.asarray(wealth)[order], np.asarray(weights)[order]
    weights = weights/weights.sum()
    mean = float(weights@wealth)
    if mean <= 0:
        raise ValueError('signed Gini/top share require positive mean wealth')
    cumulative = np.cumsum(weights*wealth)
    gini = 1-float(np.sum(weights*(np.r_[0., cumulative[:-1]]+cumulative)))/mean
    quantile = lambda p: float(wealth[min(np.searchsorted(np.cumsum(weights), p), len(wealth)-1)])
    remaining = np.maximum(0., .1-np.r_[0., np.cumsum(weights[::-1])[:-1]])
    top = float(np.minimum(weights[::-1], remaining)@wealth[::-1]/mean)
    median = quantile(.5)
    ratio = quantile(.9)/median if median > 0 else np.nan
    return np.array([mean, gini, top, ratio, weights[wealth < 0].sum()])


def main():
    rng = np.random.default_rng(SEED)
    truth, _ = household(.94, .5)
    family_assets = rng.choice(assets, size=500, p=np.maximum(truth, 0)/np.maximum(truth, 0).sum())
    weights = rng.uniform(.5, 1.5, 500)
    implicates = family_assets[None, :]+rng.normal(size=(5, 500))*.02
    observed = np.array([moments(row*10000, weights) for row in implicates])
    target = observed[:, :2].mean(axis=0)
    scaling = np.array([abs(target[0]), max(abs(target[1]), .1)])
    grid = []
    for beta in np.linspace(.90, .98, 9):
        for income_scale in np.linspace(.2, .8, 9):
            try:
                mass, error = household(beta, income_scale)
                model = moments(assets*10000, mass)
                criterion = float(np.sum(((model[:2]-target)/scaling)**2))
                grid.append({'beta': float(beta), 'sigma_e': float(income_scale), 'accepted': True, 'criterion': criterion, 'moments': [float(v) if np.isfinite(v) else None for v in model], 'P90_P50_defined': bool(np.isfinite(model[3])), 'bellman_residual': error})
            except Exception as failure:
                grid.append({'beta': float(beta), 'sigma_e': float(income_scale), 'accepted': False, 'failure': str(failure)})
    best = min((row for row in grid if row['accepted']), key=lambda row: row['criterion'])
    jacobian = []
    for direction in np.eye(2)*.001:
        plus = moments(assets*10000, household(best['beta']+direction[0], best['sigma_e']+direction[1])[0])[:2]
        minus = moments(assets*10000, household(best['beta']-direction[0], best['sigma_e']-direction[1])[0])[:2]
        jacobian.append((plus-minus)/.002/scaling)
    singular_values = np.linalg.svd(np.array(jacobian).T, compute_uv=False)
    alternatives = sorted((row for row in grid if row['accepted']), key=lambda row: row['criterion'])[:5]
    result = {'exercise': '24.11', 'seed': SEED, 'adaptation': __doc__, 'truth_beta_sigma': [.94, .5], 'moment_order': ['mean_dollars', 'signed_wealth_gini', 'top_10_share', 'P90_P50', 'negative_wealth_fraction'],
              'quantile_convention': 'Within each implicate, left inverse weighted CDF; form P90/P50 only when P50>0, then average five valid ratios. Null model ratios have nonpositive medians. Signed Gini uses positive mean; negative wealth retained.',
              'implicate_moments': observed.tolist(), 'five_implicate_average': observed.mean(axis=0).tolist(), 'best_grid_fit': best, 'local_scaled_singular_values': singular_values.tolist(), 'five_best_candidates': alternatives,
              'all_grid_candidates': grid, 'synthetic_implicates_dollars': (implicates*10000).tolist(), 'synthetic_weights': weights.tolist()}
    destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_24_11.json'
    destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
    print(json.dumps({k: v for k, v in result.items() if k not in ('all_grid_candidates', 'synthetic_implicates_dollars', 'synthetic_weights')}, indent=2))


if __name__ == '__main__':
    main()
