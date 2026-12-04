#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 8.17; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261822
rng = np.random.default_rng(SEED)
started = time.perf_counter()
from scipy.integrate import quad
n,L = 4,120000
values = rng.uniform(size=(L,n))
maximum = values.max(1); payments = []; rows = []
for reserve in [0.,.45]:
    active = values>=reserve
    bids = np.zeros_like(values)
    bids[active] = (n-1)*values[active]/n+reserve**n/(n*values[active]**(n-1))
    sale = maximum>=reserve
    payment = bids.max(1)
    direct = np.zeros(L)
    direct[sale] = (n-1)*maximum[sale]/n+reserve**n/(n*maximum[sale]**(n-1))
    assert np.max(abs(payment-direct))<1e-14 and np.all(payment[~sale]==0)
    sale_target = 1-reserve**n
    revenue_target = (n-1)/(n+1)*(1-reserve**(n+1))+reserve**n*(1-reserve)
    integral = quad(lambda v: ((n-1)*v/n+reserve**n/(n*v**(n-1)))*n*v**(n-1),max(reserve,1e-15),1)[0]
    assert abs(integral-revenue_target)<1e-12
    rows.append(dict(reserve=reserve,sold=int(sale.sum()),sale_probability=float(sale.mean()),
        revenue_given_sale=float(payment[sale].mean()),unconditional_revenue=float(payment.mean()),
        sale_target=sale_target,revenue_target=revenue_target,
        sale_MCSE=float(np.sqrt(sale.mean()*(1-sale.mean())/L)),
        revenue_MCSE=float(payment.std(ddof=1)/np.sqrt(L)),
        conditional_revenue_MCSE=float(payment[sale].std(ddof=1)/np.sqrt(sale.sum()))))
    payments.append(payment)
difference = payments[1]-payments[0]
result = dict(adaptation="Reserve equilibrium recomputed on common 120000 four-bidder uniform value vectors, using the mapped fallback seed.",
              auctions=L,bidders=n,rows=rows,paired_revenue_change=float(difference.mean()),
              paired_change_MCSE=float(difference.std(ddof=1)/np.sqrt(L)),
              data_sha256=hashlib.sha256(values.tobytes()).hexdigest(),
              limitation="Simulation differences from the analytic targets have sampling error; original seed 777 outputs remain separate.")

result.update(exercise="8.17", seed=SEED, evidence="Simulated data",
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))
