#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 9.15; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261920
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
M = 100000
shocks = rng.normal(size=(M,2)); uniforms = rng.random(M)
masks = equilibria(shocks,[.15,-.05],.9)
outcomes = [select(masks,uniforms,p) for p in [.8,.2]]
frequency = [np.bincount(y,minlength=4)/M for y in outcomes]
difference = frequency[1]-frequency[0]; mass = float((masks.sum(1)>1).mean())
counts = [profiles[y].sum(1) for y in outcomes]
assert np.array_equal(counts[0],counts[1])
assert difference[0]==0 and difference[3]==0 and abs(difference[1]+difference[2])<1e-14
changed = (outcomes[1]==1).astype(float)-(outcomes[0]==1)
result = dict(adaptation="Change only selection probability using the same shocks, equilibrium sets and uniforms.",
              markets=M,profiles=profiles,selection_probabilities=[.8,.2],frequencies=frequency,
              realized_profile_difference=difference,conditional_expected_difference=[0.,-.6*mass,.6*mass,0.],
              multiplicity=mass,paired_difference_MCSE=float(changed.std(ddof=1)/np.sqrt(M)),
              service_probability=float((counts[0]>0).mean()),mean_count=float(counts[0].mean()),
              count_invariance_violations=int(np.count_nonzero(counts[0]!=counts[1])),
              limitation="Randomized profile differences need not equal their conditional expectation; the count is exactly unchanged.")

result.setdefault("evidence", "Simulated data")
result.update(exercise="9.15", seed=SEED,
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))

