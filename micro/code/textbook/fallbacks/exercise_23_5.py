"""Exercise 23.5: particle-filter likelihood against the exact Kalman benchmark.

A scalar linear-Gaussian state-space model supplies an exact likelihood oracle.
The bootstrap particle filter estimates the same likelihood; the output records
its Monte Carlo distribution, likelihood-ratio check, and effective sample size.
"""
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import logsumexp

SEED = 20260905
PARTICLE_SEEDS = list(range(20261101, 20261201))
PHI, SIGMA_EPSILON, SIGMA_ETA, PERIODS = 0.8, 1.0, 0.5, 100
STATIONARY_VARIANCE = SIGMA_EPSILON**2 / (1.0 - PHI**2)

started = time.perf_counter()

# Simulated data: same model, parameters, and seed as the chapter's filter exercise.
rng = np.random.default_rng(SEED)
alpha = np.empty(PERIODS + 1)
observations = np.empty(PERIODS)
alpha[0] = rng.normal(0.0, np.sqrt(STATIONARY_VARIANCE))
for t in range(PERIODS):
    if t > 0:
        alpha[t] = PHI * alpha[t - 1] + rng.normal(0.0, SIGMA_EPSILON)
    observations[t] = alpha[t] + rng.normal(0.0, SIGMA_ETA)

# Exact Kalman likelihood with stationary initialization for alpha_1.
mean, variance = 0.0, STATIONARY_VARIANCE
exact_loglik = 0.0
for t in range(PERIODS):
    if t > 0:
        mean = PHI * mean
        variance = PHI**2 * variance + SIGMA_EPSILON**2
    innovation_variance = variance + SIGMA_ETA**2
    innovation = observations[t] - mean
    exact_loglik += -0.5 * (np.log(2.0 * np.pi) + np.log(innovation_variance)
                            + innovation**2 / innovation_variance)
    gain = variance / innovation_variance
    mean = mean + gain * innovation
    variance = (1.0 - gain) * variance


def bootstrap_filter(particles_count, particle_seed):
    """Bootstrap particle filter; returns log-likelihood estimate and mean ESS."""
    generator = np.random.default_rng(particle_seed)
    particles = generator.normal(0.0, np.sqrt(STATIONARY_VARIANCE), particles_count)
    log_likelihood = 0.0
    effective_sizes = []
    log_observation_variance = np.log(SIGMA_ETA**2)
    for t in range(PERIODS):
        if t > 0:
            particles = PHI * particles + generator.normal(0.0, SIGMA_EPSILON, particles_count)
        log_weights = -0.5 * (np.log(2.0 * np.pi) + log_observation_variance
                              + (observations[t] - particles)**2 / SIGMA_ETA**2)
        normalizer = logsumexp(log_weights)
        log_likelihood += normalizer - np.log(particles_count)
        weights = np.exp(log_weights - normalizer)
        effective_sizes.append(1.0 / np.sum(weights**2))
        positions = (generator.random() + np.arange(particles_count)) / particles_count
        cumulative = np.cumsum(weights)
        cumulative[-1] = 1.0
        particles = particles[np.searchsorted(cumulative, positions)]
    return log_likelihood, float(np.mean(effective_sizes))


particle_runs = {}
for particles_count in (100, 1000):
    estimates = [bootstrap_filter(particles_count, seed) for seed in PARTICLE_SEEDS]
    log_likelihoods = np.array([estimate[0] for estimate in estimates])
    effective_sizes = np.array([estimate[1] for estimate in estimates])
    likelihood_ratios = np.exp(log_likelihoods - exact_loglik)
    particle_runs[str(particles_count)] = {
        "particles": particles_count,
        "particle_seeds_first_last": [PARTICLE_SEEDS[0], PARTICLE_SEEDS[-1]],
        "repetitions": len(PARTICLE_SEEDS),
        "mean_log_likelihood": float(log_likelihoods.mean()),
        "sd_log_likelihood": float(log_likelihoods.std(ddof=1)),
        "log_of_mean_likelihood": float(np.log(np.mean(np.exp(log_likelihoods)))),
        "jensen_gap": float(exact_loglik - log_likelihoods.mean()),
        "mean_likelihood_ratio": float(likelihood_ratios.mean()),
        "se_likelihood_ratio": float(likelihood_ratios.std(ddof=1) / np.sqrt(len(likelihood_ratios))),
        "mean_effective_sample_size": float(effective_sizes.mean()),
        "mean_effective_sample_fraction": float(effective_sizes.mean() / particles_count),
    }

result = {
    "exercise": "23.5",
    "seed": SEED,
    "adaptation": ("Scalar linear-Gaussian state-space model with stationary initialization. "
                   "The Kalman filter supplies the exact likelihood; the bootstrap particle "
                   "filter supplies repeated Monte Carlo estimates at two particle counts."),
    "parameters": {"phi": PHI, "sigma_epsilon": SIGMA_EPSILON, "sigma_eta": SIGMA_ETA,
                   "periods": PERIODS, "data_seed": SEED},
    "exact_log_likelihood": float(exact_loglik),
    "particle_runs": particle_runs,
    "runtime_seconds": time.perf_counter() - started,
}
destination = Path(__file__).resolve().parents[3] / "results/exercises/exercise_23_5.json"
destination.write_text(json.dumps(result, indent=2, sort_keys=True) + "\n")
print(json.dumps(result, indent=2))
