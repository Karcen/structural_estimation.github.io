#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 8.15; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261820
rng = np.random.default_rng(SEED)
started = time.perf_counter()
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
values = rng.uniform(size=(2500,4))
sample = np.sort((.75*values).ravel())
indices = np.arange(0,len(sample),20); x = sample[indices]; ranks = indices/len(sample)
inside = (ranks>=.15)&(ranks<.85)
base = 1.06*sample.std(ddof=1)*len(sample)**(-.2)
cdf = np.searchsorted(sample,x,side="right")/len(sample)
rows = []
for multiplier in [.5,.75,1.,1.25,1.5]:
    h = multiplier*base
    z = (x[:,None]-sample)/h
    density = np.exp(-.5*z*z).mean(1)/(h*np.sqrt(2*np.pi))
    assert np.isfinite(density).all() and np.all(density>0)
    pseudo = x+cdf/(3*density); error = pseudo-4*x/3
    rows.append(dict(multiplier=multiplier,bandwidth=h,interior_MAE=float(abs(error[inside]).mean()),
                     tail_MAE=float(abs(error[~inside]).mean()),trimmed_fraction=float((~inside).mean()),
                     pseudo_values=pseudo,errors=error))
assert all(row["trimmed_fraction"]==float((~inside).mean()) for row in rows)
result = dict(adaptation="One fixed synthetic sample and evaluation grid across all five bandwidths.",
              auctions=2500,bidders=4,base_bandwidth=base,ranks=ranks,evaluation_bids=x,rows=rows,
              error_svg=plot([("Interior",[r["multiplier"] for r in rows],[r["interior_MAE"] for r in rows]),
                             ("Tail",[r["multiplier"] for r in rows],[r["tail_MAE"] for r in rows])],"Bandwidth multiplier","MAE"),
              trim_rule="Retain empirical bid ranks 15 through 85 percent; density is not used to change the retained set.")

result.update(exercise="8.15", seed=SEED, evidence="Simulated data",
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))
