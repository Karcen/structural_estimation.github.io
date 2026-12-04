#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 9.13; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261918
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
axis = np.linspace(-1.4,1.4,181)
x,y = np.meshgrid(axis,axis)
shocks = np.column_stack((x.ravel(),y.ravel())); k = np.array([.2,.2]); delta = 1.
masks = equilibria(shocks,k,delta)
z = shocks+k
oracle = np.column_stack(((z<=0).all(1),(z[:,0]>=0)&(z[:,1]<=delta),
                          (z[:,1]>=0)&(z[:,0]<=delta),(z>=delta).all(1)))
discrepancies = int(np.count_nonzero(masks!=oracle))
assert discrepancies==0
codes = (masks*np.array([1,2,4,8])).sum(1).reshape(181,181)
colors = {1:"#dbeafe",2:"#a7f3d0",4:"#fde68a",6:"#c4b5fd",8:"#fecaca"}
parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 245"><rect width="260" height="245" fill="white"/>']
for row in range(181):
    for col in range(181):
        parts.append(f'<rect x="{40+col}" y="{190-row}" width="1" height="1" fill="{colors[int(codes[row,col])]}"/>')
parts.append('<text x="50" y="220">Shock 1: -1.4 to 1.4</text><text x="5" y="15">Shock 2: -1.4 to 1.4</text></svg>')
result = dict(adaptation="All four profiles checked by both firms' own-action deviations on the stated 181 by 181 grid.",
              evidence="Exact model classification",axis=axis,profile_bit_codes=codes,profiles=profiles,
              code_legend={"1":"00","2":"10","4":"01","6":"10 and 01","8":"11"},
              profile_grid_counts=masks.sum(0),equilibrium_count_histogram=np.bincount(masks.sum(1)),
              analytic_boundary_thresholds=[-.2,.8],classification_discrepancies=discrepancies,
              tie_tolerance=1e-12,correspondence_svg="".join(parts))

result.setdefault("evidence", "Simulated data")
result.update(exercise="9.13", seed=SEED,
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))
