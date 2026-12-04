"""22.11: four proper priors for an estimated NK preference coefficient.

The synthetic no-smoothing NK model fixes policy, labor curvature, persistence
and shock scales. Only gamma is unknown; it is not the archived FRED posterior.
"""
import json
from pathlib import Path
import numpy as np
from scipy.integrate import quad
from scipy.optimize import brentq, minimize_scalar
from scipy.stats import gamma as gamma_distribution

SEED = 20263216
rho = np.array([.8, .7, .5])
scales = np.array([.02, .01, .01])


def observation(curvature):
    flexible = 2/(curvature+1)
    controls = []
    for j, persistence in enumerate(rho):
        matrix = [[1-persistence+.25/curvature, (1.8-persistence)/curvature], [-.1, 1-.99*persistence]]
        rhs = [flexible*(persistence-1)-.25*flexible/curvature, 0.] if j == 0 else ([1., 0.] if j == 1 else [-1/curvature, 0.])
        controls.append(np.linalg.solve(matrix, rhs))
    x, inflation = np.array(controls).T
    output = x+np.array([flexible, 0., 0.])
    return np.vstack((output, inflation, 1.8*inflation+.25*output+np.array([0., 0., 1.])))


def likelihood(curvature, data):
    Z = observation(curvature)
    states = np.linalg.solve(Z, data.T).T
    errors = np.vstack((states[0]*np.sqrt(1-rho**2), states[1:]-rho*states[:-1]))
    return float(-.5*np.sum((errors/scales)**2)-len(data)*np.log(scales).sum()-1.5*len(data)*np.log(2*np.pi)+.5*np.log(1-rho**2).sum()-len(data)*np.linalg.slogdet(Z)[1])


def main():
    rng = np.random.default_rng(SEED)
    state = rng.normal(size=3)*scales/np.sqrt(1-rho**2)
    data = []
    for period in range(120):
        state = rho*state+rng.normal(size=3)*scales
        data.append(observation(2.)@state)
    data = np.array(data)
    results = {}
    for name, mean, standard_deviation in [('baseline', 2., 1.), ('tight', 2., .5), ('loose', 2., 2.), ('shifted', 5., 1.)]:
        prior = gamma_distribution(a=(mean/standard_deviation)**2, scale=standard_deviation**2/mean)
        density = lambda value: likelihood(value, data)+prior.logpdf(value)
        mode = minimize_scalar(lambda value: -density(value), bounds=(.05, 15.), method='bounded')
        offset = density(mode.x)
        kernel = lambda value: np.exp(density(value)-offset)
        integral, error = quad(kernel, 0., np.inf, epsabs=1e-10, epsrel=1e-9)
        posterior_mean = quad(lambda value: value*kernel(value), 0., np.inf, epsabs=1e-10)[0]/integral
        cdf = lambda value: quad(kernel, 0., value, epsabs=1e-10)[0]/integral
        interval = [brentq(lambda value: cdf(value)-probability, 1e-6, 15.) for probability in [.05, .95]]
        results[name] = {'prior_mean': mean, 'prior_sd': standard_deviation, 'posterior_mean': posterior_mean, 'credible_90': interval,
                         'posterior_mode': float(mode.x), 'mode_success': bool(mode.success), 'normalizing_integral_error': float(error/integral)}
    result = {'exercise': '22.11', 'seed': SEED, 'adaptation': __doc__, 'true_gamma': 2., 'priors': 'Normalized Gamma distributions on gamma>0 with specified mean/SD.',
              'results': results, 'synthetic_observations': data.tolist()}
    destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_22_11.json'
    destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
    print(json.dumps({k: v for k, v in result.items() if k != 'synthetic_observations'}, indent=2))


if __name__ == '__main__':
    main()
