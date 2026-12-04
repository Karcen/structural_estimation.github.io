from pathlib import Path
import sys
import numpy as np
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'code/ch15'))
from ccp_tools import log_odds,softmax_binary,policy_transition,policy_value,best_response,policy_iteration

P0=np.array([[.8,.2],[.1,.9]])
P1=np.array([[.95,.05],[.7,.3]])
u0=np.array([0.0,-0.6])
u1=np.array([-2.0,-1.2])
beta=.92

def test_logodds_softmax_are_inverse():
    p=np.array([.02,.2,.5,.83,.98])
    np.testing.assert_allclose(softmax_binary(log_odds(p)),p,atol=1e-12)

def test_policy_transition_rows_sum_to_one():
    F=policy_transition(np.array([.2,.7]),P0,P1)
    np.testing.assert_allclose(F.sum(1),1.0,atol=1e-14)

def test_policy_value_linear_system_residual():
    V,res=policy_value(np.array([.2,.7]),u0,u1,P0,P1,beta)
    assert np.all(np.isfinite(V))
    assert res<1e-12

def test_policy_iteration_reaches_best_response_fixed_point():
    p,V,info=policy_iteration(np.array([.5,.5]),u0,u1,P0,P1,beta)
    br,_=best_response(p,u0,u1,P0,P1,beta)
    np.testing.assert_allclose(br,p,atol=2e-11)
    assert info['iterations']<500

def test_extreme_probabilities_amplify_logodds_error():
    h=1e-5
    mid=(log_odds(np.array([.5+h]))-log_odds(np.array([.5-h])))/(2*h)
    rare=(log_odds(np.array([.01+h]))-log_odds(np.array([.01-h])))/(2*h)
    assert rare[0] > 20*mid[0]
