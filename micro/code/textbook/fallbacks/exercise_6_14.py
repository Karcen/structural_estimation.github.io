import hashlib
import json
import time
from pathlib import Path
import numpy as np
from scipy.special import expit, logsumexp, roots_hermitenorm
from scipy.optimize import minimize, root, minimize_scalar, brentq

started = time.perf_counter()
rng = np.random.default_rng(20261619)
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
def loss(b, X, y):
    P = probability(X, b)
    V = X @ b
    value = np.sum(logsumexp(V, axis=1) - V[np.arange(len(y)), y])
    gradient = np.einsum("nj,njk->k", P, X) - X[np.arange(len(y)), y].sum(axis=0)
    return value, gradient
def fit(X, y, start=None, tolerance=1e-6):
    return minimize(loss, np.zeros(4) if start is None else start, args=(X, y),
                    jac=True, method="BFGS", options={"gtol": tolerance, "maxiter": 2000})
def generating_probability(X, sigma, nodes, remove=False):
    z,w = roots_hermitenorm(nodes)
    V = (X@np.array([.6,-.25,.9,-1.1]))[:,None,:]+sigma*z[None,:,None]*np.array([0,1,1])
    if remove:
        V = V[:,:,[0,2]]
    return np.einsum("nrj,r->nj",np.exp(V-logsumexp(V,axis=2,keepdims=True)),w/np.sqrt(2*np.pi))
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
for k,child in enumerate(np.random.SeedSequence(20261619).spawn(5)):
    generator = np.random.default_rng(child)
    X = make_x(1200,generator)
    V = X@np.array([.6,-.25,.9,-1.1])+.8*generator.normal(size=(len(X),1))*np.array([0,1,1])
    P = np.exp(V-logsumexp(V,axis=1,keepdims=True))
    y = (generator.random(len(X))[:,None] > P.cumsum(1)).sum(1)
    answer = fit(X,y)
    fitted = probability(X,answer.x)
    A = (X@answer.x)[:,[0,2]]
    removed = np.exp(A-logsumexp(A,axis=1,keepdims=True))
    evaluations = []
    for nodes in [128,256]:
        baseline = generating_probability(X,.8,nodes)
        counterfactual = generating_probability(X,.8,nodes,True)
        evaluations.append({"nodes":nodes,"baseline":baseline.mean(0),"removed":counterfactual.mean(0),
                            "gains":(counterfactual-baseline[:,[0,2]]).mean(0)})
    zero_error = np.max(abs(generating_probability(X,0,128)-probability(X,np.array([.6,-.25,.9,-1.1]))))
    assert zero_error < 1e-12
    iid_gains = (removed-fitted[:,[0,2]]).mean(0)
    records.append({"seed":child.generate_state(4),"estimate":answer.x,"success":answer.success,"message":answer.message,
                    "score":np.max(abs(loss(answer.x,X,y)[1])),"observed":np.bincount(y,minlength=3)/len(y),
                    "fitted":fitted.mean(0),"iid_gains":iid_gains,"DGP":evaluations,
                    "untargeted_error":iid_gains-evaluations[-1]["gains"],"sigma_zero_error":zero_error})
result = {"adaptation":"Five independent correlated-shock synthetic records, sigma_c0.8; iid MNL estimated anew and DGP integrated independently after removal.",
          "records":records,"mean_diversion_error":np.mean([r["untargeted_error"] for r in records],axis=0),
          "maximum_quadrature_difference":max(np.max(abs(r["DGP"][0]["gains"]-r["DGP"][1]["gains"])) for r in records)}

result.update({"exercise":"6.14","seed":20261619,"evidence":"Simulated data",
               "canonical":"Retained repository version and original outputs are separate.",
               "source_sha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
               "runtime_seconds":time.perf_counter()-started})
print(json.dumps(clean(result),indent=2,allow_nan=False))

