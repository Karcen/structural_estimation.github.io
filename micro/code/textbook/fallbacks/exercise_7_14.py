import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, ndtri
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261719)
def individual(delta, x, sigma, draws):
    V = np.vstack([np.zeros(len(draws)), delta[:,None]+sigma*x[:,None]*draws])
    return np.exp(V-logsumexp(V,axis=0,keepdims=True))
def invert(target, x, sigma, draws):
    delta = np.log(target)-np.log(1-target.sum())
    for n in range(1,100001):
        error = np.log(target)-np.log(individual(delta,x,sigma,draws)[1:].mean(1))
        delta += error
        residual = np.max(abs(np.log(target)-np.log(individual(delta,x,sigma,draws)[1:].mean(1))))
        if residual < 1e-12:
            return delta,n,residual
    raise RuntimeError("Demand inversion did not converge.")
def demand(p, a, x, alpha, sigma, draws):
    P = individual(a-alpha*p,x,sigma,draws)
    inside = P[1:]
    J = -alpha*(np.diag(inside.mean(1))-inside@inside.T/len(draws))
    return P.mean(1),J
def pricing(p, a, x, alpha, sigma, draws, costs, owner):
    shares,J = demand(p,a,x,alpha,sigma,draws)
    return shares[1:]+((owner[:,None]==owner[None,:])*J).T@(p-costs)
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

target,x = np.array([.25,.25,.20]),np.array([0,1,1.25])
records = []
for R in [500,2000,32000]:
    draws = ndtri((np.arange(R)+.5)/R)
    delta,n,residual = invert(target,x,1.5,draws)
    baseline = individual(delta,x,1.5,draws).mean(1)
    shifted = delta.copy()
    shifted[1] -= .6
    change = individual(shifted,x,1.5,draws).mean(1)-baseline
    records.append({"R":R,"iterations":n,"contraction_residual":residual,"delta":delta,"change":change})
for record in records:
    record["integration_refinement_difference"] = np.max(abs(record["change"]-records[-1]["change"]))
result = {"adaptation":"Keep target shares and midpoint-normal law fixed; solve at each budget. Largest rule is a refinement reference, not an exact integration bound.",
          "records":records}

result.update({"exercise":"7.14","seed":20261719,"evidence":"Deterministic artificial example",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

