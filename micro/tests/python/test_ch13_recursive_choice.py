import sys
from pathlib import Path
import numpy as np
from scipy.special import logsumexp
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'code/ch13'))
from recursive_choice import validate_transition,solve_soft_value,ccps,policy_transition,soft_bellman


def small_model():
    # A=2, S=3 synthetic recursive choice model
    P=np.array([
        [[0.8,0.2,0.0],[0.0,0.8,0.2],[0.0,0.0,1.0]],
        [[1.0,0.0,0.0],[1.0,0.0,0.0],[1.0,0.0,0.0]],
    ])
    u=np.array([[0.0,-0.2,-0.5],[-1.0,-1.0,-1.0]])
    return u,P


def test_transition_validation():
    u,P=small_model(); validate_transition(P)
    bad=P.copy(); bad[0,0,0]-=0.01
    try: validate_transition(bad)
    except ValueError: pass
    else: raise AssertionError('bad transition should fail')


def test_one_state_closed_form():
    beta=0.9
    P=np.ones((2,1,1)); u=np.array([[0.0],[1.0]])
    V,info=solve_soft_value(u,P,beta,tol=1e-13)
    truth=logsumexp([0.0,1.0])/(1-beta)
    assert abs(V[0]-truth)<2e-11
    assert info['bellman_residual']<2e-13


def test_ccps_add_up_and_match_one_state_softmax():
    beta=0.8; P=np.ones((2,1,1)); u=np.array([[0.0],[1.0]])
    V,_=solve_soft_value(u,P,beta)
    p=ccps(V,u,P,beta)
    expected=np.exp([0.0,1.0])/np.exp([0.0,1.0]).sum()
    assert np.allclose(p[:,0],expected,atol=1e-13)
    assert np.allclose(p.sum(axis=0),1.0)


def test_bellman_residual_and_policy_transition():
    u,P=small_model(); beta=0.95
    V,info=solve_soft_value(u,P,beta,tol=1e-12)
    assert info['bellman_residual']<2e-12
    p=ccps(V,u,P,beta)
    Pt=policy_transition(p,P)
    assert np.allclose(Pt.sum(axis=1),1.0,atol=1e-13)
    assert np.max(np.abs(soft_bellman(V,u,P,beta)-V))<2e-12


def test_tightening_stabilizes_policy_and_value():
    u,P=small_model(); beta=0.92
    V1,_=solve_soft_value(u,P,beta,tol=1e-9)
    V2,_=solve_soft_value(u,P,beta,tol=1e-12)
    p1=ccps(V1,u,P,beta); p2=ccps(V2,u,P,beta)
    assert np.max(np.abs(V1-V2))<2e-8
    assert np.max(np.abs(p1-p2))<2e-9


if __name__=='__main__':
    tests=[test_transition_validation,test_one_state_closed_form,test_ccps_add_up_and_match_one_state_softmax,test_bellman_residual_and_policy_transition,test_tightening_stabilizes_policy_and_value]
    for fn in tests:
        fn(); print('PASS',fn.__name__)
