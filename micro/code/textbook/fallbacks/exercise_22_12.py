"""22.12: fixed versus burn-in-adaptive Metropolis on a regression posterior."""
import json
from pathlib import Path
from time import perf_counter
import numpy as np

SEED = 20263217
rng = np.random.default_rng(SEED)
regressor = rng.normal(size=80)
design = np.column_stack((regressor, regressor+.1*rng.normal(size=80)))
data = design@np.array([1., -1.])+rng.normal(size=80)*.5
covariance = np.linalg.inv(design.T@design/.25+np.eye(2))
mean = covariance@design.T@data/.25
precision = np.linalg.inv(covariance)


def effective_size(values):
    centered = values-values.mean()
    correlation = np.correlate(centered, centered, mode='full')[len(values)-1:]/(len(values)*np.var(values))
    pairs = correlation[1:1000:2]+correlation[2:1001:2]
    stop = np.where(pairs <= 0)[0]
    length = int(stop[0]) if len(stop) else len(pairs)
    return float(len(values)/(1+2*pairs[:length].sum()))


def sample(adapt):
    generator = np.random.default_rng(SEED+int(adapt))
    current = np.zeros(2)
    proposal = .01*np.eye(2)
    chain, updates = [], []
    accepted = 0
    start = perf_counter()
    for iteration in range(10000):
        candidate = current+generator.multivariate_normal(np.zeros(2), proposal)
        difference = -.5*((candidate-mean)@precision@(candidate-mean)-(current-mean)@precision@(current-mean))
        if np.log(generator.random()) < difference:
            current = candidate
            accepted += 1
        chain.append(current.copy())
        if adapt and (iteration+1) % 1000 == 0 and iteration+1 <= 6000:
            proposal = 2.38**2/2*np.cov(np.array(chain).T)+1e-6*np.eye(2)
            updates.append({'draw': iteration+1, 'proposal': proposal.tolist()})
    elapsed = perf_counter()-start
    retained = np.array(chain)[6000:]
    ess = [effective_size(retained[:, j]) for j in range(2)]
    return {'acceptance_rate': accepted/10000, 'posterior_mean': retained.mean(axis=0).tolist(), 'credible_90': np.quantile(retained, [.05, .95], axis=0).tolist(),
            'ESS': ess, 'inefficiency_factor': (len(retained)/np.array(ess)).tolist(), 'ESS_per_second': (np.array(ess)/elapsed).tolist(),
            'posterior_mean_MCSE': np.sqrt(np.var(retained, axis=0, ddof=1)/np.array(ess)).tolist(),
            'runtime_seconds': elapsed, 'proposal_updates': updates, 'all_states_including_rejections': np.array(chain).tolist()}


result = {'exercise': '22.12', 'seed': SEED, 'adaptation': 'Known normalized Gaussian regression likelihood and proper N(0,I) prior; two unknown coefficients. This isolates proposal tuning, not a DSGE fit.',
          'warmup': 6000, 'retained': 4000, 'adaptation_frozen_before_retention': True, 'exact_posterior_mean': mean.tolist(), 'exact_posterior_covariance': covariance.tolist(),
          'fixed': sample(False), 'adaptive': sample(True)}
destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_22_12.json'
destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
print(json.dumps({k: ({a: b for a, b in v.items() if a != 'all_states_including_rejections'} if k in ('fixed', 'adaptive') else v) for k, v in result.items()}, indent=2))
