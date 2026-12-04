import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261618)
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
P = probability(X,b)
V = (X@b)[:,[0,2]]
removed = np.exp(V-logsumexp(V,axis=1,keepdims=True))
odds_error = np.max(abs(np.log(P[:,0]/P[:,2])-np.log(removed[:,0]/removed[:,1])))
gains = removed-P[:,[0,2]]
formula = P[:,[0,2]]*P[:,1,None]/(1-P[:,1,None])
conservation_error = np.max(abs(gains.sum(1)-P[:,1]))
assert odds_error < 1e-12 and np.max(abs(gains-formula)) < 1e-12
result = {"adaptation":"Known-parameter heterogeneous1200-person MNL utilities; independent two-choice recomputation.",
          "baseline_shares":P.mean(0),"remaining_shares":removed.mean(0),"diversion_gains":gains.mean(0),
          "odds_error":odds_error,"gain_identity_error":np.max(abs(gains-formula)),"conservation_error":conservation_error,
          "aggregate_proportional_comparison":gains.mean(0)/P[:,1].mean()-P[:,[0,2]].mean(0)/(1-P[:,1].mean())}

result.update({"exercise":"6.13","seed":20261618,"evidence":"Simulated data",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

