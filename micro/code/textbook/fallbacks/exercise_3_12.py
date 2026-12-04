import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261317)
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

theta = np.linspace(-1, 1, 1001)
records = []
for power in [2, 3]:
    observation = float(rng.normal(0, 0.01))
    roots = [0.0] if power == 2 and observation < 0 else ([-np.sqrt(observation), np.sqrt(observation)] if power == 2 else [np.cbrt(observation)])
    curvature = []
    for candidate in roots:
        analytic = 2*(power*candidate**(power-1))**2 + 2*(candidate**power-observation)*power*(power-1)*candidate**(power-2)
        for h in [1e-2, 1e-3, 1e-4]:
            q = lambda t: (t**power-observation)**2
            numeric = (q(candidate+h)-2*q(candidate)+q(candidate-h))/h**2
            curvature.append({"root": candidate, "h": h, "analytic": analytic, "numeric": numeric})
    records.append({"power": power, "noise": observation, "candidates": roots, "exact_fit": observation >= 0 or power == 3,
                    "root_residuals": [r**power-observation for r in roots], "curvature": curvature,
                    "map_svg": plot([("observation map", theta, theta**power)], "Theta", "Q"),
                    "criterion_svg": plot([("squared distance", theta, (theta**power-observation)**2)], "Theta", "Criterion")})
result = {"adaptation": "Two noisy scalar observations at theta0=0, noise SD0.01, domain[-1,1].",
          "records": records, "population": "Square is noninjective on the symmetric domain; cube is injective; both inversions are nonregular at zero."}

result.update({"exercise": "3.12", "seed": 20261317, "evidence": "Simulated data",
               "canonical": "Retained repository version and original outputs are separate.",
               "source_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds": time.perf_counter() - started})
print(json.dumps(clean(result), indent=2, allow_nan=False))

