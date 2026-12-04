import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261417)
def make_x(n, generator):
    X = np.zeros((n, 3, 4))
    X[:, 1, 0] = 1
    X[:, 2, 1] = 1
    X[:, :, 2] = generator.normal(size=(n, 3))
    X[:, :, 3] = np.maximum(0.2, [1, 1.4, 1.8] + 0.12 * generator.normal(size=(n, 3)))
    return X
def probability(X, b):
    V = X @ b
    return np.exp(V - logsumexp(V, axis=-1, keepdims=True))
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

X = make_x(1200, rng)
truth = np.array([0.6, -0.25, 0.9, -1.1])
y = (rng.random(len(X))[:, None] > probability(X, truth).cumsum(1)).sum(1)
target = np.bincount(y, minlength=3)[1:]/len(y)
records = []
for points in [13, 25]:
    for match in np.linspace(.3,1.5,points):
        for price in np.linspace(-2,-.3,points):
            equations = lambda a: probability(X, np.r_[a,match,price]).mean(0)[1:]-target
            solution = root(equations, np.zeros(2), tol=1e-10)
            b = np.r_[solution.x,match,price]
            Z = X.copy()
            Z[:,1,3] *= 1.1
            records.append({"points":points,"match":match,"price":price,"constants":solution.x,"success":solution.success,
                            "message":solution.message,"residual":np.max(abs(equations(solution.x))),
                            "criterion":equations(solution.x)@equations(solution.x),"policy":probability(Z,b)[:,1].mean()})
accepted = [r for r in records if r["residual"] < 1e-8]
b = np.r_[accepted[-1]["constants"],accepted[-1]["match"],accepted[-1]["price"]]
h = 1e-5
J = np.column_stack([(probability(X,b+h*e).mean(0)[1:]-probability(X,b-h*e).mean(0)[1:])/(2*h) for e in np.eye(4)])
profiles = []
for direction in ["match","price"]:
    values = sorted(set(r[direction] for r in records if r["points"] == 25))
    minima = [min(r["criterion"] for r in records if r["points"] == 25 and r[direction] == v) for v in values]
    profiles.append({"direction":direction,"values":values,"criteria":minima,"svg":plot([(direction,values,minima)],direction,"Reoptimized share criterion")})
result = {"adaptation":"Reoptimize both ASCs at every slope pair; finite grid is not a sharp continuous set.",
          "records":records,"profiles":profiles,"moment_singular_values":np.linalg.svd(J,compute_uv=False),
          "policy_grid_range":[min(r["policy"] for r in accepted),max(r["policy"] for r in accepted)],
          "max_accepted_residual":max(r["residual"] for r in accepted),"failed_cells":len(records)-len(accepted)}

result.update({"exercise": "4.12", "seed": 20261417, "evidence": "Simulated data",
               "canonical": "Retained repository version and original outputs are separate.",
               "source_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds": time.perf_counter() - started})
print(json.dumps(clean(result), indent=2, allow_nan=False))

