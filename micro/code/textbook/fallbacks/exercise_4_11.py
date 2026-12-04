import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261416)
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
moment = lambda b: -loss(b, X, y)[1]/len(y)
solution = root(moment, np.zeros(4), jac=lambda b: -information(X, b)/len(y), tol=1e-10)
rows = []
for name, endpoint in [("MLE", answer.x), ("full_score_GMM", solution.x)]:
    value, gradient = loss(endpoint, X, y)
    g = moment(endpoint)
    rows.append({"method": name, "beta": endpoint, "NLL": value, "score": np.max(abs(gradient)),
                 "GMM_I": g@g, "GMM_W": g@np.diag([1,2,3,4])@g,
                 "information_eigenvalues": np.linalg.eigvalsh(information(X, endpoint))})
h = 1e-5
fd = np.column_stack([(moment(solution.x+h*e)-moment(solution.x-h*e))/(2*h) for e in np.eye(4)])
result = {"adaptation": "Common complete synthetic record and full score, not arbitrary GMM/MLE equivalence.",
          "rows": rows, "coefficient_difference": np.max(abs(answer.x-solution.x)),
          "MLE_status": [answer.success,answer.message], "root_status": [solution.success,solution.message],
          "Jacobian_error": np.max(abs(fd+information(X, solution.x)/len(y)))}

result.update({"exercise": "4.11", "seed": 20261416, "evidence": "Simulated data",
               "canonical": "Retained repository version and original outputs are separate.",
               "source_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds": time.perf_counter() - started})
print(json.dumps(clean(result), indent=2, allow_nan=False))

