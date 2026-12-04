"""Exercise 24.7: a self-contained finite-grid HA general equilibrium.

Known centered EV asset-choice tastes smooth the discrete control. This is a
declared teaching adaptation, not the continuous-control 500-point calibration.
"""
import json
from pathlib import Path
import numpy as np
from scipy.optimize import brentq
from scipy.special import logsumexp

SEED = 20263412
TOL = 1e-10


def equilibrium(beta=.96, gamma=2., delta=.025, n=16, maximum=8.):
    assets = maximum * np.linspace(0., 1., n) ** 2
    state_assets = np.repeat(assets, 2)
    earnings = np.tile([.5, 1.5], n)
    income_transition = np.array([[.9, .1], [.1, .9]])
    action_transition = np.array([np.kron(np.eye(n), income_transition[i % 2][None, :]) for i in range(2*n)])
    trace = []

    def household(capital):
        interest = capital ** (-2/3) / 3 - delta
        wage = 2 * capital ** (1/3) / 3
        consumption = (1 + interest) * state_assets[:, None] + wage * earnings[:, None] - assets
        feasible = consumption > 0
        safe = np.maximum(consumption, 1e-100)
        utility = np.where(feasible, safe ** (1-gamma)/(1-gamma), -np.inf)
        value = np.zeros(2*n)
        for iteration in range(3000):
            action_value = utility + beta * np.einsum('ikj,j->ik', action_transition, value)
            new_value = .15 * logsumexp(action_value/.15, axis=1)
            residual = float(np.max(np.abs(new_value-value)))
            value = new_value
            if residual < TOL:
                break
        if residual >= TOL:
            raise RuntimeError('Bellman iteration limit')
        action_value = utility + beta * np.einsum('ikj,j->ik', action_transition, value)
        probabilities = np.exp((action_value-.15*logsumexp(action_value/.15, axis=1)[:, None])/.15)
        transition = np.einsum('ik,ikj->ij', probabilities, action_transition)
        system = np.vstack((transition.T-np.eye(2*n), np.ones(2*n)))
        mass, _, rank, _ = np.linalg.lstsq(system, np.r_[np.zeros(2*n), 1.], rcond=None)
        stationary_error = float(np.max(np.abs(transition.T @ mass-mass)))
        if rank != 2*n or mass.min() < -TOL or stationary_error > TOL:
            raise RuntimeError('stationary distribution not numerically identified')
        supply = float(state_assets @ mass)
        trace.append({'K': float(capital), 'excess': supply-float(capital), 'bellman_residual': residual})
        aggregate_consumption = float(np.einsum('i,ik,ik->', mass, probabilities, consumption))
        resource_error = aggregate_consumption+float(mass @ probabilities @ assets)-(1-delta)*supply-capital**(1/3)
        return supply-capital, mass, probabilities, interest, wage, stationary_error, residual, resource_error

    grid = np.geomspace(.05, maximum, 15)
    signs = [household(k)[0] for k in grid]
    brackets = [(float(grid[i]), float(grid[i+1])) for i in range(len(grid)-1) if signs[i]*signs[i+1] < 0]
    if len(brackets) != 1:
        raise RuntimeError(f'expected one bracket, found {len(brackets)}; retain scan and inspect the design')
    capital = brentq(lambda k: household(k)[0], *brackets[0], xtol=TOL, rtol=TOL)
    excess, mass, probabilities, interest, wage, stationary_error, residual, resource_error = household(capital)
    asset_mass = mass.reshape(n, 2).sum(axis=1)
    gini = float((asset_mass[:, None]*asset_mass[None, :]*np.abs(assets[:, None]-assets)).sum()/(2*capital))
    remaining = np.maximum(0., .1-np.r_[0., np.cumsum(asset_mass[::-1])[:-1]])
    top_mass = np.minimum(asset_mass[::-1], remaining)
    top_share = float(top_mass @ assets[::-1]/capital)
    if max(abs(excess), abs(resource_error)) > 1e-8:
        raise RuntimeError('capital clearing failed')
    return {'K': capital, 'r': interest, 'w': wage, 'gini': gini, 'top_10_share': top_share,
            'current_lower_mass': float(asset_mass[0]), 'next_lower_probability': float(mass @ probabilities[:, 0]),
            'upper_mass': float(asset_mass[-1]), 'natural_bound': -wage*.5/interest,
            'capital_residual': excess, 'stationary_residual': stationary_error, 'bellman_residual': residual, 'resource_residual': resource_error,
            'beta': beta, 'gamma': gamma, 'delta': delta, 'asset_points': n, 'asset_maximum': maximum,
            'brackets': brackets, 'price_scan_and_root_trace': trace}


def main():
    cases = {'baseline': {}, 'less_patient': {'beta': .94}, 'more_patient': {'beta': .98},
             'less_curvature': {'gamma': 1.5}, 'more_curvature': {'gamma': 2.5},
             'less_depreciation': {'delta': .02}, 'more_depreciation': {'delta': .03},
             'finer_grid': {'n': 24}, 'wider_grid': {'maximum': 12.}}
    results = {}
    for name, settings in cases.items():
        try:
            results[name] = {'accepted': True, **equilibrium(**settings)}
        except Exception as error:
            results[name] = {'accepted': False, 'settings': settings, 'failure': str(error)}
    rng = np.random.default_rng(SEED)
    wealth = rng.lognormal(0., 1., 2000)
    weights = rng.uniform(.5, 1.5, 2000)
    order = np.argsort(wealth)
    wealth, weights = wealth[order], weights[order]/weights.sum()
    mean = float(weights @ wealth)
    cumulative = np.cumsum(weights*wealth)
    gini = float(1-(weights*(np.r_[0., cumulative[:-1]]+cumulative)).sum()/mean)
    remaining = np.maximum(0., .1-np.r_[0., np.cumsum(weights[::-1])[:-1]])
    top_share = float(np.minimum(weights[::-1], remaining) @ wealth[::-1]/mean)
    result = {'exercise': '24.7', 'seed': SEED, 'adaptation': 'Finite asset control, no borrowing, known centered EV taste scale 0.15; infinite horizon; actual Cobb-Douglas capital clearing. No continuous-control Euler claim. A changed finite choice grid changes the declared discrete model; the finer/wider cases are sensitivity calculations, not a certified continuous-control convergence sequence. Upper-grid mass is reported and materially affects the toy equilibrium.',
              'cases': results, 'synthetic_survey': {'label': 'independent synthetic positive wealth, not SCF or a fitted survey', 'observations': 2000, 'weighted_gini': gini, 'weighted_top_10_share': top_share}}
    destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_24_7.json'
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
    print(json.dumps({name: {k: v for k, v in row.items() if k != 'price_scan_and_root_trace'} for name, row in results.items()}, indent=2))


if __name__ == '__main__':
    main()
