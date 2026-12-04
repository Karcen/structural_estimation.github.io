#!/usr/bin/env python3
"""Self-contained synthetic calculation for Exercise 9.19; canonical outputs stay separate."""
import hashlib
import json
import platform
import time
from pathlib import Path
import numpy as np
import scipy
SEED = 20261924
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
M,B,level = 3000,399,.95
shocks = rng.normal(size=(M,2)); chosen = select(equilibria(shocks,[.15,-.05],.9),rng.random(M))
frequency = np.bincount(chosen,minlength=4)/M; sigma = np.sqrt(frequency*(1-frequency))
assert np.all(sigma>0)
bootstrap = []
for replication in range(B):
    entropy = [SEED,1,replication]
    generator = np.random.default_rng(np.random.SeedSequence(entropy))
    draw = chosen[generator.integers(0,M,M)]
    freq = np.bincount(draw,minlength=4)/M
    bootstrap.append(dict(replication=replication,seed=entropy,frequencies=freq,
                          statistic=float(np.max(np.sqrt(M)*abs(freq-frequency)/sigma))))
critical = float(np.quantile([r["statistic"] for r in bootstrap],level,method="higher"))
axes = [np.linspace(-.3,.6,19),np.linspace(-.5,.4,19),np.linspace(.3,1.5,13)]
grid = np.array(np.meshgrid(*axes,indexing="ij")).reshape(3,-1).T
rows = []
for theta in grid:
    lo,hi = bounds(theta[:2],theta[2])
    moments = np.r_[np.sqrt(M)*(lo-frequency)/sigma,np.sqrt(M)*(frequency-hi)/sigma]
    rows.append(dict(theta=theta,lower=lo,upper=hi,standardized_moments=moments,
                     statistic=float(moments.max()),accepted=bool(np.all(moments<=critical)),
                     near_binding_moments=np.where(abs(moments-critical)<=.15)[0]))
accepted = np.array([r["theta"] for r in rows if r["accepted"]]).reshape(-1,3)
true_lo,true_hi = bounds([.15,-.05],.9)
true_stat = float(np.max(np.r_[np.sqrt(M)*(true_lo-frequency)/sigma,np.sqrt(M)*(frequency-true_hi)/sigma]))
result = dict(adaptation="Resample complete independent market outcomes and invert a simultaneous four-profile probability band.",
              markets=M,bootstrap_attempts=B,bootstrap_valid=B,bootstrap_failed=0,bootstrap_draws=bootstrap,
              confidence_level=level,critical_value=critical,observed_frequencies=frequency,sigma=sigma,
              axes=axes,grid_rows=rows,accepted_points=accepted,true_parameter_statistic=true_stat,
              true_parameter_accepted=bool(true_stat<=critical),moment_order="Lower00,10,01,11 then upper00,10,01,11",
              probability_band=[np.maximum(0,frequency-critical*sigma/np.sqrt(M)),np.minimum(1,frequency+critical*sigma/np.sqrt(M))],
              coverage_target="Asymptotic simultaneous coverage of population-bound-compatible parameters on the searched domain when markets are iid, cell probabilities stay positive, and M and bootstrap replication count grow.",
              limitation="Finite bootstrap quantiles and a finite parameter grid approximate this rule; no finite-sample or repeated-sample coverage guarantee is claimed.")

result.setdefault("evidence", "Simulated data")
result.update(exercise="9.19", seed=SEED,
              canonical="Retained repository task and outputs are separate.",
              source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              runtime_seconds=time.perf_counter()-started,
              environment=dict(python=platform.python_version(), numpy=np.__version__, scipy=scipy.__version__))
print(json.dumps(result, indent=2, allow_nan=False, default=lambda x: x.tolist()))

