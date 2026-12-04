#!/usr/bin/env python3
"""Complete two-state synthetic adaptation for Exercise 11.15."""
import json
import numpy as np
from scipy.special import expit, logit, logsumexp
from scipy.optimize import brentq, minimize
SEED = 20262120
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

def sample(M=80,T=25):
    p = model(truth,q_true)[1]; x = rng.integers(2,size=M)
    raw = np.zeros((M,T+1,2),int); raw[:,0,0] = x; raw[:,0,1] = -1
    for t in range(T):
        action = rng.random(M)<p[x]
        nxt = np.where(action| (x==0),rng.random(M)<q_true,1).astype(int)
        raw[:,t+1,0] = nxt; raw[:,t+1,1] = action; x = nxt
    return raw

def parse(raw):
    return np.stack((raw[:,:-1,0],raw[:,1:,1],raw[:,1:,0]),axis=2).reshape(-1,3)


panel = parse(sample()); x,a,nxt = panel.T
q = float(nxt[(x==0)|(a==1)].mean()); P0=np.array([[1-q,q],[0.,1.]]); P1=np.tile([1-q,q],(2,1))
def solve(t,tol,return_value=False):
    V=np.zeros(2)
    for _ in range(10000):
        z=np.stack((-t[1]*np.arange(2)+beta*P0@V,-t[0]+beta*P1@V)); W=logsumexp(z,axis=0)
        if np.max(abs(W-V))<tol:
            V=W; break
        V=W
    policy=expit((-t[0]+beta*P1@V)-(-t[1]*np.arange(2)+beta*P0@V))
    return (V,policy) if return_value else policy
records=[]
for tol in [1e-6,1e-8,1e-10,1e-12]:
    loss=lambda t: -np.mean(a*np.log(solve(t,tol)[x])+(1-a)*np.log1p(-solve(t,tol)[x]))
    fit=minimize(loss,truth,method='L-BFGS-B',bounds=[(.05,6),(.05,4)],options=dict(ftol=1e-14,gtol=1e-8))
    tight=lambda t: -np.mean(a*np.log(model(t,q)[1][x])+(1-a)*np.log1p(-model(t,q)[1][x]))
    h=1e-5; g=[(tight(fit.x+np.eye(2)[i]*h)-tight(fit.x-np.eye(2)[i]*h))/(2*h) for i in range(2)]
    inner_value,_=solve(fit.x,tol,return_value=True)
    inner_z=np.stack((-fit.x[1]*np.arange(2)+beta*P0@inner_value,-fit.x[0]+beta*P1@inner_value))
    inner_residual=float(np.max(abs(logsumexp(inner_z,axis=0)-inner_value)))
    inner_error=float(np.max(abs(inner_value-model(fit.x,q)[0])))
    assert inner_error<=inner_residual/(1-beta)+1e-10
    records.append(dict(tolerance=tol,theta=fit.x.tolist(),raw_success=bool(fit.success),
                        inner_bellman_residual=inner_residual,inner_value_error_inf=inner_error,
                        fresh_score_inf=float(np.max(np.abs(g))),fresh_bellman_residual=model(fit.x,q)[-1]))
result=dict(tolerance_sweep=records)
result.update(exercise='11.15',seed=SEED,truth=truth.tolist(),discount=beta,transition_probability=q_true)
print(json.dumps(result,sort_keys=True,allow_nan=False))
