#!/usr/bin/env python3
"""Self-contained fallback for Exercise 12.15."""
import json
import numpy as np
from scipy.special import expit, logit, logsumexp
SEED=20262220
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

records=[]
for beta in [.92,.99]:
    V,improved,r,amp=evaluate(np.array([.2,.7]),beta);opt=optimal(beta)
    records.append(dict(discount=beta,trial_values=V.tolist(),improved_policy=improved.tolist(),
                        optimal_values=opt[0].tolist(),optimal_policy=opt[1].tolist(),
                        updates=opt[3],inverse_amplification=amp,linear_residual=r))
result=dict(discount_comparison=records)
result.update(exercise='12.15',seed=SEED)
print(json.dumps(result,sort_keys=True,allow_nan=False))
