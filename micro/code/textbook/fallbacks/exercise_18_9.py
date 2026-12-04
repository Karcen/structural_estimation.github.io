import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, xlogy
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20262814)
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
def forward(Q,reward,uniforms,terminal):
    states = np.broadcast_to(np.arange(25)[:,None],(25,500)).copy()
    totals = np.zeros_like(states,dtype=float)
    cdf = Q.cumsum(1)
    for t in range(50):
        totals += beta**t*reward[states]
        states = (uniforms[t,:,:,None]>cdf[states]).sum(2)
        states = np.minimum(states,24)
    corrected = totals+beta**50*terminal[states]
    return totals,corrected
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
rules = [(own<4).astype(float),np.zeros(25),(own<=1).astype(float),(own<=2).astype(float),(own<rival).astype(float)]
names = ["invest_below_cap","never","own_at_most1","own_at_most2","own_below_rival"]
uniforms = rng.random((50,25,500))
records = []
for theta in [truth,np.array([2.,.5,40.])]:
    V,Q,reward = fixed(theta,population)
    baseline,baseline_corrected = forward(Q,reward,uniforms,V)
    baseline_finite = V-beta**50*np.linalg.matrix_power(Q,50)@V
    deviations = []
    objective_exact = objective_MC = 0.
    for name,rule in zip(names,rules):
        Va,Qa,ra = fixed(theta,population,rule)
        truncated,corrected = forward(Qa,ra,uniforms,Va)
        gain = Va-V
        gain_finite = Va-beta**50*np.linalg.matrix_power(Qa,50)@Va-baseline_finite
        paired = truncated-baseline
        paired_corrected = corrected-baseline_corrected
        objective_exact += np.sum(np.maximum(gain,0)**2)
        objective_MC += np.sum(np.maximum(paired_corrected.mean(1),0)**2)
        deviations.append({"rule":name,"exact_max_gain":gain.max(),"finite_exact_max_gain":gain_finite.max(),
                           "MC_truncated_max_gain":paired.mean(1).max(),"MC_corrected_max_gain":paired_corrected.mean(1).max(),
                           "paired_SE":paired_corrected.std(1,ddof=1)/np.sqrt(500),
                           "truncation_bound":beta**50*(np.max(abs(ra))+np.max(abs(reward)))/(1-beta),
                           "max_corrected_MC_error":np.max(abs(paired_corrected.mean(1)-gain))})
    records.append({"theta":theta,"deviations":deviations,"BBL_exact":objective_exact,"BBL_MC_corrected":objective_MC})
result = {"adaptation":"Five distinct pure policies in the25-state game;500 common-uniform paths per state, horizon50, exact selected-EV-shock reward and terminal correction.",
          "shock_location":"Location-zero EV; reward contains10*(Euler constant+entropy), pure-policy entropy0.",
          "records":records,"tail":"Add beta^50*V(state50), or report the separately calculated finite-horizon target/bound.",
          "scope":"Five deviations are a finite menu, not all profitable policies."}

result.update({"exercise":"18.9","seed":20262814,"evidence":"Simulated data or exact model calculation as identified in fields",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

