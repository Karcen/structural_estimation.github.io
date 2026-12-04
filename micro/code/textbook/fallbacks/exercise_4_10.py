import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261415)
def make_x(n, generator):
    X = np.zeros((n, 3, 4))
    X[:, 1, 0] = 1
    X[:, 2, 1] = 1
    X[:, :, 2] = generator.normal(size=(n, 3))
    X[:, :, 3] = np.maximum(0.2, [1, 1.4, 1.8] + 0.12 * generator.normal(size=(n, 3)))
    return X
def probability(X, b):
    V = X @ b
    return np.exp(V - logsumexp(V, axis=-1, keepdims=True))
def loss(b, X, y):
    P = probability(X, b)
    V = X @ b
    value = np.sum(logsumexp(V, axis=1) - V[np.arange(len(y)), y])
    gradient = np.einsum("nj,njk->k", P, X) - X[np.arange(len(y)), y].sum(axis=0)
    return value, gradient
def fit(X, y, start=None, tolerance=1e-6):
    return minimize(loss, np.zeros(4) if start is None else start, args=(X, y),
                    jac=True, method="BFGS", options={"gtol": tolerance, "maxiter": 2000})
def information(X, b):
    P = probability(X, b)
    E = np.einsum("nj,njk->nk", P, X)
    return np.einsum("nj,njk,njl->kl", P, X, X) - E.T @ E
def policy(X, b, service=0):
    Z = X.copy()
    Z[:, 1, 3] *= 1.1
    V = Z @ b + service * np.array([0, 1, 0])
    P = np.exp(V - logsumexp(V, axis=1, keepdims=True))
    cv = (logsumexp(V, axis=1) - logsumexp(X @ b, axis=1)) / (-b[3]) if b[3] < 0 else np.full(len(X), np.nan)
    return P, np.mean(Z[:, 1, 3] * P[:, 1]), cv
def clean(x):
    if isinstance(x, dict):
        return {str(k): clean(v) for k, v in x.items()}
    if isinstance(x, (list, tuple, np.ndarray)):
        return [clean(v) for v in x]
    if isinstance(x, (np.bool_,)):
        return bool(x)
    if isinstance(x, (np.integer,)):
        return int(x)
    if isinstance(x, (float, np.floating)):
        return float(x) if np.isfinite(x) else None
    return x

X = make_x(1200, rng)
truth = np.array([0.6, -0.25, 0.9, -1.1])
y = (rng.random(len(X))[:, None] > probability(X, truth).cumsum(1)).sum(1)
answer = fit(X, y)
P, receipts, cv = policy(X, answer.x)
baseline = probability(X, answer.x)
observed = np.bincount(y, minlength=3)/len(y)
oracle_P, oracle_receipts, oracle_cv = policy(X, truth)
value, gradient = loss(answer.x, X, y)
result = {"adaptation": "Separate1200-person four-coefficient teaching record, not canonical manifest verification.",
          "N": len(y), "truth": truth, "estimate": answer.x, "raw_success": answer.success, "message": answer.message,
          "score": np.max(abs(gradient)), "NLL": value, "information_eigenvalues": np.linalg.eigvalsh(information(X, answer.x)),
          "observed_shares": observed, "fitted_shares": baseline.mean(0), "policy_shares": P.mean(0),
          "baseline_receipts": np.mean(X[:, 1, 3]*baseline[:, 1]), "policy_receipts": receipts,
          "mean_CV": cv.mean(), "CV_quantiles": np.quantile(cv, [.05,.5,.95]),
          "oracle_policy": oracle_P.mean(0), "oracle_receipts": oracle_receipts, "oracle_CV": oracle_cv.mean(),
          "share_score_identity_error": np.max(abs(gradient[:2]-len(y)*(baseline.mean(0)[1:]-observed[1:])))}
assert result["share_score_identity_error"] < 1e-9

result.update({"exercise": "4.10", "seed": 20261415, "evidence": "Simulated data",
               "canonical": "Retained repository version and original outputs are separate.",
               "source_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds": time.perf_counter() - started})
print(json.dumps(clean(result), indent=2, allow_nan=False))

