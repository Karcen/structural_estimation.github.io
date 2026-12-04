"""22.15: normalized Laplace evidence, exact Gaussian and importance oracles."""
import json
from pathlib import Path
import numpy as np
from scipy.optimize import minimize
from scipy.special import logsumexp
from scipy.stats import norm, multivariate_normal

SEED = 20263220
rng = np.random.default_rng(SEED)
x = rng.normal(size=50)
data = 1.2*x+rng.normal(size=50)*.5
prior_mean, prior_sd, noise = 1., 1., .5


def log_joint(theta):
    return float(norm.logpdf(data, loc=x*theta, scale=noise).sum()+norm.logpdf(theta, loc=prior_mean, scale=prior_sd))


fit = minimize(lambda theta: -log_joint(theta[0]), [0.], method='BFGS', options={'gtol': 1e-8})
mode = float(fit.x[0])
curvatures = []
for step in [1e-3, 5e-4]:
    curvatures.append(-(log_joint(mode+step)-2*log_joint(mode)+log_joint(mode-step))/step**2)
exact_precision = x@x/noise**2+1/prior_sd**2
exact_mode = (x@data/noise**2+prior_mean/prior_sd**2)/exact_precision
laplace = log_joint(mode)+.5*np.log(2*np.pi)-.5*np.log(curvatures[-1])
joint_covariance = noise**2*np.eye(len(x))+prior_sd**2*np.outer(x, x)
exact_evidence = float(multivariate_normal.logpdf(data, mean=x*prior_mean, cov=joint_covariance))
proposal_sd = np.sqrt(1.5/exact_precision)
draws = rng.normal(mode, proposal_sd, 30000)
log_weights = np.array([log_joint(theta)-norm.logpdf(theta, loc=mode, scale=proposal_sd) for theta in draws])
importance = float(logsumexp(log_weights)-np.log(len(draws)))
normalized = np.exp(log_weights-logsumexp(log_weights))
weights = np.exp(log_weights-np.max(log_weights))
log_mcse = float(np.std(weights, ddof=1)/np.sqrt(len(weights))/weights.mean())
result = {'exercise': '22.15', 'seed': SEED, 'adaptation': 'One unknown coefficient in a normalized Gaussian economic regression, proper N(1,1) prior; no DSGE marginal-likelihood claim.',
          'mode': mode, 'exact_mode': float(exact_mode), 'raw_optimizer_success': bool(fit.success), 'optimizer_message': str(fit.message), 'gradient': fit.jac.tolist(),
          'BFGS_inverse_curvature': float(fit.hess_inv[0, 0]), 'independent_curvatures': curvatures, 'exact_curvature': float(exact_precision),
          'laplace_log_evidence': float(laplace), 'exact_gaussian_log_evidence': exact_evidence, 'importance_log_evidence': importance, 'importance_log_MCSE': log_mcse,
          'importance_ESS': float(1/np.sum(normalized**2)), 'laplace_minus_exact': float(laplace-exact_evidence), 'importance_minus_exact': importance-exact_evidence,
          'synthetic_regressors': x.tolist(), 'synthetic_observations': data.tolist()}
destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_22_15.json'
destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
print(json.dumps({k: v for k, v in result.items() if not k.startswith('synthetic_')}, indent=2))
