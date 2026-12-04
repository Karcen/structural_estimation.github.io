import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261318)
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

records = []
for repetition, child in enumerate(np.random.SeedSequence(20261318).spawn(30)):
    generator = np.random.default_rng(child)
    X = make_x(2400, generator)
    truth = np.array([0.6, -0.25, 0.9, -1.1])
    y = (generator.random(len(X))[:, None] > probability(X, truth).cumsum(1)).sum(1)
    mask = np.max(abs(X[:, :, 3]-[1, 1.4, 1.8]), axis=1) <= 0.08
    entry = {"replication": repetition, "child_seed": child.generate_state(4), "band_ids": np.flatnonzero(mask)}
    for name, selection in [("full", np.ones(len(X), bool)), ("band", mask)]:
        A, z = X[selection], y[selection]
        answer = fit(A, z)
        H = information(A, answer.x)
        values, vectors = np.linalg.eigh(H)
        record = {"N": len(A), "beta": answer.x, "raw_success": answer.success, "message": answer.message,
                  "score": np.max(abs(loss(answer.x, A, z)[1])), "eigenvalues": values, "per_N": values/len(A),
                  "weak_direction": vectors[:, 0], "price_variation": np.var(A[:, :, 3]-A[:, :, 3].mean(1)[:, None])}
        if values[0] > 1e-9:
            covariance = np.linalg.inv(H)
            Z = X.copy()
            Z[:, 1, 3] *= 1.1
            P = probability(Z, answer.x)
            gradient = np.mean(P[:, 1, None]*(Z[:, 1]-np.einsum("nj,njk->nk", P, Z)), axis=0)
            standard_error = np.sqrt(gradient@covariance@gradient)
            target = P[:, 1].mean()
            oracle = probability(Z, truth)[:, 1].mean()
            record.update({"SE": np.sqrt(np.diag(covariance)), "policy": target, "policy_SE": standard_error,
                           "interval": [target-1.96*standard_error, target+1.96*standard_error], "oracle": oracle,
                           "oracle_inside": abs(target-oracle) <= 1.96*standard_error})
            h = 1e-5
            fd = np.array([(probability(Z, answer.x+h*e)[:, 1].mean()-probability(Z, answer.x-h*e)[:, 1].mean())/(2*h) for e in np.eye(4)])
            record["policy_gradient_error"] = np.max(abs(fd-gradient))
            hessian_fd = np.column_stack([(loss(answer.x+h*e, A, z)[1]-loss(answer.x-h*e, A, z)[1])/(2*h) for e in np.eye(4)])
            record["information_derivative_error"] = np.max(abs(hessian_fd-H))
        else:
            record["failure"] = "Singular information; no standard error or interval."
        entry[name] = record
    records.append(entry)
paired = [r for r in records if "SE" in r["full"] and "SE" in r["band"]]
result = {"adaptation": "Thirty paired complete-person price-band experiments; both fits forecast the same full X. Conditional-on-X delta intervals, not calibrated coverage.",
          "band_rule": "All3 price residuals within0.08 of[1,1.4,1.8].", "records": records,
          "median_SE_ratios": np.median([r["band"]["SE"]/r["full"]["SE"] for r in paired], axis=0),
          "max_policy_gradient_error": max(r[k].get("policy_gradient_error", 0) for r in records for k in ["full","band"]),
          "solver_warnings": sum(not r[k]["raw_success"] for r in records for k in ["full","band"])}

result.update({"exercise": "3.13", "seed": 20261318, "evidence": "Simulated data",
               "canonical": "Retained repository version and original outputs are separate.",
               "source_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds": time.perf_counter() - started})
print(json.dumps(clean(result), indent=2, allow_nan=False))

