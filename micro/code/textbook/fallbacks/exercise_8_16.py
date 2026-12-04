#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 8.16; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261821
rng = np.random.default_rng(SEED)
started = time.perf_counter()
L,n,B = 160,4,199
auctions = .75*rng.uniform(size=(L,n))
def estimate(sample):
    sample = np.sort(sample.ravel())
    h = 1.06*sample.std(ddof=1)*len(sample)**(-.2)
    lower,upper = np.quantile(sample,[.15,.85])
    kept = sample[(sample>=lower)&(sample<=upper)]
    if h<=0 or not len(kept): return dict(valid=False,reason="zero bandwidth or empty interior")
    z = (kept[:,None]-sample)/h
    density = np.exp(-.5*z*z).mean(1)/(h*np.sqrt(2*np.pi))
    if not np.isfinite(density).all() or np.any(density<=0):
        return dict(valid=False,reason="nonfinite or nonpositive first-stage density")
    cdf = np.searchsorted(sample,kept,side="right")/len(sample)
    pseudo = kept+cdf/((n-1)*density)
    if not np.isfinite(pseudo).all(): return dict(valid=False,reason="nonfinite pseudo-values")
    return dict(valid=True,median=float(np.median(pseudo)),
                bandwidth=float(h),retained=len(kept),trimmed_fraction=1-len(kept)/len(sample))
baseline = estimate(auctions)
rows = []
for mode in ["bid","auction"]:
    draws = []
    for replication in range(B):
        entropy = [SEED,1 if mode=="bid" else 2,replication]
        generator = np.random.default_rng(np.random.SeedSequence(entropy))
        sample = auctions.ravel()[generator.integers(0,L*n,L*n)] if mode=="bid" else auctions[generator.integers(0,L,L)]
        fit = estimate(sample); fit.update(replication=replication,seed=entropy); draws.append(fit)
    valid = np.array([d["median"] for d in draws if d["valid"]])
    rows.append(dict(mode=mode,attempted=B,valid=len(valid),failed=B-len(valid),draws=draws,
                     bootstrap_SD=float(valid.std(ddof=1)),percentile_interval=np.quantile(valid,[.025,.975])))
result = dict(adaptation="Bootstrap a retained-interior pseudo-value median, repeating CDF, bandwidth, KDE and trimming in every draw.",
              auctions=L,bidders=n,auction_bid_vectors=auctions,baseline=baseline,rows=rows,
              sampling="Values are iid within and across auctions; no universal ordering of the two bootstrap SDs follows.",
              inference="Reported percentile intervals are a bootstrap diagnostic; no repeated-sample coverage claim is made.")

result.update(exercise="8.16", seed=SEED, evidence="Simulated data",
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))
