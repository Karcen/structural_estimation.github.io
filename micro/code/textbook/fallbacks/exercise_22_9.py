"""22.9: solved RBC/NK toy equilibria and an independent Gaussian likelihood.

RBC labor is fixed. NK has no rate smoothing and has technology, demand and
monetary innovations. These self-contained calibrations are not the archived fits.
"""
import json
from pathlib import Path
import numpy as np
from scipy.optimize import root
from scipy.stats import multivariate_normal

SEED = 20263214
rng = np.random.default_rng(SEED)
alpha, beta, delta, government, curvature = .33, .99, .025, .2, 2.
KY = alpha/(1/beta-1+delta)
CY = 1-delta*KY-government
rho_a, rho_g = .97, .989
loading = np.array([1-delta+alpha/KY, 1/KY, -government/KY])
consumption_loading = -CY/KY
euler_loading = beta*(1/beta-1+delta)/curvature


def rbc_residual(coefficient):
    transition_row = loading+consumption_loading*coefficient
    difference = coefficient[0]-euler_loading*(alpha-1)
    return difference*transition_row-coefficient*np.array([1., 1-rho_a, 1-rho_g])-np.array([0., euler_loading*rho_a, 0.])


fit = root(rbc_residual, [.5, .5, -.2])
capital_row = loading+consumption_loading*fit.x
transition = np.array([capital_row, [0., rho_a, 0.], [0., 0., rho_g]])
stable = bool(np.max(abs(np.linalg.eigvals(transition))) < 1)
rbc_irfs = []
for shock in [1, 2]:
    state = np.eye(3)[shock]
    responses = []
    for period in range(20):
        output = alpha*state[0]+state[1]
        consumption = float(fit.x@state)
        investment = (output-CY*consumption-government*state[2])/(delta*KY)
        responses.append([output, consumption, investment, state[0]])
        state = transition@state
    rbc_irfs.append(responses)

gamma, kappa, feedback, output_feedback = 2., .1, 1.8, .25
rho = np.array([.8, .7, .5])
shock_scale = np.array([.02, .01, .01])
flexible_output = 2/(gamma+1)
controls = np.zeros((2, 3))
for j, persistence in enumerate(rho):
    matrix = np.array([[1-persistence+output_feedback/gamma, (feedback-persistence)/gamma], [-kappa, 1-beta*persistence]])
    rhs = [flexible_output*(persistence-1)-output_feedback*flexible_output/gamma, 0.] if j == 0 else ([1., 0.] if j == 1 else [-1/gamma, 0.])
    controls[:, j] = np.linalg.solve(matrix, rhs)
output_row = controls[0]+np.array([flexible_output, 0., 0.])
Z = np.vstack((output_row, controls[1], feedback*controls[1]+output_feedback*output_row+np.array([0., 0., 1.])))
state = rng.normal(size=3)*shock_scale/np.sqrt(1-rho**2)
states = [state.copy()]
for period in range(23):
    state = rho*state+rng.normal(size=3)*shock_scale
    states.append(state.copy())
observations = np.array(states)@Z.T
innovation_variance = shock_scale**2
covariance = np.diag(innovation_variance/(1-rho**2))
mean = np.zeros(3)
kalman = 0.
for observation in observations:
    F = Z@covariance@Z.T
    error = observation-Z@mean
    kalman += multivariate_normal.logpdf(error, cov=F)
    gain = np.linalg.solve(F, Z@covariance).T
    mean += gain@error
    covariance -= gain@Z@covariance
    mean = rho*mean
    covariance = rho[:, None]*covariance*rho[None, :]+np.diag(innovation_variance)
joint = np.block([[Z@np.diag(innovation_variance/(1-rho**2)*rho**abs(t-s))@Z.T for s in range(24)] for t in range(24)])
gaussian = float(multivariate_normal.logpdf(observations.ravel(), cov=joint))
expectation = controls*rho
is_error = controls[0]-expectation[0]+(Z[2]-expectation[1])/gamma-np.array([flexible_output*(rho[0]-1), 1., 0.])
phillips_error = controls[1]-beta*expectation[1]-kappa*controls[0]
result = {'exercise': '22.9', 'seed': SEED, 'adaptation': __doc__, 'rbc_root_success': bool(fit.success), 'rbc_stable': stable,
          'rbc_residual': float(np.max(abs(rbc_residual(fit.x)))), 'rbc_consumption_coefficients': fit.x.tolist(), 'rbc_IRFs_y_c_i_k': rbc_irfs,
          'nk_equilibrium_residual': float(max(np.max(abs(is_error)), np.max(abs(phillips_error)))), 'nk_observation_rank': int(np.linalg.matrix_rank(Z)),
          'kalman_loglik': float(kalman), 'joint_gaussian_loglik': gaussian, 'likelihood_difference': float(kalman-gaussian), 'synthetic_observations': observations.tolist()}
destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_22_9.json'
destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
print(json.dumps({k: v for k, v in result.items() if k not in ('rbc_IRFs_y_c_i_k', 'synthetic_observations')}, indent=2))
