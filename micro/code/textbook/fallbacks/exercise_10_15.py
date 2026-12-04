#!/usr/bin/env python3
"""Self-contained synthetic fallback for Exercise 10.15."""
import json
import numpy as np
from scipy.special import logsumexp, expit
SEED = 20262020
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

a = solve(); b = solve(stay=.2)
result = dict(baseline_policy=a[1].tolist(), changed_policy=b[1].tolist(),
              maximum_policy_change=float(np.max(abs(a[1]-b[1]))),
              cap_stay_probability=float(b[3][-1,-1]),
              bellman_residual=b[-2])
result.update(exercise='10.15',seed=SEED)
print(json.dumps(result,sort_keys=True,allow_nan=False))
