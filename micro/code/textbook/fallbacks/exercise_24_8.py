"""24.8: forward distribution versus 10,000 simulated households, 1,000 periods."""
import json
from pathlib import Path
from time import perf_counter
import numpy as np
from scipy.special import logsumexp

SEED = 20263413
rng = np.random.default_rng(SEED)
assets = 8*np.linspace(0., 1., 16)**2
state_assets = np.repeat(assets, 2)
income = np.tile([.5, 1.5], len(assets))
P = np.array([[.9, .1], [.1, .9]])
action_transition = np.array([np.kron(np.eye(len(assets)), P[i % 2][None, :]) for i in range(len(state_assets))])
consumption = 1.03*state_assets[:, None]+income[:, None]-assets
utility = np.where(consumption > 0, -1/np.maximum(consumption, 1e-100), -np.inf)
value = np.zeros(len(state_assets))
for iteration in range(3000):
    total = utility+.96*np.einsum('ikj,j->ik', action_transition, value)
    new_value = .15*logsumexp(total/.15, axis=1)
    bellman_error = float(np.max(abs(new_value-value)))
    value = new_value
    if bellman_error < 1e-10:
        break
if bellman_error >= 1e-10:
    raise RuntimeError('household Bellman limit')
total = utility+.96*np.einsum('ikj,j->ik', action_transition, value)
probability = np.exp((total-.15*logsumexp(total/.15, axis=1)[:, None])/.15)
Q = np.einsum('ik,ikj->ij', probability, action_transition)
mass = np.r_[.5, .5, np.zeros(len(state_assets)-2)]
start = perf_counter()
for period in range(1000):
    mass = Q.T@mass
forward_seconds = perf_counter()-start
state = rng.integers(0, 2, 10000)
initial_empirical = np.bincount(state, minlength=len(state_assets))/len(state)
cumulative = np.cumsum(Q, axis=1)
cumulative[:, -1] = 1.
start = perf_counter()
for period in range(1000):
    state = (rng.random((len(state), 1)) > cumulative[state]).sum(axis=1)
simulation_seconds = perf_counter()-start
empirical = np.bincount(state, minlength=len(state_assets))/len(state)
forward_assets = mass.reshape(len(assets), 2).sum(axis=1)
simulated_assets = empirical.reshape(len(assets), 2).sum(axis=1)
plot_scale = 40/max(forward_assets.max(), simulated_assets.max())
plot = [f'{asset:6.2f} F '+('#'*round(plot_scale*f))+' M '+('*'*round(plot_scale*m)) for asset, f, m in zip(assets, forward_assets, simulated_assets)]
result = {'exercise': '24.8', 'seed': SEED, 'adaptation': 'Known fixed world prices r=.03,w=1; finite asset-choice logit household with beta=.96, CRRA2, centered EV scale .15. Both methods propagate the SAME endogenous policy transition and initial LAW; this exercise compares distribution methods, not GE.',
          'households': len(state), 'periods': 1000, 'bellman_residual': bellman_error, 'initial_empirical_L1': float(np.sum(abs(initial_empirical-np.r_[.5, .5, np.zeros(len(state_assets)-2)]))),
          'forward_seconds': forward_seconds, 'simulation_seconds': simulation_seconds, 'forward_stationary_residual': float(np.max(abs(Q.T@mass-mass))),
          'asset_grid': assets.tolist(), 'forward_marginal': forward_assets.tolist(), 'simulation_marginal': simulated_assets.tolist(), 'marginal_L1': float(np.sum(abs(forward_assets-simulated_assets))),
          'iid_terminal_multinomial_RMS_L2': float(np.sqrt(np.sum(forward_assets*(1-forward_assets))/len(state))), 'ascii_marginal_plot': plot}
destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_24_8.json'
destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
print(json.dumps(result, indent=2))
