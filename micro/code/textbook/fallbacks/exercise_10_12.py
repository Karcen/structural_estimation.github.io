#!/usr/bin/env python3
"""Self-contained synthetic fallback for Exercise 10.12."""
import json
import numpy as np
from scipy.special import logsumexp, expit
SEED = 20262017
rng = np.random.default_rng(SEED)

def solve(n=30, cost=4., stay=0., initial=0.):
    keep = stay*np.eye(n)+(1-stay)*np.eye(n)[np.minimum(np.arange(n)+1,n-1)]
    reset = np.zeros((n,n)); reset[:,0] = 1
    V = np.full(n, initial); path = []
    def values(v):
        return np.stack((-.08*np.arange(n)+.95*keep@v,-cost+.95*reset@v))
    for iteration in range(20000):
        updated = logsumexp(values(V),axis=0)
        residual = float(np.max(abs(updated-V))); path.append(residual)
        V = updated
        if residual < 1e-12:
            break
    z = values(V); p = expit(z[1]-z[0])
    residual = float(np.max(abs(logsumexp(z,axis=0)-V)))
    assert residual < 1e-11 and np.all((p>0)&(p<1))
    Q = (1-p[:,None])*keep+p[:,None]*reset
    A = Q.T-np.eye(n); A[-1] = 1
    b = np.zeros(n); b[-1] = 1
    mu = np.linalg.solve(A,b)
    assert np.min(mu)>-1e-12 and abs(mu.sum()-1)<1e-12
    return V,p,z,Q,mu,residual,path

V,p,z,Q,mu,r,path = solve(n=2)
constant = float(logsumexp([0.,-4.])/(1-.95))
single = 0.
for _ in range(2000):
    single = float(logsumexp([.95*single,-4.+.95*single]))
error = abs(single-constant)
perturbed = V+.001
residual = np.max(abs(logsumexp(z+.95*.001,axis=0)-perturbed))
assert error<1e-12 and .001<=residual/(1-.95)+1e-12
result = dict(exact_value=constant, exact_error=error, bellman_residual=r,
              transition_residual=float(np.max(abs(Q.sum(1)-1))),
              ccp_adding_up=float(np.max(abs((1-p)+p-1))),
              residual_error_bound=float(residual/(1-.95)))
result.update(exercise='10.12',seed=SEED)
print(json.dumps(result,sort_keys=True,allow_nan=False))
