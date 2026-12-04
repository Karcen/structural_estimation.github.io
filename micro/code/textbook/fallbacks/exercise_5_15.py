import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261520)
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

X = make_x(800, rng)
truth = np.array([.6,-.25,.9,-1.1])
y = (rng.random(len(X))[:,None] > probability(X,truth).cumsum(1)).sum(1)
records = []
for tolerance in [1e-4,1e-6,1e-8]:
    answer = fit(X,y,tolerance=tolerance)
    P,receipts,cv = policy(X,answer.x)
    records.append({"gtol":tolerance,"endpoint":answer.x,"success":answer.success,"message":answer.message,"nit":answer.nit,
                    "score":np.max(abs(loss(answer.x,X,y)[1])),"NLL":loss(answer.x,X,y)[0],
                    "targets":[P[:,1].mean(),receipts,cv.mean()]})
differences = np.ptp([r["targets"] for r in records],axis=0)
result = {"adaptation":"Same sample/start/10% price intervention; vary only outer BFGS tolerance and report achieved residuals.",
          "records":records,"discrepancies":{"share_probability_points":differences[0],"share_percentage_points":100*differences[0],
                                            "receipts_per_person":differences[1],"artificial_money_units":differences[2]}}

result.update({"exercise":"5.15","seed":20261520,"evidence":"Simulated data",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

