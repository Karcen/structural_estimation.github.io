import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261519)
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
def diagnostics(answer, X, y):
    value, gradient = loss(answer.x, X, y)
    P, receipts, cv = policy(X, answer.x)
    fields = [np.isfinite(answer.x).all(), np.isfinite(value), np.max(abs(gradient)) <= 1e-4,
              answer.x[3] < 0, np.isfinite(P).all(), np.max(abs(P.sum(1)-1)) <= 1e-10,
              np.isfinite([receipts, *cv]).all()]
    return {"beta": answer.x, "raw_success": answer.success, "status": answer.status, "message": answer.message,
            "nit": answer.nit, "NLL": value, "score": np.max(abs(gradient)), "checks": fields,
            "accepted": all(fields), "targets": [P[:, 1].mean(), receipts, cv.mean()]}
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
original = fit(X,y)
records = []
for b in range(199):
    indices = rng.integers(0,len(X),len(X))
    A,z = X[indices],y[indices]
    answer = fit(A,z,original.x)
    record = diagnostics(answer,A,z)
    record["id"] = b
    records.append(record)
thresholds = []
baseline_ids = {r["id"] for r in records if r["accepted"]}
last_ids = set()
for threshold in [1e-6,1e-5,1e-4,1e-3]:
    selected = [r for r in records if all(r["checks"][k] for k in [0,1,3,4,5,6]) and r["score"]<=threshold]
    ids = {r["id"] for r in selected}
    assert last_ids <= ids
    last_ids = ids
    thresholds.append({"threshold":threshold,"accepted":len(selected),"ids":sorted(ids),
                       "newly_accepted_vs_baseline":sorted(ids-baseline_ids),"newly_rejected_vs_baseline":sorted(baseline_ids-ids),
                       "intervals":np.quantile([r["targets"] for r in selected],[.025,.975],axis=0) if selected else None})
result = {"adaptation":"Generate one new bootstrap endpoint table, then freeze endpoints/other checks before threshold sensitivity; diagnostic subsets are not prespecified inference.",
          "records":records,"thresholds":thresholds,"target_order":["policy_share1","receipts","mean_CV"],"set_nesting_verified":True}

result.update({"exercise":"5.14","seed":20261519,"evidence":"Simulated data",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

