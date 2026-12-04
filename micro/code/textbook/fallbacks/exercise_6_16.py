import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261621)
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
Z = X.copy()
Z[:,1,3] *= 1.1
V0,V1 = X@b,Z@b
change = logsumexp(V1,axis=1)-logsumexp(V0,axis=1)
common = [{"alpha":a,"mean_CV":np.mean(change/a),"utilities_fixed":True} for a in [.7,1.1,1.5]]
alpha = 1.1*np.exp(.3*rng.normal(size=len(X)))
base = X[:,:,:3]@b[:3]-alpha[:,None]*X[:,:,3]
changed = X[:,:,:3]@b[:3]-alpha[:,None]*Z[:,:,3]
delta = logsumexp(changed,axis=1)-logsumexp(base,axis=1)
individual_cv = delta/alpha
identity_errors = [np.max(abs(logsumexp(changed+t*alpha[:,None],axis=1)-logsumexp(changed,axis=1)-t*alpha)) for t in [-1,.2,1]]
assert np.all(alpha > 0) and max(identity_errors) < 1e-12
result = {"adaptation":"Fixed-utility common-scale conversion; then stable positive lognormal person-specific price/money scales under quasilinearity.",
          "common_conversion":common,"heterogeneous_mean_CV":individual_cv.mean(),"mean_denominator_shortcut":delta.mean()/alpha.mean(),
          "difference":individual_cv.mean()-delta.mean()/alpha.mean(),"type_CV_quantiles":np.quantile(individual_cv,[.05,.5,.95]),
          "alpha_quantiles":np.quantile(alpha,[0,.5,1]),"money_transfer_identity_error":max(identity_errors),
          "two_person_correct":np.mean(1/np.array([1,2])),"two_person_shortcut":1/np.mean([1,2])}

result.update({"exercise":"6.16","seed":20261621,"evidence":"Simulated data",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

