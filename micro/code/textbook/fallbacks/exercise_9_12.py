#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 9.12; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261917
rng = np.random.default_rng(SEED)
started = time.perf_counter()
from scipy.special import ndtr
profiles = np.array([[0,0],[1,0],[0,1],[1,1]])
def equilibria(eps, k, delta, tol=1e-12):
    masks = np.zeros((len(eps),4),dtype=bool)
    for j,a in enumerate(profiles):
        valid = np.ones(len(eps),dtype=bool)
        for i in range(2):
            current = a[i]*(k[i]-delta*a[1-i]+eps[:,i])
            deviation = (1-a[i])*(k[i]-delta*a[1-i]+eps[:,i])
            valid &= current >= deviation-tol
        masks[:,j] = valid
    assert masks.any(1).all()
    return masks
def bounds(k, delta):
    a,b = ndtr(-np.asarray(k)),ndtr(delta-np.asarray(k))
    mass = np.prod(b-a)
    upper = np.array([a[0]*a[1],(1-a[0])*b[1],(1-a[1])*b[0],np.prod(1-b)])
    return upper-np.array([0,mass,mass,0]),upper
def select(masks, uniforms, probability=.8):
    out = masks.argmax(1)
    multiple = masks.sum(1)>1
    out[multiple] = np.where(uniforms[multiple]<probability,1,2)
    assert masks[np.arange(len(out)),out].all()
    return out
cases = np.array([[-1.,-.5],[.5,-.5],[-.5,.5],[1.5,1.2]])
unique = equilibria(cases,[0.,0.],1.)
assert np.array_equal(unique,np.eye(4,dtype=bool))
box = equilibria(np.array([[.2,.5]]),[.2,-.1],.8)
assert np.array_equal(box,[[False,True,True,False]])
shocks = rng.normal(size=(10000,2)); masks = equilibria(shocks,[.15,-.05],.9)
chosen = select(masks,rng.random(len(shocks)))
lower = (masks&(masks.sum(1)==1)[:,None]).mean(0); upper = masks.mean(0)
frequency = np.bincount(chosen,minlength=4)/len(chosen)
assert np.all(lower<=frequency) and np.all(frequency<=upper)
small = equilibria(shocks,[0.,0.],.4).sum(1)>1
large = equilibria(shocks,[0.,0.],1.).sum(1)>1
assert np.all(small<=large)
pre = equilibria(np.array([[-.2,.3]]),[0.,0.],1.)
post = equilibria(np.array([[-.2,.3]]),[.5,0.],1.)
assert pre[0,2] and post[0,1] and post[0,2] and not post[0,3]
lo,hi = bounds([.15,-.05],.9)
result = dict(adaptation="Five self-contained checks: multiplicity, unique regions, event bounds, competition and a reenumerated subsidy.",
              profiles=profiles,unique_case_sets=unique,multiplicity_case=box,
              lower=lower,selected=frequency,upper=upper,analytic_lower=lo,analytic_upper=hi,
              multiplicity_by_competition=[float(small.mean()),float(large.mean())],
              subsidy_pre=pre,subsidy_post=post,
              scope="Payoff comparisons and common synthetic markets; no empirical airline replication.")

result.setdefault("evidence", "Simulated data")
result.update(exercise="9.12", seed=SEED,
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))

