import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, xlogy
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20262812)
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
coordinates = np.column_stack([own,rival])
features = np.column_stack([np.ones(25),own,rival,own**2,rival**2,own*rival])
distance = np.sum((coordinates[:,None]-coordinates[None,:])**2,axis=2)
bandwidths = [.1,.25,.5,.75,1.]
estimates = {"cells":[],"quadratic_logit":[],"kernel":[]}
records = []
for repetition,child in enumerate(np.random.SeedSequence(20262812).spawn(50)):
    cells,actions = panel(population,200,30,np.random.default_rng(child))
    n,s = counts(cells,actions)
    cell = np.divide(s,n,out=np.full(25,.5),where=n>0)
    objective = lambda b: (np.sum(n*np.logaddexp(0,features@b)-s*(features@b))/n.sum(),
                            features.T@(n*expit(features@b)-s)/n.sum())
    answer = minimize(objective,np.zeros(6),jac=True,method="BFGS",options={"gtol":1e-8,"maxiter":2000})
    losses = []
    for h in bandwidths:
        K = np.exp(-distance/(2*h*h))
        total = 0.
        for fold in range(5):
            mask = np.arange(200)%5==fold
            train_n,train_s = counts(cells[~mask],actions[~mask])
            test_n,test_s = counts(cells[mask],actions[mask])
            fitted = np.clip((K@train_s)/(K@train_n),1e-10,1-1e-10)
            total -= np.sum(test_s*np.log(fitted)+(test_n-test_s)*np.log1p(-fitted))
        losses.append(total)
    h = bandwidths[int(np.argmin(losses))]
    K = np.exp(-distance/(2*h*h))
    estimates["cells"].append(cell)
    estimates["quadratic_logit"].append(expit(features@answer.x))
    estimates["kernel"].append((K@s)/(K@n))
    records.append({"replication":repetition,"seed":child.generate_state(4),"selected_h":h,"CV_losses":losses,
                    "logit_success":answer.success,"message":answer.message,"mean_score":np.max(abs(objective(answer.x)[1])),"empty_cells":int(np.sum(n==0))})
metrics = {}
for name,values in estimates.items():
    values = np.array(values)
    squared_bias = np.mean((values.mean(0)-population)**2)
    variance = np.mean(values.var(0,ddof=0))
    mse = np.mean((values-population)**2)
    assert abs(mse-squared_bias-variance)<1e-12
    metrics[name] = {"MSE":mse,"squared_bias":squared_bias,"variance":variance}
result = {"adaptation":"50 independent panels,200 markets and30 periods; whole-market5-fold bandwidth selection and equal weight on25 population CCPs.",
          "population":population,"metrics":metrics,"records":records,"estimated_CCPs":estimates,
          "best_on_this_design":min(metrics,key=lambda k:metrics[k]["MSE"])}

result.update({"exercise":"18.7","seed":20262812,"evidence":"Simulated data or exact model calculation as identified in fields",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

