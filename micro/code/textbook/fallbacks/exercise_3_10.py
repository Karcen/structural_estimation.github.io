import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261315)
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

price = np.linspace(0, 2.5, 251)
rows = []
for a, b in [(0.5, 0.5), (2, 2)]:
    share = expit(a-b*price)
    rows.append({"alpha": a, "beta": b, "price": price, "share": share, "receipts": price*share,
                 "baseline": expit(a-b), "policy": expit(a-2*b), "policy_receipts": 2*expit(a-2*b),
                 "independent_error": abs(expit(a-2*b)-1/(1+np.exp(-(a-2*b))))})
assert all(r["baseline"] == 0.5 and r["independent_error"] < 1e-14 for r in rows)
result = {"adaptation": "Deterministic two-structure fare calculation; no empirical fare identification.",
          "curves": rows, "share_svg": plot([(str(r["beta"]), price, r["share"]) for r in rows], "Price", "Share"),
          "receipts_svg": plot([(str(r["beta"]), price, r["receipts"]) for r in rows], "Price", "Receipts")}

result.update({"exercise": "3.10", "seed": 20261315, "evidence": "Deterministic artificial example",
               "canonical": "Retained repository version and original outputs are separate.",
               "source_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds": time.perf_counter() - started})
print(json.dumps(clean(result), indent=2, allow_nan=False))

