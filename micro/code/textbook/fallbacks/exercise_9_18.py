#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 9.18; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261923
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
def plot(series, xlabel, ylabel):
    xs = np.concatenate([np.asarray(x) for _,x,_ in series])
    ys = np.concatenate([np.asarray(y) for _,_,y in series])
    lo,hi = float(ys.min()),float(ys.max())
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420"><rect width="640" height="420" fill="white"/>']
    for k,(name,x,y) in enumerate(series):
        points = " ".join(f"{60+520*(a-xs.min())/max(np.ptp(xs),1e-15):.2f},{340-260*(b-lo)/max(hi-lo,1e-15):.2f}" for a,b in zip(x,y))
        parts.append(f'<polyline points="{points}" fill="none" stroke="{["#155e75","#b45309","#7c3aed"][k%3]}"/><text x="70" y="{24+18*k}">{name}</text>')
    parts.append(f'<text x="240" y="400">{xlabel}</text><text x="10" y="75">{ylabel}</text><text x="60" y="365">{xs.min():.3g}</text><text x="560" y="365">{xs.max():.3g}</text><text x="5" y="340">{lo:.3g}</text><text x="5" y="100">{hi:.3g}</text></svg>')
    return "".join(parts)
M,R = 3000,5000; k = np.array([.15,-.05]); grid = np.linspace(.3,1.5,41)
data_rng = np.random.default_rng(np.random.SeedSequence([SEED,0]))
chosen = select(equilibria(data_rng.normal(size=(M,2)),k,.9),data_rng.random(M))
frequency = np.bincount(chosen,minlength=4)/M
criterion = lambda lo,hi: float(np.sum(np.maximum(lo-frequency,0)**2+np.maximum(frequency-hi,0)**2))
analytic = np.array([criterion(*bounds(k,d)) for d in grid]); rows = []
for replication in range(3):
    common = np.random.default_rng(np.random.SeedSequence([SEED,1,replication])).normal(size=(R,2))
    curves = {}
    for mode in ["common","fresh"]:
        curve = []
        for i,delta in enumerate(grid):
            eps = common if mode=="common" else np.random.default_rng(np.random.SeedSequence([SEED,2,replication,i])).normal(size=(R,2))
            masks = equilibria(eps,k,delta)
            lo = (masks&(masks.sum(1)==1)[:,None]).mean(0); hi = masks.mean(0)
            curve.append(criterion(lo,hi))
        curve = np.array(curve)
        curves[mode] = dict(criterion=curve,adjacent_differences=np.diff(curve),
                           second_difference_RMS=float(np.sqrt(np.mean(np.diff(curve,2)**2))),
                           analytic_RMSE=float(np.sqrt(np.mean((curve-analytic)**2))))
    rows.append(dict(replication=replication,curves=curves,
                     svg=plot([("Analytic",grid,analytic),("Common",grid,curves["common"]["criterion"]),
                               ("Fresh",grid,curves["fresh"]["criterion"])],"Competition","Violation criterion")))
result = dict(adaptation="Three recorded integration repeats with the same observed sample and ordered parameter slice.",
              markets=M,integration_draws=R,kappa=k,delta_grid=grid,observed_frequencies=frequency,
              analytic_criterion=analytic,rows=rows,seed_rule=dict(data=[SEED,0],common="[SEED,1,repeat]",fresh="[SEED,2,repeat,grid_index]"),
              limitation="Common finite indicator draws give reproducible step changes, not a differentiable objective or zero integration error.")

result.setdefault("evidence", "Simulated data")
result.update(exercise="9.18", seed=SEED,
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))

