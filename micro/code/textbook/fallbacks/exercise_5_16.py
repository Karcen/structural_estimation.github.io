import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261521)
def plot(series, xlabel, ylabel, logarithmic=False):
    arrays = [(name, np.asarray(x), np.asarray(y)) for name, x, y in series]
    if logarithmic:
        arrays = [(name, np.log10(x), np.log10(np.maximum(y, 1e-300))) for name, x, y in arrays]
    xmin, xmax = min(x.min() for _, x, _ in arrays), max(x.max() for _, x, _ in arrays)
    ymin, ymax = min(y.min() for _, _, y in arrays), max(y.max() for _, _, y in arrays)
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="white"/>']
    for k, (name, x, y) in enumerate(arrays):
        points = " ".join(f"{60+520*(a-xmin)/(xmax-xmin):.2f},{340-260*(b-ymin)/max(ymax-ymin,1e-20):.2f}" for a, b in zip(x, y))
        parts.append(f'<polyline points="{points}" fill="none" stroke="{["#155e75","#b45309","#7c3aed"][k%3]}"/><text x="70" y="{24+18*k}">{name}</text>')
    parts.append(f'<text x="240" y="390">{xlabel}</text><text x="8" y="75">{ylabel}</text><text x="60" y="360">{xmin:.3g}</text><text x="540" y="360">{xmax:.3g}</text><text x="5" y="340">{ymin:.3g}</text><text x="5" y="85">{ymax:.3g}</text></svg>')
    return "".join(parts)
def clean(x):
    if isinstance(x, dict):
        return {str(k): clean(v) for k, v in x.items()}
    if isinstance(x, (list, tuple, np.ndarray)):
        return [clean(v) for v in x]
    if isinstance(x, (np.bool_,)):
        return bool(x)
    if isinstance(x, (np.integer,)):
        return int(x)
    if isinstance(x, (float, np.floating)):
        return float(x) if np.isfinite(x) else None
    return x

records = []
for kappa in [.9,.99,.999]:
    v = 0.0
    path = []
    for n in range(1,1000001):
        updated = kappa*v+1-kappa
        step = abs(updated-v)
        v = updated
        residual = abs(v-(kappa*v+1-kappa))
        if n<=10 or n%100 == 0:
            path.append([n,step,residual,abs(v-1)])
        if step<=1e-8:
            break
    error = abs(v-1)
    records.append({"kappa":kappa,"n":n,"step":step,"residual":residual,"true_error":error,
                    "residual_bound":residual/(1-kappa),"step_bound":kappa*step/(1-kappa),
                    "closed_form_error":kappa**n,"closed_form_difference":abs(v-(1-kappa**n)),
                    "path":path,"svg":plot([(name,[p[0] for p in path],[p[k] for p in path]) for name,k in [("step",1),("residual",2),("error",3)]],"Iteration","Magnitude",True)})
result = {"adaptation":"Known affine contraction, v*=1 and v0=0; same-final-iterate residual/step/error comparisons.",
          "stopping_rule":"last step<=1e-8","records":records}

result.update({"exercise":"5.16","seed":20261521,"evidence":"Deterministic model calculation",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

