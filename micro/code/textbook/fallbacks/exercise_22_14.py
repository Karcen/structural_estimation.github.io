"""22.14: production-based hours, singularity and a four-observable re-fit.

Synthetic quarterly deviations replace HOANBS downloads. Linear labor production
gives n=y-a. Three observables reveal three states; hours has measurement noise.
"""
import json
from pathlib import Path
import numpy as np
from scipy.optimize import minimize

SEED = 20263219
rho = np.array([.8, .7, .5])


def observation(phi):
    controls = []
    for j, persistence in enumerate(rho):
        matrix = [[1-persistence+.125, (phi-persistence)/2], [-.1, 1-.99*persistence]]
        rhs = [2/3*(persistence-1)-.25/3, 0.] if j == 0 else ([1., 0.] if j == 1 else [-.5, 0.])
        controls.append(np.linalg.solve(matrix, rhs))
    x, inflation = np.array(controls).T
    output = x+np.array([2/3, 0., 0.])
    Z = np.vstack((output, inflation, phi*inflation+.25*output+np.array([0., 0., 1.])))
    return np.vstack((Z, output-np.array([1., 0., 0.])))


def likelihood(theta, data, hours):
    phi, policy_scale, noise = 1+np.exp(theta[0]), np.exp(theta[1]), np.exp(theta[2])
    Z = observation(phi)
    states = np.linalg.solve(Z[:3], data[:, :3].T).T
    scales = np.array([.02, .01, policy_scale])
    errors = np.vstack((states[0]*np.sqrt(1-rho**2), states[1:]-rho*states[:-1]))
    value = -.5*np.sum((errors/scales)**2)-len(data)*np.log(scales).sum()-1.5*len(data)*np.log(2*np.pi)+.5*np.log(1-rho**2).sum()-len(data)*np.linalg.slogdet(Z[:3])[1]
    if hours:
        residual = data[:, 3]-states@Z[3]
        value += -.5*np.sum((residual/noise)**2)-len(data)*np.log(noise)-.5*len(data)*np.log(2*np.pi)
    return float(value)


def main():
    rng = np.random.default_rng(SEED)
    Z = observation(1.8)
    scales = np.array([.02, .01, .01])
    state = rng.normal(size=3)*scales/np.sqrt(1-rho**2)
    observations, production_residual = [], 0.
    for period in range(120):
        state = rho*state+rng.normal(size=3)*scales
        measured = Z@state
        production_residual = max(production_residual, abs(measured[3]-measured[0]+state[0]))
        measured[3] += rng.normal()* .01
        observations.append(measured)
    data = np.array(observations)
    stationary = np.diag(scales**2/(1-rho**2))
    singular = Z@stationary@Z.T
    nonsingular = singular+np.diag([0., 0., 0., .01**2])
    fits = {}
    for hours in [False, True]:
        start = np.log([.8, .01, .01])
        dimension = 3 if hours else 2
        objective = lambda theta: -likelihood(np.r_[theta, start[2]] if dimension == 2 else theta, data, hours)
        fit = minimize(objective, start[:dimension], method='L-BFGS-B', bounds=[(-4., 1.5), (-7., -2.)]+([(-7., -2.)] if hours else []), options={'ftol': 1e-12, 'gtol': 1e-7})
        fits['four_observables' if hours else 'three_observables'] = {'raw_success': bool(fit.success), 'message': str(fit.message), 'phi_pi': float(1+np.exp(fit.x[0])), 'sigma_m': float(np.exp(fit.x[1])), 'sigma_hours': float(np.exp(fit.x[2])) if hours else None,
                                                                     'loglik': float(-fit.fun), 'gradient': fit.jac.tolist()}
    result = {'exercise': '22.14', 'seed': SEED, 'adaptation': __doc__, 'estimated_with_hours': ['phi_pi', 'sigma_m', 'sigma_hours'], 'production_residual': production_residual,
              'initial_innovation_covariance_rank_no_noise': int(np.linalg.matrix_rank(singular)), 'initial_innovation_covariance_rank_with_noise': int(np.linalg.matrix_rank(nonsingular)),
              'minimum_initial_innovation_eigenvalue_with_noise': float(np.linalg.eigvalsh(nonsingular)[0]), 'fits': fits, 'synthetic_observations': data.tolist()}
    destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_22_14.json'
    destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
    print(json.dumps({k: v for k, v in result.items() if k != 'synthetic_observations'}, indent=2))


if __name__ == '__main__':
    main()
