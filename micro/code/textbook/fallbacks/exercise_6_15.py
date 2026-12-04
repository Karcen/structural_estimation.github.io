import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261620)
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
def policy(X, b, service=0):
    Z = X.copy()
    Z[:, 1, 3] *= 1.1
    V = Z @ b + service * np.array([0, 1, 0])
    P = np.exp(V - logsumexp(V, axis=1, keepdims=True))
    cv = (logsumexp(V, axis=1) - logsumexp(X @ b, axis=1)) / (-b[3]) if b[3] < 0 else np.full(len(X), np.nan)
    return P, np.mean(Z[:, 1, 3] * P[:, 1]), cv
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

X = make_x(1200,rng)
b = np.array([.6,-.25,.9,-1.1])
baseline_R = np.mean(X[:,1,3]*probability(X,b)[:,1])
price_only = policy(X,b)
records = []
for gamma in [0,.05,.10]:
    q,P,R,cv,residual,bound,n = closure(X,b,gamma)
    equation = lambda t: t-gamma*(policy(X,b,t)[1]-baseline_R)
    independent_q = brentq(equation,-gamma*baseline_R,gamma*(np.mean(1.1*X[:,1,3])-baseline_R),xtol=1e-14) if gamma else 0
    h = 1e-5
    derivative = np.mean(1.1*X[:,1,3]*P[:,1]*(1-P[:,1]))
    fd = (policy(X,b,q+h)[1]-policy(X,b,q-h)[1])/(2*h)
    records.append({"gamma":gamma,"service":q,"shares":P.mean(0),"receipts":R,"mean_CV":cv.mean(),
                    "residual":residual,"contraction_bound":bound,"iterations":n,"independent_q":independent_q,
                    "solution_difference":abs(q-independent_q),"error_bound":residual/(1-bound),
                    "derivative_error":abs(fd-derivative),"price_only_mean_difference":cv.mean()-price_only[2].mean()})
assert records[0]["service"] == 0 and records[0]["price_only_mean_difference"] == 0
result = {"adaptation":"Known-parameter synthetic covariates; imposed service coefficient1 and gamma grid; costs and agency budget omitted.",
          "records":records,"closure":"q=gamma*(receipts-baseline_receipts)"}

result.update({"exercise":"6.15","seed":20261620,"evidence":"Simulated data",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

