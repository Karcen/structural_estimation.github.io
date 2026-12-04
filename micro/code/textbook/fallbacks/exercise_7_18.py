import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm, ndtri
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261723)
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

draws = ndtri((np.arange(401)+.5)/401)
records = []
for repetition in range(5):
    x,z = rng.normal(size=(40,2)),rng.normal(size=(40,2))
    xi = .15*rng.normal(size=(40,1))+.05*rng.normal(size=(40,2))
    costs = 1+.2*z+.05*rng.normal(size=(40,2))
    a = .8+.5*x+xi
    prices,targets,deltas,supply_status = [],[],[],[]
    for t in range(40):
        answer = root(pricing,costs[t]+1,args=(a[t],x[t],1.2,.4,draws,costs[t],np.array([0,1])),tol=1e-10)
        S,J = demand(answer.x,a[t],x[t],1.2,.4,draws)
        counts = rng.multinomial(1000,S)
        target = counts[1:]/1000
        if np.any(target<=0):
            raise RuntimeError("A market has a zero observed share; no undeclared smoothing.")
        delta,n,residual = invert(target,x[t],.4,draws)
        prices.append(answer.x)
        targets.append(target)
        deltas.append(delta)
        supply_status.append({"success":answer.success,"message":answer.message,"FOC":np.max(abs(pricing(answer.x,a[t],x[t],1.2,.4,draws,costs[t],np.array([0,1])))),"inversion_residual":residual})
    prices,deltas = np.array(prices),np.array(deltas)
    X = np.column_stack([np.ones(80),x.ravel(),prices.ravel()])
    Z = np.column_stack([np.ones(80),x.ravel(),z.ravel(),z[:,::-1].ravel(),x[:,::-1].ravel()])
    A,B = Z.T@X/80,Z.T@deltas.ravel()/80
    first = np.linalg.solve(A.T@A,A.T@B)
    shocks = (deltas.ravel()-X@first).reshape(40,2)
    market_moments = np.mean(Z.reshape(40,2,5)*shocks[:,:,None],axis=1)
    market_moments -= market_moments.mean(0)
    W = np.linalg.pinv(market_moments.T@market_moments/40)
    estimate = np.linalg.solve(A.T@W@A,A.T@W@B)
    alpha = -estimate[2]
    counterfactuals,cost_estimates = [],[]
    for t in range(40):
        S,J = demand(prices[t],deltas[t]+alpha*prices[t],x[t],alpha,.4,draws)
        c_hat = prices[t]-np.linalg.solve(-J.T*np.eye(2),S[1:])
        cost_estimates.append(c_hat)
        oracle = root(pricing,.9*costs[t]+1,args=(a[t],x[t],1.2,.4,draws,.9*costs[t],np.array([0,1])),tol=1e-10)
        predicted = root(pricing,.9*c_hat+1,args=(deltas[t]+alpha*prices[t],x[t],alpha,.4,draws,.9*c_hat,np.array([0,1])),tol=1e-10)
        counterfactuals.append({"oracle_share":demand(oracle.x,a[t],x[t],1.2,.4,draws)[0][1],"estimated_share":demand(predicted.x,deltas[t]+alpha*prices[t],x[t],alpha,.4,draws)[0][1],
                               "oracle_success":oracle.success,"estimate_success":predicted.success,"estimate_residual":np.max(abs(predicted.fun))})
    C = np.column_stack([np.ones(80),z.ravel()])
    cost_coefficients = np.linalg.lstsq(C,np.array(cost_estimates).ravel(),rcond=None)[0]
    records.append({"repetition":repetition,"true_demand":[.8,.5,-1.2],"estimate":estimate,"true_cost":[1,.2],"cost_estimate":cost_coefficients,
                    "sample_moments":B-A@estimate,"cluster_weight":W,"design_singular_values":np.linalg.svd(A,compute_uv=False),
                    "supply_status":supply_status,"counterfactuals":counterfactuals})
result = {"adaptation":"Five end-to-end40-market two-product economies; preference dispersion0.4 is maintained, common linear demand and supply costs estimated. This is a declared fixed-heterogeneity GMM fallback.",
          "population_restriction":"Cost instruments independent of utility shocks; E[Z*xi]=0. Markets independent; within-market moments clustered.",
          "computed_settings":{"integration":"401 midpoint normal quantiles","share_inversion_tolerance":1e-12,"market_size":1000,"weight":"Two-step cluster moment covariance"},
          "records":records,"mean_demand_estimate":np.mean([r["estimate"] for r in records],axis=0),
          "mean_cost_estimate":np.mean([r["cost_estimate"] for r in records],axis=0)}

result.update({"exercise":"7.18","seed":20261723,"evidence":"Simulated data",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

