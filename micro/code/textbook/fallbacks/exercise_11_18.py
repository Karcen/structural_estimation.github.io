#!/usr/bin/env python3
"""Complete two-state synthetic adaptation for Exercise 11.18."""
import json
import numpy as np
from scipy.special import expit, logit, logsumexp
from scipy.optimize import brentq, minimize
SEED = 20262123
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

def estimate(panel,method='NFXP',smooth=.5):
    x,a,nxt = panel.T; eligible = (x==0)|(a==1)
    q = float(nxt[eligible].mean())
    n = np.bincount(x,minlength=2); s = np.bincount(x,weights=a,minlength=2)
    if not 0<q<1 or np.min(n)==0:
        return None
    if method=='CCP':
        p = (s+smooth)/(n+2*smooth); R = -logit(p[0])
        c = logit(p[1])+R+beta*(1-q)*(np.log(p[0])-np.log(p[1]))
        theta = np.array([R,c]); raw_success = True
    else:
        def loss(t):
            p = model(t,q)[1]
            return -np.mean(a*np.log(p[x])+(1-a)*np.log1p(-p[x]))
        fit = minimize(loss,truth,method='L-BFGS-B',bounds=[(.05,6.),(.05,4.)],
                       options=dict(ftol=1e-14,gtol=1e-8,maxiter=400))
        theta = fit.x; raw_success = bool(fit.success)
    if np.any(theta<=.05) or np.any(theta>=[6.,4.]):
        return None
    V,p,Q,mu,residual = model(theta,q)
    target = model(theta*np.array([.8,1.]),q)
    return dict(theta=theta.tolist(),q=q,raw_success=raw_success,
                bellman_residual=residual, policy=p.tolist(),
                target=[float(target[3]@target[1]),float(target[3][1])],
                policy_value=V.tolist(),state_counts=n.tolist())

raw=sample(); point=estimate(parse(raw)); B=49; draws=[]; failures=[]; duplicates=[]
for b in range(B):
    ids=rng.integers(len(raw),size=len(raw)); duplicates.append(len(raw)-len(np.unique(ids)))
    fit=estimate(parse(raw[ids]))
    if fit is None:
        failures.append(b)
    else:
        fit['scenarios']=[]
        for multiplier in [.8,1.,1.2]:
            v,p,Q,mu,r=model(np.array(fit['theta'])*[multiplier,1.],fit['q'])
            fit['scenarios'].append([float(mu@p),float(mu[1]),r])
        fit['replication']=b; draws.append(fit)
array=np.array([d['theta']+d['target'] for d in draws])
policy_intervals=np.quantile([d['policy'] for d in draws],[.025,.975],axis=0).T.tolist()
scenario_intervals=np.quantile([d['scenarios'] for d in draws],[.025,.975],axis=0).tolist()
result=dict(policy_intervals=policy_intervals,scenario_intervals=scenario_intervals,point=point,attempted=B,accepted=len(draws),rejected_ids=failures,
              duplicate_history_counts=duplicates,draws=draws,
              sd=array.std(0,ddof=1).tolist(),percentile_interval=np.quantile(array,[.025,.975],axis=0).T.tolist(),
              scope='Whole raw histories are reparsed under one fixed alignment rule; parser sensitivity is a separate experiment.')
result.update(exercise='11.18',seed=SEED,truth=truth.tolist(),discount=beta,transition_probability=q_true)
print(json.dumps(result,sort_keys=True,allow_nan=False))
