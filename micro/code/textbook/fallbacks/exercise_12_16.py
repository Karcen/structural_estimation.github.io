#!/usr/bin/env python3
"""Self-contained fallback for Exercise 12.16."""
import json
import numpy as np
from scipy.special import expit, logit, logsumexp
SEED=20262221
rng=np.random.default_rng(SEED)
P0=np.array([[.8,.2],[.1,.9]]);P1=np.array([[.95,.05],[.7,.3]])
u0=np.array([0.,-.6]);u1=np.array([-2.,-1.2])

n=np.array([120,80,60,27]);prob=np.array([.002,.005,.03,.111])
s=rng.binomial(n,prob);s[:2]=0;raw=s/n
raw_logit=[None if v in [0.,1.] else float(logit(v)) for v in raw]
result=dict(counts=n.tolist(),replacements=s.tolist(),raw_probability=raw.tolist(),
            raw_log_odds=raw_logit,raw_boundary_meaning='Negative infinity for zero frequency',
            clip_001=logit(np.clip(raw,.001,.999)).tolist(),
            clip_01=logit(np.clip(raw,.01,.99)).tolist(),
            half_count=logit((s+.5)/(n+1)).tolist())
result.update(exercise='12.16',seed=SEED)
print(json.dumps(result,sort_keys=True,allow_nan=False))
