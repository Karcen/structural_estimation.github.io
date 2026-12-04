import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, ndtri
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261722)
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
def deviations(p, a, x, alpha, sigma, draws, costs, owner):
    gains = []
    for firm in np.unique(owner):
        ids = np.flatnonzero(owner==firm)
        current = np.sum((p[ids]-costs[ids])*demand(p,a,x,alpha,sigma,draws)[0][1:][ids])
        grids = [np.linspace(costs[j]+.01,6,20) for j in ids]
        mesh = np.array(np.meshgrid(*grids,indexing="ij")).reshape(len(ids),-1).T
        best = current
        for candidate in mesh:
            trial = p.copy()
            trial[ids] = candidate
            profit = np.sum((trial[ids]-costs[ids])*demand(trial,a,x,alpha,sigma,draws)[0][1:][ids])
            best = max(best,profit)
        gains.append(best-current)
    return gains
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

a,c,x = np.array([1.4,1.32,.65]),np.array([.52,.54,.45]),np.array([-.15,-.05,1.1])
owner = np.array([0,0,2])
draws = ndtri((np.arange(1201)+.5)/1201)
records = []
for start in [[.7,.8,.9],[1,1,1],[2,2.5,2],[4,3,5]]:
    answer = root(pricing,start,args=(a,x,1.5,.45,draws,c,owner),options={"maxfev":800},tol=1e-11)
    shares,J = demand(answer.x,a,x,1.5,.45,draws)
    residual = pricing(answer.x,a,x,1.5,.45,draws,c,owner)
    gains = deviations(answer.x,a,x,1.5,.45,draws,c,owner)
    accepted = bool(answer.success and np.min(shares[1:])>1e-8 and np.max(answer.x)<10 and np.max(abs(residual)/np.maximum(shares[1:],1e-300))<1e-8 and max(gains)<1e-6)
    records.append({"start":start,"endpoint":answer.x,"success":answer.success,"message":answer.message,"nfev":answer.nfev,
                    "shares":shares,"raw_FOC":np.max(abs(residual)),"scaled_FOC":np.max(abs(residual)/np.maximum(shares[1:],1e-300)),
                    "grid_deviation_gains":gains,"accepted_candidate":accepted})
accepted = [r["endpoint"] for r in records if r["accepted_candidate"]]
result = {"adaptation":"Four pricing-root starts with explicit nonvanishing-demand and joint-owned-product deviation checks on declared20-point price grids; no global Nash claim.",
          "records":records,"maximum_accepted_difference":max((np.max(abs(a-b)) for a in accepted for b in accepted),default=None),
          "deviation_price_grid":"Each owned price ranges from its cost+0.01 to6 with20 points; grid search is bounded evidence."}

result.update({"exercise":"7.17","seed":20261722,"evidence":"Simulated model calculation",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

