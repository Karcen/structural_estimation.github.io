import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261419)
def make_x(n, generator):
    X = np.zeros((n, 3, 4))
    X[:, 1, 0] = 1
    X[:, 2, 1] = 1
    X[:, :, 2] = generator.normal(size=(n, 3))
    X[:, :, 3] = np.maximum(0.2, [1, 1.4, 1.8] + 0.12 * generator.normal(size=(n, 3)))
    return X
def integrate(X, theta, draws, weights=None):
    base = X[:, :, :3] @ np.array([0.6, -0.25, 0.9])
    V = base[:, None, :] + X[:, None, :, 3]*(theta[0]+theta[1]*draws[None,:,None])
    P = np.exp(V-logsumexp(V, axis=2, keepdims=True))
    return P.mean(1) if weights is None else np.einsum("nrj,r->nj", P, weights)
def moments(P, X, y):
    instrument = X[:, 1, 3]-X[:, 0, 3]
    quality = X[:, 2, 2]
    return np.array([np.mean((y==1)-P[:,1]), np.mean((instrument-instrument.mean())*((y==1)-P[:,1])),
                     np.mean((quality-quality.mean())*((y==2)-P[:,2]))])
def rc_data(seed):
    generator = np.random.default_rng(seed)
    X = make_x(600, generator)
    eta = generator.normal(size=len(X))
    V = X[:,:,:3] @ np.array([.6,-.25,.9]) + X[:,:,3]*(-1.1+.45*eta[:,None])
    P = np.exp(V-logsumexp(V,axis=1,keepdims=True))
    y = (generator.random(len(X))[:,None] > P.cumsum(1)).sum(1)
    return X,y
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

X,y = rc_data(20261418)
Z = X.copy()
Z[:,1,3] *= 1.1
z128,w128 = roots_hermitenorm(128)
z256,w256 = roots_hermitenorm(256)
records = []
profiles = []
for k in range(5):
    draws = np.random.default_rng(np.random.SeedSequence([20261419,k])).normal(size=1600)
    for R in [100,400,1600]:
        z = draws[:R]
        criterion = lambda theta: np.sum(moments(integrate(X,theta,z),X,y)**2)
        answer = minimize(criterion,[-1,.3],bounds=[(-3,-.1),(0,1.2)],method="L-BFGS-B",options={"ftol":1e-13,"gtol":1e-8})
        policy_mc = integrate(Z,answer.x,z)[:,1].mean()
        policy128 = integrate(Z,answer.x,z128,w128/np.sqrt(2*np.pi))[:,1].mean()
        policy256 = integrate(Z,answer.x,z256,w256/np.sqrt(2*np.pi))[:,1].mean()
        h = 1e-4
        J = np.column_stack([(moments(integrate(X,answer.x+h*e,z),X,y)-moments(integrate(X,answer.x-h*e,z),X,y))/(2*h) for e in np.eye(2)])
        records.append({"seed":[20261419,k],"R":R,"estimate":answer.x,"success":answer.success,"message":answer.message,
                        "criterion":answer.fun,"moments":moments(integrate(X,answer.x,z),X,y),"singular_values":np.linalg.svd(J,compute_uv=False),"near_boundary":bool(answer.x[1]<1e-4),
                        "policy_MC":policy_mc,"policy_GH128":policy128,"policy_GH256":policy256,"common_vector_criterion":criterion([-1.1,.45])})
        if k == 0:
            points = []
            for sigma in np.linspace(0,1.2,15):
                endpoint = minimize_scalar(lambda mu:criterion([mu,sigma]),bounds=(-3,-.1),method="bounded")
                points.append({"sigma":sigma,"mu":endpoint.x,"criterion":endpoint.fun,"success":endpoint.success,"message":endpoint.message})
            profiles.append({"R":R,"rows":points,"svg":plot([(str(R),[p["sigma"] for p in points],[p["criterion"] for p in points])],"Sigma","SMM profile; simulated data")})
changes = [{"seed":k,"from_R":a["R"],"to_R":b["R"],"parameter_change":b["estimate"]-a["estimate"],"policy_change":b["policy_GH256"]-a["policy_GH256"]}
           for k in range(5) for a,b in zip(records[3*k:3*k+2],records[3*k+1:3*k+3])]
result = {"adaptation":"Same observed random-price record as4.13; nested draws100,400,1600 with5 independent integration seeds and separate Gaussian quadrature.",
          "data_seed":20261418,"true_theta":[-1.1,.45],"weight":"Identity3","records":records,"adjacent_changes":changes,"profiles":profiles,
          "policy_dispersion":{str(R):np.std([r["policy_GH256"] for r in records if r["R"]==R],ddof=1) for R in [100,400,1600]},
          "maximum_quadrature_difference":max(abs(r["policy_GH128"]-r["policy_GH256"]) for r in records)}

result.update({"exercise": "4.14", "seed": 20261419, "evidence": "Simulated data",
               "canonical": "Retained repository version and original outputs are separate.",
               "source_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds": time.perf_counter() - started})
print(json.dumps(clean(result), indent=2, allow_nan=False))

