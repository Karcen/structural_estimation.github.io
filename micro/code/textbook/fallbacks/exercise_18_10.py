import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, xlogy
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20262815)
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
for initial in [.1,.5,.9]:
    p,path,residual = equilibrium(initial=initial)
    V,Q,reward = fixed(truth,p)
    records.append({"initial":initial,"policy":p,"changes":path,"iterations":len(path),"returned_best_response_residual":residual,
                    "policy_evaluation_residual":np.max(abs(V-reward-beta*Q@V))})
reference = records[1]["policy"]
result = {"adaptation":"Three complete best-response searches in the same declared25-state model; agreement locates a branch without proving global uniqueness.",
          "records":records,"maximum_distance":max(np.max(abs(r["policy"]-reference)) for r in records)}

result.update({"exercise":"18.10","seed":20262815,"evidence":"Simulated data or exact model calculation as identified in fields",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

