#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 8.12; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261817
rng = np.random.default_rng(SEED)
started = time.perf_counter()
from scipy.integrate import quad
v = np.linspace(.01,1,120)
rows = []
for n in [2,4,8]:
    b = (n-1)*v/n
    G,g = b*n/(n-1),np.full(len(b),n/(n-1))
    recovered = b+G/((n-1)*g)
    assert np.all(np.diff(b)>0) and np.all(b<v)
    assert np.max(abs(recovered-v))<1e-12
    rows.append(dict(n=n,identity_error=float(np.max(abs(recovered-v))),slope=(n-1)/n))
auctions = rng.uniform(size=(1000,4))
sample = np.sort((.75*auctions).ravel())
idx = np.arange(0,len(sample),20); x = sample[idx]
h = 1.06*sample.std(ddof=1)*len(sample)**(-.2)
g = np.exp(-.5*((x[:,None]-sample)/h)**2).mean(1)/(h*np.sqrt(2*np.pi))
G = np.searchsorted(sample,x,side="right")/len(sample)
estimate = x+G/(3*g); interior = (idx/len(sample)>=.15)&(idx/len(sample)<.85)
values = rng.uniform(size=(40000,4)); maximum = values.max(1)
reserve_rows = []
for r in [0.,.45]:
    sale = maximum>=r
    payment = np.zeros(len(values))
    payment[sale] = .75*maximum[sale]+r**4/(4*maximum[sale]**3)
    target = .6*(1-r**5)+r**4*(1-r)
    integral = quad(lambda t: (.75*t+r**4/(4*t**3))*4*t**3,max(r,1e-15),1)[0]
    assert abs(integral-target)<1e-12 and np.all(payment[~sale]==0)
    reserve_rows.append(dict(reserve=r,sale=float(sale.mean()),sale_target=1-r**4,
        revenue=float(payment.mean()),revenue_target=target,revenue_MCSE=float(payment.std(ddof=1)/np.sqrt(len(values)))))
result = dict(adaptation="Uniform IPV identity, first-stage kernel error, and reserve policy are three separate targets.",
              identity_rows=rows,kernel_bandwidth=h,interior_MAE=float(abs(estimate[interior]-4*x[interior]/3).mean()),
              kernel_target="Finite-sample density approximation, not an exact inversion identity.",
              reserve_rows=reserve_rows,policy_target="Simulated counterfactual with analytic population oracle.",
              institutions="Artificial uniform values do not validate a timber-auction specification.")

result.update(exercise="8.12", seed=SEED, evidence="Simulated data",
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))

