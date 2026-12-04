#!/usr/bin/env python3
"""Complete two-state synthetic adaptation for Exercise 11.12."""
import json
import numpy as np
from scipy.special import expit, logit, logsumexp
from scipy.optimize import brentq, minimize
SEED = 20262117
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


raw = sample(4,8); panel = parse(raw)
manual = np.array([[raw[i,t,0],raw[i,t+1,1],raw[i,t+1,0]] for i in range(4) for t in range(8)])
assert np.array_equal(panel,manual)
x,a,nxt = panel.T; eligible = (x==0)|(a==1)
result = dict(buses=4,usable_rows=len(panel),replacements=int(a.sum()),
              increment_frequency=float(nxt[eligible].mean()),
              alignment_error=int(np.count_nonzero(panel-manual)),
              parser='First action is a placeholder; action on row t+1 governs transition from row t.')
result.update(exercise='11.12',seed=SEED,truth=truth.tolist(),discount=beta,transition_probability=q_true)
print(json.dumps(result,sort_keys=True,allow_nan=False))
