#!/usr/bin/env python3
"""Self-contained fallback for Exercise 12.14."""
import json
import numpy as np
from scipy.special import expit, logit, logsumexp
SEED=20262219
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

p=np.array([.2,.7]);V,improved,r,amp=evaluate(p,.92)
z=np.stack((u0+.92*P0@V,u1+.92*P1@V)); rebuilt=expit(logit(improved))
step=1e-6; sensitivity=[float((logit(v+step)-logit(v-step))/(2*step)) for v in [.01,.5]]
opt=optimal(.92); Q=(1-p[:,None])*P0+p[:,None]*P1
assert r<1e-12 and np.max(abs(Q.sum(1)-1))<1e-12
result=dict(inversion_error=float(np.max(abs(rebuilt-improved))),linear_residual=r,
            policy_fixed_point_error=float(np.max(abs(evaluate(opt[1],.92)[1]-opt[1]))),
            boundary_sensitivity=sensitivity,optimal_policy=opt[1].tolist())
result.update(exercise='12.14',seed=SEED)
print(json.dumps(result,sort_keys=True,allow_nan=False))
