#!/usr/bin/env python3
"""Self-contained fallback for Exercise 12.17."""
import json
import numpy as np
from scipy.special import expit, logit, logsumexp
SEED=20262222
rng=np.random.default_rng(SEED)
P0=np.array([[.8,.2],[.1,.9]]);P1=np.array([[.95,.05],[.7,.3]])
u0=np.array([0.,-.6]);u1=np.array([-2.,-1.2])
def evaluate(p,beta):
    Q=(1-p[:,None])*P0+p[:,None]*P1
    reward=(1-p)*u0+p*u1-(1-p)*np.log1p(-p)-p*np.log(p)
    A=np.eye(2)-beta*Q;V=np.linalg.solve(A,reward)
    improved=expit(u1-u0+beta*(P1-P0)@V)
    residual=float(np.max(abs(A@V-reward)))
    return V,improved,residual,float(np.linalg.norm(np.linalg.inv(A),np.inf))
def optimal(beta):
    p=np.full(2,.5)
    for k in range(100):
        V,new,r,amp=evaluate(p,beta)
        if np.max(abs(new-p))<1e-12:
            return V,new,r,k+1
        p=new
    raise RuntimeError('Policy improvement did not converge')

V,p,r,k=optimal(.92);z=np.stack((u0+.92*P0@V,u1+.92*P1@V))
result=dict(evidence='Method schematic',
            dependencies=['NFXP: parameter search -> inner Bellman solve -> likelihood',
                          'MPEC: joint parameter/value search -> Bellman constraints -> likelihood',
                          'CCP: first stage -> inversion -> policy evaluation -> structural step'],
            numerical_illustration=dict(bellman_residual=float(np.max(abs(logsumexp(z,axis=0)-V))),
                                        fixed_policy_residual=evaluate(p,.92)[2]),
            diagram_contains_runtime_or_estimates=False)
result.update(exercise='12.17',seed=SEED)
print(json.dumps(result,sort_keys=True,allow_nan=False))
