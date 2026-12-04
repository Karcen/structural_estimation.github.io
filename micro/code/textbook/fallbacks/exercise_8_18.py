#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 8.18; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
from math import comb
SEED = 20261823
rng = np.random.default_rng(SEED)
started = time.perf_counter()
N,tau,L = 4,.5,5000
values = rng.uniform(size=(L,N)); entry = values>=tau; counts = entry.sum(1)
cost = tau**N
type_grid = np.linspace(0,1,21)
surplus = tau**(N-1)*type_grid
for rivals in range(1,N):
    chance = comb(N-1,rivals)*(1-tau)**rivals*tau**(N-1-rivals)
    bid = tau+rivals*(type_grid-tau)/(rivals+1)
    surplus += chance*np.maximum(type_grid-bid,0)*np.clip((type_grid-tau)/(1-tau),0,1)**rivals
net = surplus-cost
oracle = np.where(type_grid<tau,tau**(N-1)*(type_grid-tau),(type_grid**N-tau**N)/N)
assert np.max(abs(net-oracle))<1e-14
assert np.all(net[type_grid<tau]<0) and np.all(net[type_grid>tau]>0)
assert abs(net[type_grid==tau][0])<1e-14
rows = []; pooled = []; true_values = []
for n in range(2,N+1):
    chosen = values[(counts==n)[:,None]&entry]
    slope = (n-1)/n
    bids = tau+slope*(chosen-tau)
    cdf = (bids-tau)/(slope*(1-tau)); density = 1/(slope*(1-tau))
    correct = bids+cdf/((n-1)*density)
    wrong = bids+cdf/((N-1)*density)
    assert np.max(abs(correct-chosen))<1e-12
    rows.append(dict(entrants=n,auctions=int((counts==n).sum()),submitted_bids=len(bids),
        correct_max_error=float(np.max(abs(correct-chosen))),wrong_potential_count_MAE=float(abs(wrong-chosen).mean()),
        correct_quantiles=np.quantile(correct,[.1,.5,.9]),wrong_quantiles=np.quantile(wrong,[.1,.5,.9])))
    pooled.extend(bids); true_values.extend(chosen)
sample = np.sort(pooled); idx = np.arange(0,len(sample),20); x = sample[idx]
h = 1.06*sample.std(ddof=1)*len(sample)**(-.2)
density = np.exp(-.5*((x[:,None]-sample)/h)**2).mean(1)/(h*np.sqrt(2*np.pi))
cdf = np.searchsorted(sample,x,side="right")/len(sample)
naive = x+cdf/((N-1)*density)
inside = (idx/len(sample)>=.15)&(idx/len(sample)<.85)
grid = np.linspace(0,1,11); entrant = np.sort(true_values)
result = dict(adaptation="Entry after values, entrant count revealed before bidding, no reserve; sole entrant bids zero.",
              potential_bidders=N,threshold=tau,sunk_entry_cost=cost,auctions=L,
              entry_type_grid=type_grid,entry_net_surplus=net,entry_surplus_oracle_error=float(np.max(abs(net-oracle))),
              entrant_count_histogram=np.bincount(counts,minlength=N+1),entrant_fraction=float(entry.mean()),
              sole_bid_zero_count=int((counts==1).sum()),stratified_recovery=rows,
              cdf_grid=grid,entrant_empirical_CDF=np.searchsorted(entrant,grid,side="right")/len(entrant),
              entrant_population_CDF=np.clip((grid-tau)/(1-tau),0,1),potential_population_CDF=grid,
              pooled_baseline_KDE_quantiles=np.quantile(naive[inside],[.1,.5,.9]),bandwidth=h,
              limitation="Below-threshold values are unobserved; pooled fixed-N inversion also ignores entrant-count-specific bidding. Sole-entrant point masses are excluded from this continuous KDE.")

result.update(exercise="8.18", seed=SEED, evidence="Simulated data",
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))
