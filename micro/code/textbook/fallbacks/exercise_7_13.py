import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, ndtri
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261718)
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
def plot(series, xlabel, ylabel, logarithmic=False):
    arrays = [(name, np.asarray(x), np.asarray(y)) for name, x, y in series]
    if logarithmic:
        arrays = [(name, np.log10(x), np.log10(np.maximum(y, 1e-300))) for name, x, y in arrays]
    xmin, xmax = min(x.min() for _, x, _ in arrays), max(x.max() for _, x, _ in arrays)
    ymin, ymax = min(y.min() for _, _, y in arrays), max(y.max() for _, _, y in arrays)
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="white"/>']
    for k, (name, x, y) in enumerate(arrays):
        points = " ".join(f"{60+520*(a-xmin)/(xmax-xmin):.2f},{340-260*(b-ymin)/max(ymax-ymin,1e-20):.2f}" for a, b in zip(x, y))
        parts.append(f'<polyline points="{points}" fill="none" stroke="{["#155e75","#b45309","#7c3aed"][k%3]}"/><text x="70" y="{24+18*k}">{name}</text>')
    parts.append(f'<text x="240" y="390">{xlabel}</text><text x="8" y="75">{ylabel}</text><text x="60" y="360">{xmin:.3g}</text><text x="540" y="360">{xmax:.3g}</text><text x="5" y="340">{ymin:.3g}</text><text x="5" y="85">{ymax:.3g}</text></svg>')
    return "".join(parts)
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

target = np.array([.25,.25,.20])
draws = ndtri((np.arange(8000)+.5)/8000)
records = []
for sigma in [0,1.5]:
    x = np.array([0,1,1.25])
    delta,n,residual = invert(target,x,sigma,draws)
    baseline = individual(delta,x,sigma,draws).mean(1)
    shifted = delta.copy()
    shifted[1] -= .6
    counterfactual = individual(shifted,x,sigma,draws).mean(1)
    change = counterfactual-baseline
    records.append({"sigma":sigma,"delta":delta,"iterations":n,"residual":residual,"baseline":baseline,
                    "counterfactual":counterfactual,"change":change,"adding_up_error":abs(change.sum())})
assert max(r["adding_up_error"] for r in records) < 1e-12

result = {"adaptation":"Standalone deterministic midpoint integration of the stated artificial four-share diversion design.",
          "R":8000,"records":records,"svg":plot([(str(r["sigma"]),np.arange(4),r["change"]) for r in records],"Outside, products1-3","Share change")}

result.update({"exercise":"7.13","seed":20261718,"evidence":"Deterministic artificial example",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

