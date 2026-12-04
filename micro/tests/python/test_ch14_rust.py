from pathlib import Path
import sys
import numpy as np
import pytest
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'code/ch14'))
from structest import *
from structest.modern import jax_implicit_derivative_check
DATA = ROOT / 'data/ch14/raw/busdata1234.mat'

@pytest.fixture(scope='module')
def bundle():
    data = load_rust_bus_data(DATA, n_states=90)
    p = estimate_transition_probabilities(data)
    model = RustModel(RustParameters(n_states=90, transition_probs=tuple(p)))
    nfxp = estimate_nfxp(data, model)
    return data, model, nfxp

def test_data_benchmark(bundle):
    data, model, _ = bundle
    assert len(data) == 8156
    assert data.bus_id.nunique() == 104
    assert abs(data.decision.mean() - 0.0073565473) < 1e-8
    np.testing.assert_allclose(model.params.transition_probs,[0.34882295,0.63940657,0.01177048,0.0],atol=2e-8)

def test_transition_rows_sum_to_one(bundle):
    _, m, _ = bundle
    np.testing.assert_allclose(m.P_keep.sum(1), 1.0, atol=1e-12)
    np.testing.assert_allclose(m.P_replace.sum(1), 1.0, atol=1e-12)

def test_bellman_solution_and_residual_bound(bundle):
    _, m, _ = bundle
    V, pk, info = m.solve(9.75,2.63,representation='iv',tolerance=1e-10)
    Tv, _, _ = m.integrated_bellman(V,9.75,2.63)
    residual = np.max(np.abs(Tv-V))
    assert residual < 2e-10
    assert np.all((pk>0)&(pk<1))
    assert residual/(1-m.params.beta) < 2e-6

def test_nfxp_real_data_regression(bundle):
    _, _, r = bundle
    np.testing.assert_allclose(r['theta'], [9.75561,2.62759], atol=4e-3)
    assert abs(r['negative_mean_loglike']-0.03681341) < 3e-7
    assert np.max(np.abs(r['gradient'])) < 3e-5

def test_mpec_equivalence_numerically(bundle):
    data,m,n = bundle
    r=estimate_mpec(data,m,nfxp_start=n)
    np.testing.assert_allclose(r['theta'],n['theta'],atol=3e-4)
    assert abs(r['negative_mean_loglike']-n['negative_mean_loglike'])<2e-8
    assert r['constraint_supnorm']<1e-8

def test_jax_implicit_derivative_matches_analytic(bundle):
    pytest.importorskip('jax', reason='JAX is an optional cross-check dependency')
    _,m,n=bundle
    V,_,_=m.solve(*n['theta'],representation='iv')
    chk=jax_implicit_derivative_check(m,V,n['theta'])
    assert chk['max_abs_difference']<1e-7
