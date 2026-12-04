#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 9.14; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261919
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
M = 100000; k = np.array([.15,-.05]); delta = .9
shocks = rng.normal(size=(M,2))
uniforms = np.random.default_rng(np.random.SeedSequence([SEED,1])).random(M)
masks = equilibria(shocks,k,delta); chosen = select(masks,uniforms,.8)
lower = (masks&(masks.sum(1)==1)[:,None]).mean(0); upper = masks.mean(0)
frequency = np.bincount(chosen,minlength=4)/M
lo,hi = bounds(k,delta); mass = hi[1]-lo[1]
analytic = lo+np.array([0,.8*mass,.2*mass,0])
assert np.all(lower<=frequency) and np.all(frequency<=upper)
assert abs(frequency.sum()-1)<1e-14
result = dict(adaptation="Same 100000-market design with mapped fallback shocks and an independent selection stream.",
              markets=M,kappa=k,delta=delta,selection_probability=.8,selection_seed=[SEED,1],profiles=profiles,
              lower=lower,selected=frequency,upper=upper,analytic_lower=lo,analytic_upper=hi,
              analytic_selected=analytic,selected_MCSE=np.sqrt(frequency*(1-frequency)/M),
              selected_minus_population=frequency-analytic,multiplicity=float((masks.sum(1)>1).mean()),
              event_inclusion_violations=int(np.sum((frequency<lower)|(frequency>upper))),
              shocks_sha256=hashlib.sha256(shocks.tobytes()).hexdigest(),
              limitation="Finite-sample event inclusion is exact on these common markets; probability approximation still has Monte Carlo error.")

result.setdefault("evidence", "Simulated data")
result.update(exercise="9.14", seed=SEED,
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))
