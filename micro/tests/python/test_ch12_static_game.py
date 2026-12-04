"""Regression tests for Chapter 12. All observations are SIMULATED DATA."""
import sys
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'code/ch12'))
from static_game import pure_equilibria, simulate_shocks, probability_bounds, select_outcomes, outcome_frequencies, multiplicity_probability


def test_multiplicity_box_has_two_asymmetric_equilibria():
    m=np.array([0.2,-0.1]); delta=0.8
    # choose eps strictly inside [-m_i, delta-m_i]
    eps=np.array([0.2,0.5])
    eq=pure_equilibria(m,delta,eps)
    assert set(eq)=={(1,0),(0,1)}


def test_unique_regions_match_analytic_examples():
    m=np.array([0.0,0.0]); d=1.0
    assert pure_equilibria(m,d,[-1.0,-0.5])==((0,0),)
    assert pure_equilibria(m,d,[0.5,-0.5])==((1,0),)
    assert pure_equilibria(m,d,[-0.5,0.5])==((0,1),)
    assert pure_equilibria(m,d,[1.5,1.2])==((1,1),)


def test_selected_frequencies_lie_inside_selection_free_bounds():
    shocks=simulate_shocks(100000,seed=991)
    m=np.array([0.15,-0.05]); d=0.9
    lo,hi,sets=probability_bounds(m,d,shocks)
    obs=outcome_frequencies(select_outcomes(sets,lambda_10=0.8,seed=123))
    for a in lo:
        assert lo[a]-2e-12 <= obs[a] <= hi[a]+2e-12


def test_competition_expands_multiplicity_region():
    shocks=simulate_shocks(80000,seed=88)
    m=np.array([0.0,0.0])
    p1=multiplicity_probability(m,0.4,shocks)
    p2=multiplicity_probability(m,1.0,shocks)
    assert p2 > p1 + 0.05


def test_subsidy_reenumerates_correspondence_not_mechanical_flip():
    eps=np.array([-0.2,0.3]); d=1.0
    base=pure_equilibria(np.array([0.0,0.0]),d,eps)
    post=pure_equilibria(np.array([0.5,0.0]),d,eps)
    assert base==((0,1),)
    assert set(post)=={(1,0),(0,1)}
    assert (1,1) not in post  # mechanically flipping player 1 would give a non-equilibrium outcome


if __name__=='__main__':
    tests=[test_multiplicity_box_has_two_asymmetric_equilibria,test_unique_regions_match_analytic_examples,test_selected_frequencies_lie_inside_selection_free_bounds,test_competition_expands_multiplicity_region,test_subsidy_reenumerates_correspondence_not_mechanical_flip]
    for fn in tests:
        fn(); print('PASS',fn.__name__)
