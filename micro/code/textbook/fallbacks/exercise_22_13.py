"""22.13: four genuinely parallel, independent posterior chains and serial comparison."""
import json
import multiprocessing as mp
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from time import perf_counter
import numpy as np
from scipy.stats import norm, rankdata

SEED = 20263218
TARGET_MEAN = np.array([1., -1.])
TARGET_COVARIANCE = np.array([[1., .8], [.8, 1.]])


def chain(seed):
    rng = np.random.default_rng(seed)
    precision = np.linalg.inv(TARGET_COVARIANCE)
    current = rng.normal(size=2)*3
    states = []
    accepted = 0
    for iteration in range(6000):
        candidate = current+rng.multivariate_normal(np.zeros(2), .8*TARGET_COVARIANCE)
        difference = -.5*((candidate-TARGET_MEAN)@precision@(candidate-TARGET_MEAN)-(current-TARGET_MEAN)@precision@(current-TARGET_MEAN))
        if np.log(rng.random()) < difference:
            current = candidate
            accepted += 1
        states.append(current.copy())
    return np.array(states)[1000:], accepted/6000


def diagnostic(values):
    split = np.concatenate((values[:, :2500], values[:, 2500:]), axis=0)
    def rhat(array):
        between = len(array[0])*np.var(array.mean(axis=1), ddof=1)
        within = np.mean(np.var(array, axis=1, ddof=1))
        return float(np.sqrt(((len(array[0])-1)*within/len(array[0])+between/len(array[0]))/within))
    ranked = norm.ppf((rankdata(split)-.375)/(split.size+.25)).reshape(split.shape)
    folded = abs(split-np.median(split))
    folded_ranked = norm.ppf((rankdata(folded)-.375)/(split.size+.25)).reshape(split.shape)
    centered = values-values.mean(axis=1)[:, None]
    covariance = np.mean([np.correlate(row, row, mode='full')[len(row)-1:]/len(row) for row in centered], axis=0)
    correlation = covariance/covariance[0]
    pairs = correlation[1:1000:2]+correlation[2:1001:2]
    stop = np.where(pairs <= 0)[0]
    length = int(stop[0]) if len(stop) else len(pairs)
    return {'classical_split_Rhat': rhat(split), 'rank_folded_split_Rhat': max(rhat(ranked), rhat(folded_ranked)), 'within_chain_autocorrelation_ESS': float(values.size/(1+2*pairs[:length].sum()))}


def main():
    seeds = [SEED+j for j in range(4)]
    start = perf_counter()
    with ProcessPoolExecutor(max_workers=4, mp_context=mp.get_context('spawn')) as executor:
        parallel = list(executor.map(chain, seeds))
    parallel_time = perf_counter()-start
    start = perf_counter()
    serial = [chain(seed) for seed in seeds]
    serial_time = perf_counter()-start
    states = np.array([row[0] for row in parallel])
    result = {'exercise': '22.13', 'seed': SEED, 'adaptation': 'Two-parameter normalized Gaussian posterior target with stated mean/covariance; no DSGE or FRED posterior claim.',
              'target_mean': TARGET_MEAN.tolist(), 'target_covariance': TARGET_COVARIANCE.tolist(), 'seeds': seeds, 'warmup': 1000, 'retained_per_chain': 5000,
              'parallel_seconds_including_spawn': parallel_time, 'serial_seconds': serial_time, 'observed_speedup': serial_time/parallel_time,
              'parallel_serial_states_identical': all(np.array_equal(a[0], b[0]) for a, b in zip(parallel, serial)),
              'acceptance': [row[1] for row in parallel], 'pooled_mean': states.mean(axis=(0, 1)).tolist(),
              'diagnostics': [diagnostic(states[:, :, j]) for j in range(2)], 'retained_chains': states.tolist()}
    destination = Path(__file__).resolve().parents[3]/'results/exercises/exercise_22_13.json'
    destination.write_text(json.dumps(result, indent=2, sort_keys=True)+'\n')
    print(json.dumps({k: v for k, v in result.items() if k != 'retained_chains'}, indent=2))


if __name__ == '__main__':
    main()
