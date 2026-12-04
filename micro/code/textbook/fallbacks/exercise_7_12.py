import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, ndtri
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261717)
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

draws = ndtri((np.arange(1001)+.5)/1001)
a,x,c = np.array([1.4,1.0]),np.array([.2,1.0]),np.array([.4,.5])
alpha,sigma = 1.3,.4
p = np.array([1.2,1.3])
S,J = demand(p,a,x,alpha,sigma,draws)
delta,n,residual = invert(S[1:],x,sigma,draws)
h = 1e-6
FD = np.column_stack([(demand(p+h*e,a,x,alpha,sigma,draws)[0][1:]-demand(p-h*e,a,x,alpha,sigma,draws)[0][1:])/(2*h) for e in np.eye(2)])
solutions = []
for owner in [np.array([0,1]),np.array([0,0])]:
    answer = root(pricing,p,args=(a,x,alpha,sigma,draws,c,owner),tol=1e-11)
    shares,D = demand(answer.x,a,x,alpha,sigma,draws)
    markup = np.linalg.solve(-((owner[:,None]==owner[None,:])*D).T,shares[1:])
    solutions.append({"ownership":owner,"prices":answer.x,"raw_success":answer.success,"message":answer.message,
                      "FOC":np.max(abs(pricing(answer.x,a,x,alpha,sigma,draws,c,owner))),
                      "cost_recovery_error":np.max(abs(answer.x-markup-c))})
checks = {"adding_up":np.max(abs(individual(a-alpha*p,x,sigma,draws).sum(0)-1)),
          "inversion_delta":np.max(abs(delta-(a-alpha*p))),"inversion_log_share":residual,
          "price_derivative":np.max(abs(FD-J)),"outside_adding_up":np.max(abs(-FD.sum(0)+J.sum(0)))}
tolerances = {"adding_up":1e-13,"inversion_delta":2e-10,"inversion_log_share":2e-12,"price_derivative":2e-8,"outside_adding_up":2e-8}
assert all(checks[k] < tolerances[k] for k in checks)
assert max(r["FOC"] for r in solutions) < 1e-9
result = {"adaptation":"Self-contained two-product random-coefficient benchmark; pricing roots are first-order candidates, not certified Nash equilibria.",
          "checks":checks,"tolerances":tolerances,"equations":["Probability normalization","Log-share inversion","Integrated price covariance derivative","Outside share adding-up","Ownership FOC and markup inversion"],
          "solutions":solutions,"ownership_price_change":solutions[1]["prices"]-solutions[0]["prices"],
          "primitives":{"a":a,"x":x,"c":c,"alpha":alpha,"sigma":sigma,"midpoint_nodes":1001}}

result.update({"exercise":"7.12","seed":20261717,"evidence":"Simulated model calculation",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

