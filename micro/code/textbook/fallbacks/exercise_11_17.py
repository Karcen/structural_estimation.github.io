#!/usr/bin/env python3
"""Complete two-state synthetic adaptation for Exercise 11.17."""
import json
import numpy as np
from scipy.special import expit, logit, logsumexp
from scipy.optimize import brentq, minimize
SEED = 20262122
rng = np.random.default_rng(SEED)
beta = .92
truth = np.array([1.3,.8]); q_true = .65

def model(theta,q):
    R,c = theta; p0 = expit(-R)
    f = lambda D: D-np.log(p0)+np.log(expit(-R+c-beta*(1-q)*D))
    D = brentq(f,-c/(1-beta*(1-q)),0.,xtol=1e-13)
    p = np.array([p0,expit(-R+c-beta*(1-q)*D)])
    V0 = (beta*q*D-np.log1p(-p0))/(1-beta); V = V0+np.array([0.,D])
    P0 = np.array([[1-q,q],[0.,1.]]); P1 = np.tile([1-q,q],(2,1))
    z = np.stack((-c*np.arange(2)+beta*P0@V,-R+beta*P1@V))
    residual = float(np.max(abs(logsumexp(z,axis=0)-V)))
    Q = (1-p[:,None])*P0+p[:,None]*P1
    mu = np.array([(1-q)*p[1],q]); mu /= mu.sum()
    assert residual<1e-10 and np.max(abs(mu@Q-mu))<1e-12
    return V,p,Q,mu,residual




records=[]
for multiplier in [.8,1.,1.2]:
    V,p,Q,mu,r=model(truth*np.array([multiplier,1.]),q_true)
    records.append(dict(multiplier=multiplier,replacement_rate=float(mu@p),mean_state=float(mu[1]),
                        bellman_residual=r,stationary_residual=float(np.max(abs(mu@Q-mu)))))
result=dict(scenarios=records)
result.update(exercise='11.17',seed=SEED,truth=truth.tolist(),discount=beta,transition_probability=q_true)
print(json.dumps(result,sort_keys=True,allow_nan=False))
