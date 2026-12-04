#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 9.16; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261921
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
M = 80000; k = np.array([0.,0.]); shocks = rng.normal(size=(M,2))
rows = []; previous = np.zeros(M,dtype=bool)
for delta in np.linspace(0,1.6,9):
    multiple = equilibria(shocks,k,delta).sum(1)>1
    a,b = ndtr(-k),ndtr(delta-k); probability = float(np.prod(b-a))
    phi = np.exp(-.5*(delta-k)**2)/np.sqrt(2*np.pi)
    derivative = float(phi[0]*(b[1]-a[1])+phi[1]*(b[0]-a[0]))
    assert np.all(previous<=multiple) and derivative>=0
    difference = multiple.astype(float)-previous.astype(float)
    rows.append(dict(delta=delta,simulated=float(multiple.mean()),analytic=probability,
                     discrepancy=float(multiple.mean()-probability),derivative=derivative,
                     MCSE=float(np.sqrt(multiple.mean()*(1-multiple.mean())/M)),
                     common_draw_increment=float(difference.mean()),
                     increment_MCSE=float(difference.std(ddof=1)/np.sqrt(M))))
    previous = multiple
result = dict(adaptation="Enumerate multiplicity on a nonnegative competition grid with fixed profit indices and common shocks.",
              markets=M,kappa=k,rows=rows,monotonicity_violations=0,
              limitation="Monotonicity holds with kappa fixed; moving the profit indices would change the comparison.")

result.setdefault("evidence", "Simulated data")
result.update(exercise="9.16", seed=SEED,
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))

