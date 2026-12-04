import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, ndtri
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261721)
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

draws = np.random.default_rng(np.random.SeedSequence([20261721,1])).normal(size=1201)
draws = (draws-draws.mean())/draws.std()
records = []
for market in range(20):
    a,x = rng.normal(size=3),rng.normal(size=3)
    p = rng.uniform(.5,2,3)
    alpha,sigma = rng.uniform(.7,1.8),rng.uniform(.2,1.2)
    shares,J = demand(p,a,x,alpha,sigma,draws)
    errors = []
    for h in [1e-4,1e-6,1e-8]:
        FD = np.column_stack([(demand(p+h*e,a,x,alpha,sigma,draws)[0][1:]-demand(p-h*e,a,x,alpha,sigma,draws)[0][1:])/(2*h) for e in np.eye(3)])
        errors.append({"h":h,"maximum_error":np.max(abs(FD-J))})
    records.append({"market":market,"a":a,"x":x,"price":p,"alpha":alpha,"sigma":sigma,"errors":errors})
result = {"adaptation":"Twenty new simulated markets; hold primitives/intercepts and1201 standardized normal draws fixed at all perturbed prices, without share reinversion.",
          "integration_seed":[20261721,1],"records":records,
          "maximum_errors":{str(h):max(r["errors"][k]["maximum_error"] for r in records) for k,h in enumerate([1e-4,1e-6,1e-8])}}

result.update({"exercise":"7.16","seed":20261721,"evidence":"Simulated data",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

