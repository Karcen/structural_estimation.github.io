import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261622)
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
def closure(X, b, gamma, tolerance=1e-12):
    baseline_receipts = np.mean(X[:,1,3]*probability(X,b)[:,1])
    q = 0.0
    for n in range(1,100001):
        P, R, cv = policy(X,b,q)
        q = gamma*(R-baseline_receipts)
        P, R, cv = policy(X,b,q)
        residual = abs(q-gamma*(R-baseline_receipts))
        if residual <= tolerance:
            break
    bound = abs(gamma)*np.mean(1.1*X[:,1,3])/4
    return q,P,R,cv,residual,bound,n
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
settings = []
for gtol in [1e-4,1e-6,1e-8]:
    answer = fit(X,y,tolerance=gtol)
    for tolerance in [1e-8,1e-10,1e-12]:
        for gamma in [0,.1]:
            q,P,R,cv,residual,bound,n = closure(X,answer.x,gamma,tolerance)
            settings.append({"gtol":gtol,"closure_tolerance":tolerance,"gamma":gamma,"mean_CV":cv.mean(),
                             "score":np.max(abs(loss(answer.x,X,y)[1])),"success":answer.success,"message":answer.message,
                             "closure_residual":residual,"contraction_bound":bound})
draws = []
for k in range(199):
    indices = rng.integers(0,len(X),len(X))
    A,z = X[indices],y[indices]
    answer = fit(A,z,original.x)
    record = diagnostics(answer,A,z)
    record["id"] = k
    record["closures"] = []
    for gamma in [0,.1]:
        q,P,R,cv,residual,bound,n = closure(A,answer.x,gamma)
        record["closures"].append({"gamma":gamma,"mean_CV":cv.mean(),"residual":residual,"bound":bound})
    record["accepted"] = record["accepted"] and all(c["residual"]<=1e-10 and c["bound"]<1 and np.isfinite(c["mean_CV"]) for c in record["closures"])
    draws.append(record)
accepted = [r for r in draws if r["accepted"]]
table = []
for index,gamma in enumerate([0,.1]):
    q,P,R,cv,residual,bound,n = closure(X,original.x,gamma)
    values = [r["mean_CV"] for r in settings if r["gamma"]==gamma]
    table.append({"policy_id":"price_only" if gamma==0 else "price_and_service","point":cv.mean(),"units":"artificial money per person",
                  "sampling_interval":np.quantile([r["closures"][index]["mean_CV"] for r in accepted],[.025,.975]) if accepted else None,
                  "model":"iid unit-scale EV; linear common negative price coefficient; quasilinear",
                  "numerical_refinement_discrepancy":np.ptp(values),"invariance":"Stable tastes, money scale, population and nonprice attributes",
                  "closure":"Fixed service; imposed1.1 price" if gamma==0 else "q=0.1*(receipts-baseline_receipts); service coefficient1 imposed",
                  "imposed_gamma":gamma,"closure_residual":residual})
result = {"adaptation":"Fully computed separate synthetic two-policy table; no omnibus uncertainty range; closure gamma imposed, not estimated.",
          "table":table,"accepted":len(accepted),"draws":draws,"numerical_settings":settings}

result.update({"exercise":"6.17","seed":20261622,"evidence":"Simulated data",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

