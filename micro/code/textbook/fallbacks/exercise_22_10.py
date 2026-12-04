"""22.10: estimate feedback and policy volatility, then posterior prediction.

Synthetic two-regime NK data replace historical dates. The stress regime has a
weaker determinate rule and larger policy shocks; it is not a solved ZLB model.
"""
import json
from pathlib import Path
import numpy as np
from scipy.optimize import minimize
from scipy.special import logsumexp

SEED = 20263215
rho = np.array([.8, .7, .5])


def observation(phi):
    controls = []
    for j, persistence in enumerate(rho):
        matrix = [[1-persistence+.25/2, (phi-persistence)/2], [-.1, 1-.99*persistence]]
        rhs = [2/3*(persistence-1)-.25/3, 0.] if j == 0 else ([1., 0.] if j == 1 else [-.5, 0.])
        controls.append(np.linalg.solve(matrix, rhs))
    x, inflation = np.array(controls).T
    output = x+np.array([2/3, 0., 0.])
    return np.vstack((output, inflation, phi*inflation+.25*output+np.array([0., 0., 1.])))


def likelihood(theta, data):
    phi, policy_scale = 1+np.exp(theta[0]), np.exp(theta[1])
    Z = observation(phi)
    latent = np.linalg.solve(Z, data.T).T
    scales = np.array([.02, .01, policy_scale])
    errors = np.vstack((latent[0]*np.sqrt(1-rho**2), latent[1:]-rho*latent[:-1]))
    return float(-.5*np.sum((errors/scales)**2)-len(data)*np.log(scales).sum()-1.5*len(data)*np.log(2*np.pi)+.5*np.log(1-rho**2).sum()-len(data)*np.linalg.slogdet(Z)[1])


def simulate(rng, phi, policy_scale, periods):
    scales = np.array([.02, .01, policy_scale])
    latent = rng.normal(size=3)*scales/np.sqrt(1-rho**2)
    data = []
    for period in range(periods):
        latent = rho*latent+rng.normal(size=3)*scales
        data.append(observation(phi)@latent)
    return np.array(data)


def main():
    rng = np.random.default_rng(SEED)
    state = rng.normal(size=3)*np.array([.02, .01, .01])/np.sqrt(1-rho**2)
    records = []
    for period in range(140):
        phi, policy_scale = (1.8, .01) if period < 92 else (1.2, .025)
        state = rho*state+rng.normal(size=3)*np.array([.02, .01, policy_scale])
        records.append(observation(phi)@state)
    data = np.array(records)
    baseline = data[:92]
    fits = {}
    for name, sample in [('baseline', baseline), ('extended_pooled', data)]:
        fit = minimize(lambda t: -likelihood(t, sample), [np.log(.8), np.log(.01)], method='L-BFGS-B', bounds=[(-4., 1.5), (-7., -2.)], options={'ftol': 1e-12, 'gtol': 1e-7})
        fits[name] = {'raw_success': bool(fit.success), 'message': str(fit.message), 'phi_pi': float(1+np.exp(fit.x[0])), 'sigma_m': float(np.exp(fit.x[1])), 'negative_loglik': float(fit.fun), 'gradient': fit.jac.tolist()}
    quadrature = []
    for resolution in [55, 111]:
        eta = np.linspace(-4., 1.5, resolution)
        log_scale = np.linspace(-7., -2., resolution)
        points = np.array(np.meshgrid(eta, log_scale, indexing='ij')).reshape(2, -1).T
        log_weights = np.array([likelihood(point, data) for point in points])
        edge_weights = np.ones((resolution, resolution))
        edge_weights[[0, -1]] *= .5
        edge_weights[:, [0, -1]] *= .5
        log_weights += np.log(edge_weights.ravel())
        posterior = np.exp(log_weights-logsumexp(log_weights))
        quadrature.append({'points_per_axis': resolution, 'mean_phi_sigma': (posterior @ np.column_stack((1+np.exp(points[:, 0]), np.exp(points[:, 1])))).tolist()})
    selected = rng.choice(len(points), 400, p=posterior)
    statistic = np.std(data[92:, 2], ddof=1)/np.std(data[:92, 2], ddof=1)
    replicated = []
    for index in selected:
        point = points[index]
        draw = simulate(rng, 1+np.exp(point[0]), np.exp(point[1]), len(data))
        replicated.append(np.std(draw[92:, 2], ddof=1)/np.std(draw[:92, 2], ddof=1))
    result = {'exercise': '22.10', 'seed': SEED, 'adaptation': __doc__, 'estimated_parameters': ['phi_pi', 'sigma_m'], 'fits': fits,
              'prior': 'Uniform in eta=log(phi_pi-1) on[-4,1.5] and log(sigma_m) on[-7,-2]; proper transformed-coordinate prior.',
              'posterior_grid_mean_phi_sigma': (posterior @ np.column_stack((1+np.exp(points[:, 0]), np.exp(points[:, 1])))).tolist(),
              'posterior_grid_refinement': quadrature, 'posterior_edge_mass': float(posterior.reshape(resolution, resolution)[[0, -1]].sum()+posterior.reshape(resolution, resolution)[1:-1, [0, -1]].sum()),
              'predictive_SD_ratio_observed': float(statistic), 'predictive_SD_ratios': np.array(replicated).tolist(),
              'predictive_upper_tail_fraction': float(np.mean(np.array(replicated) >= statistic)), 'synthetic_observations': data.tolist()}
    destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_22_10.json'
    destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
    print(json.dumps({k: v for k, v in result.items() if k not in ('synthetic_observations', 'predictive_SD_ratios')}, indent=2))


if __name__ == '__main__':
    main()
