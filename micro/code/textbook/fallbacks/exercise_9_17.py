#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 9.17; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261922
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
M = 3000
shocks = rng.normal(size=(M,2)); chosen = select(equilibria(shocks,[.15,-.05],.9),rng.random(M))
frequency = np.bincount(chosen,minlength=4)/M
axes = [np.linspace(-.3,.6,10),np.linspace(-.5,.4,10),np.linspace(.3,1.5,13)]
coarse = np.array(np.meshgrid(*axes,indexing="ij")).reshape(3,-1).T
def evaluate(points):
    rows = []
    for theta in points:
        lo,hi = bounds(theta[:2],theta[2])
        violations = np.maximum(np.r_[lo-frequency,frequency-hi],0)
        rows.append(dict(theta=theta,lower=lo,upper=hi,criterion=float(violations@violations),
                         moment_slacks=np.r_[frequency-lo,hi-frequency]))
    return rows
rows = evaluate(coarse)
best = min(rows,key=lambda r:r["criterion"])["theta"]
local_axes = [np.unique(np.clip(best[i]+np.linspace(-.05,.05,5),axes[i][0],axes[i][-1])) for i in range(3)]
local = np.array(np.meshgrid(*local_axes,indexing="ij")).reshape(3,-1).T
refined = evaluate(local); tolerance = 1e-12
accepted = np.array([r["theta"] for r in rows+refined if r["criterion"]<=tolerance]).reshape(-1,3)
projections = None if not len(accepted) else np.stack((accepted.min(0),accepted.max(0)),axis=1)
result = dict(adaptation="Analytic normal bounds on a coarse grid, then local refinement around its best criterion.",
              markets=M,observed_frequencies=frequency,axes=axes,coarse_rows=rows,refined_rows=refined,
              numerical_zero_tolerance=tolerance,accepted_points=accepted,projection_ranges=projections,
              minimum_criterion=min(r["criterion"] for r in rows+refined),
              target="Sample zero-violation outer region; empty grids remain empty.",
              limitation="Sampling noise and finite resolution can exclude a true parameter. No sharpness or confidence calibration is claimed.")

result.setdefault("evidence", "Simulated data")
result.update(exercise="9.17", seed=SEED,
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))

