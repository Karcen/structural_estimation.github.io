#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 8.14; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261819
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
bids = .75*values
order = np.argsort(bids.ravel()); indices = np.arange(0,len(order),20)
x = bids.ravel()[order[indices]]
auction_ids = order[indices]//4
ranks = indices/len(order)
h = 1.06*bids.std(ddof=1)*bids.size**(-.2)
z = (x[:,None]-bids.ravel())/h
density = np.exp(-.5*z*z).mean(1)/(h*np.sqrt(2*np.pi))
cdf = np.searchsorted(np.sort(bids.ravel()),x,side="right")/bids.size
assert np.isfinite(density).all() and np.all(density>0)
pseudo = x+cdf/(3*density)
truth = values.ravel()[order[indices]]
error = pseudo-truth
inside = (ranks>=.15)&(ranks<.85)
result = dict(adaptation="Same 2500-auction design with a separately mapped fallback seed; original seed 1101 is retained in the canonical task.",
              auctions=2500,bidders=4,auction_ids=auction_ids,bid_ranks=ranks,bids=x,pseudo_values=pseudo,
              generating_values=truth,bandwidth=h,interior_MAE=float(abs(error[inside]).mean()),
              tail_MAE=float(abs(error[~inside]).mean()),trimmed_fraction=float((~inside).mean()),
              signed_errors=error,rank_error_svg=plot([("Pseudo-value error",ranks,error)],"Bid rank","Signed error"),
              limitation="Gaussian density leaks beyond bounded support; these errors depend on this bandwidth and rank grid.")

result.update(exercise="8.14", seed=SEED, evidence="Simulated data",
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))
