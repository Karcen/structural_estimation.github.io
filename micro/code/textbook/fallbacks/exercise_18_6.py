import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, xlogy
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20262811)
beta,scale,depreciation = .95,10.,.5
truth = np.array([2.,.5,8.])
own,rival = np.meshgrid(np.arange(5),np.arange(5),indexing="ij")
own,rival = own.ravel(),rival.ravel()
down = np.zeros((5,5))
for s in range(5):
    down[s,s] += 1-depreciation
    down[s,max(s-1,0)] += depreciation
invest = down[np.minimum(np.arange(5)+1,4)]
kernels = [np.kron(a,b) for a,b in [(down,down),(down,invest),(invest,down),(invest,invest)]]
def matrices(p):
    q = p.reshape(5,5).T.ravel()[:,None]
    return (1-q)*kernels[0]+q*kernels[1],(1-q)*kernels[2]+q*kernels[3]
def fixed(theta, p, policy=None):
    policy = p if policy is None else policy
    K0,K1 = matrices(p)
    Q = (1-policy[:,None])*K0+policy[:,None]*K1
    reward = theta[0]*own-policy*(theta[1]*rival+theta[2])+scale*(np.euler_gamma-xlogy(policy,policy)-xlogy(1-policy,1-policy))
    V = np.linalg.solve(np.eye(25)-beta*Q,reward)
    return V,Q,reward
def improvement(theta,p,policy=None):
    V,Q,reward = fixed(theta,p,policy)
    K0,K1 = matrices(p)
    return expit((-theta[1]*rival-theta[2]+beta*(K1-K0)@V)/scale)
def best_response(theta,p):
    policy = np.full(25,.5)
    for n in range(1000):
        updated = improvement(theta,p,policy)
        error = np.max(abs(updated-policy))
        policy = updated
        if error<1e-12:
            return policy
    raise RuntimeError("Own-policy iteration failed.")
def equilibrium(theta=truth,initial=.5,full=True):
    p = np.full(25,initial)
    path = []
    for n in range(10000):
        updated = best_response(theta,p) if full else improvement(theta,p)
        path.append(np.max(abs(updated-p)))
        p = updated
        residual = np.max(abs(best_response(theta,p)-p))
        if path[-1]<1e-10 and residual<1e-10:
            return p,path,residual
    raise RuntimeError("Outer policy iteration failed.")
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

records = []
for full in [True,False]:
    p,path,residual = equilibrium(full=full)
    V,Q,reward = fixed(truth,p)
    K0,K1 = matrices(p)
    v0 = truth[0]*own+beta*K0@V
    v1 = truth[0]*own-truth[1]*rival-truth[2]+beta*K1@V
    bellman_residual = np.max(abs(scale*(np.logaddexp(v0/scale,v1/scale)+np.euler_gamma)-V))
    records.append({"full_best_response":full,"policy":p,"changes":path,"iterations":len(path),
                    "returned_policy_residual":residual,"Bellman_residual":bellman_residual,
                    "svg":plot([("sup-norm policy change",np.arange(1,len(path)+1),np.log10(np.maximum(path,1e-300)))],"Iteration","log10 policy change")})
result = {"adaptation":"Self-contained25-state capacity game with investment before independent losses; compare fully optimized best responses with one fixed-profile improvement.",
          "theta":truth,"beta":beta,"shock_scale":scale,"depreciation":depreciation,"records":records,
          "endpoint_difference":np.max(abs(records[0]["policy"]-records[1]["policy"])),
          "transition_row_error":max(np.max(abs(K.sum(1)-1)) for K in kernels)}
assert result["transition_row_error"] < 1e-13

result.update({"exercise":"18.6","seed":20262811,"evidence":"Simulated data or exact model calculation as identified in fields",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

