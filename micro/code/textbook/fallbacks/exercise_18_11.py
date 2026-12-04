import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, xlogy
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20262816)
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
def panel(p,markets,periods,generator):
    state = generator.integers(0,5,size=(markets,2))
    cells = np.empty((markets,periods,2),int)
    actions = np.empty_like(cells)
    for t in range(periods):
        cells[:,t,0] = 5*state[:,0]+state[:,1]
        cells[:,t,1] = 5*state[:,1]+state[:,0]
        actions[:,t] = generator.random((markets,2))<p[cells[:,t]]
        state = np.maximum(np.minimum(state+actions[:,t],4)-(generator.random((markets,2))<depreciation),0)
    return cells,actions
def counts(cells,actions):
    return np.bincount(cells.ravel(),minlength=25),np.bincount(cells.ravel(),weights=actions.ravel(),minlength=25)
def minimum_distance(n,s):
    original = (s+.5)/(n+1)
    rhs = np.log(original/(1-original))
    current,theta = original.copy(),np.array([1.,.25,4.])
    trace = []
    for step in range(3):
        def criterion(t):
            policy = best_response(t,current)
            return np.sum(n*(np.log(policy/(1-policy))-rhs)**2)/n.sum()
        answer = minimize(criterion,theta,method="L-BFGS-B",bounds=[(1e-6,None)]*3,options={"ftol":1e-12,"gtol":1e-6,"maxiter":300})
        theta = answer.x
        current = best_response(theta,current)
        trace.append({"theta":theta,"success":answer.success,"message":answer.message,"criterion":answer.fun,
                      "score":np.max(abs(answer.jac))})
    return theta,trace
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

population,path,residual = equilibrium()
cells,actions = panel(population,200,30,rng)
n,s = counts(cells,actions)
estimate,original_trace = minimum_distance(n,s)
market_counts = np.array([counts(cells[k:k+1],actions[k:k+1]) for k in range(200)])
records = []
for b in range(200):
    ids = rng.integers(0,200,200)
    counts_b = market_counts[ids].sum(0)
    theta,trace = minimum_distance(counts_b[0],counts_b[1])
    records.append({"id":b,"market_ids":ids,"theta":theta,"steps":trace})
values = np.array([r["theta"] for r in records])
result = {"adaptation":"Separate200-market30-period panel, both firms retained;200 whole-market resamples with first-stage smoothing and all3 count-weighted Hotz-Miller updates repeated.",
          "true_theta":truth,"point_estimate":estimate,"original_steps":original_trace,"records":records,
          "bootstrap_SE":values.std(0,ddof=1),"percentile_intervals":np.quantile(values,[.025,.975],axis=0),
          "analytic_SE":None,"analytic_SE_reason":"A full first-stage/within-market variance calculation is unavailable for this nonlinear iterated estimator; no naive second-stage covariance substituted.",
          "solver_warnings":sum(not step["success"] for r in records for step in r["steps"]),
          "coverage":"No interval-coverage certificate from one bootstrap."}

result.update({"exercise":"18.11","seed":20262816,"evidence":"Simulated data or exact model calculation as identified in fields",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

