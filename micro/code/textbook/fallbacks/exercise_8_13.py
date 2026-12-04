#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 8.13; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261818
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
values = np.linspace(.01,1,120)
n = 4; bids = (n-1)*values/n
cdf = bids/(1-1/n)
density = np.full(len(bids),1/(1-1/n))
recovered = bids+cdf/((n-1)*density)
error = float(np.max(abs(recovered-values)))
assert error<1e-12 and np.all(np.diff(bids)>0)
# A bidder reporting type w wins with probability w**(n-1).
w = np.linspace(0,1,2001)
profits = (values[:,None]-(n-1)*w/n)*w**(n-1)
equilibrium_profit = (values-bids)*values**(n-1)
best_deviation_gain = float(np.max(profits.max(1)-equilibrium_profit))
assert best_deviation_gain<1e-12
result = dict(adaptation="Deterministic uniform-IPV inversion on the stated 120-point grid.",
              values=values,bids=bids,cdf=cdf,density=density,recovered=recovered,
              maximum_error=error,best_grid_deviation_gain=best_deviation_gain,
              inversion_svg=plot([("Value",values,values),("Bid",values,bids),("Recovered",values,recovered)],"Generating value","Value or bid"))
result["evidence"] = "Exact model calculation"

result.update(exercise="8.13", seed=SEED,
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))
