import json
import numpy as np
from scipy.special import roots_hermitenorm, softmax
from scipy.optimize import root
from scipy.special import ndtri
from pathlib import Path
import importlib.util
import hashlib
import scipy

ROOT=Path(__file__).resolve().parents[1]
module_spec=importlib.util.spec_from_file_location('answer_mnl',ROOT/'code/ch09/mnl.py')
mnl=importlib.util.module_from_spec(module_spec)
module_spec.loader.exec_module(mnl)
X,y,beta=mnl.simulate_mnl(n=1200,seed=2)
rng=np.random.default_rng(20261002)
gradient_checks=[]
for b in beta+rng.uniform(-.25,.25,size=(20,len(beta))):
 analytic=mnl.neg_score(b,X,y)
 numerical=np.empty_like(b)
 for k in range(len(b)):
  upper=b.copy();lower=b.copy();upper[k]+=1e-6;lower[k]-=1e-6
  numerical[k]=(mnl.neg_loglike(upper,X,y)-mnl.neg_loglike(lower,X,y))/(2e-6)
 gradient_checks.append({'parameter':b.tolist(),'max_absolute_error':float(np.max(np.abs(analytic-numerical))),
                         'max_scaled_error':float(np.max(np.abs(analytic-numerical)/np.maximum(1,np.maximum(np.abs(analytic),np.abs(numerical)))))})
assert max(x['max_absolute_error'] for x in gradient_checks)<2e-4

module_spec=importlib.util.spec_from_file_location('answer_blp',ROOT/'code/ch10/blp.py')
blp=importlib.util.module_from_spec(module_spec)
module_spec.loader.exec_module(blp)
diversion_checks=[]
for R in (500,2000,8000,32000):
 draws=ndtri((np.arange(R)+.5)/R)
 for xvec in (np.array([0.,1.,1.25]),np.array([0.,1.,-1.])):
  for sigma in (0.,1.5):
   recovered,info=blp.invert_shares(np.array([.25,.25,.2]),xvec,sigma,draws,tol=1e-13)
   base,s0,_=blp.random_coefficient_shares(recovered,xvec,sigma,draws)
   changed=recovered.copy();changed[1]-=.6
   s1,o1,_=blp.random_coefficient_shares(changed,xvec,sigma,draws)
   difference=np.r_[o1-s0,s1-base]
   assert abs(difference.sum())<1e-12 and info['max_log_share_residual']<3e-13
   diversion_checks.append({'draws':R,'x':xvec.tolist(),'sigma':sigma,'mean_utilities':recovered.tolist(),
                            'share_changes_outside_first':difference.tolist(),**info})
draws=np.random.default_rng(20260831).standard_normal(1201)
draws=(draws-draws.mean())/draws.std()
derivative_checks=[]
rng=np.random.default_rng(20261004)
for market in range(20):
 xvec=rng.normal(size=3);a=rng.normal(1.,.3,size=3);price=rng.uniform(.5,2.,size=3)
 alpha=rng.uniform(.7,1.8);sigma=rng.uniform(.2,1.2);d=a-alpha*price
 analytic=blp.price_jacobian(d,xvec,sigma,draws,alpha)
 numerical=np.column_stack([
  (blp.random_coefficient_shares(d-alpha*1e-6*np.eye(3)[k],xvec,sigma,draws)[0]
   -blp.random_coefficient_shares(d+alpha*1e-6*np.eye(3)[k],xvec,sigma,draws)[0])/(2e-6) for k in range(3)])
 derivative_checks.append(float(np.max(np.abs(analytic-numerical))))
assert max(derivative_checks)<2e-8
merger_checks=[]
a=np.array([1.4,1.32,.65]);cost=np.array([.52,.54,.45]);xvec=np.array([-.15,-.05,1.1])
def merger_foc(price):
 d=a-1.5*price
 s,_,_=blp.random_coefficient_shares(d,xvec,.45,draws)
 dsdp=blp.price_jacobian(d,xvec,.45,draws,1.5)
 return s-blp.omega_matrix(dsdp,np.array([0,0,2]))@(price-cost)
for start in ([.7,.8,.9],[1.,1.,1.],[2.,2.5,2.],[4.,3.,5.]):
 sol=root(merger_foc,np.array(start),method='hybr',tol=1e-10)
 residual=float(np.max(np.abs(merger_foc(sol.x))))
 accepted=bool(sol.success and residual<1e-9 and np.all(sol.x>cost))
 merger_checks.append({'start':start,'prices':sol.x.tolist(),'raw_success':bool(sol.success),'message':str(sol.message),
                       'max_foc_residual':residual,'nfev':int(sol.nfev),'accepted':accepted})
accepted_prices=[np.array(x['prices']) for x in merger_checks if x['accepted']]
merger_max_difference=max((float(np.max(np.abs(p-accepted_prices[0]))) for p in accepted_prices),default=None)

p=np.array([1.,2.,1.5,1.8,.9])
delta=np.array([.2,-.1,.1,.05,-.2])
nu,w=roots_hermitenorm(500);w=w/np.sqrt(2*np.pi)
def shares_jac(d,s):
 probs=softmax(np.column_stack((np.zeros(len(nu)),d[None,:]-s*nu[:,None]*p[None,:])),axis=1)[:,1:]
 shares=w@probs
 A=np.diag(shares)-np.einsum('r,rj,rk->jk',w,probs,probs)
 B=np.einsum('r,rj,rj->j',w,probs,nu[:,None]*(-p[None,:]+(probs@p)[:,None]))
 return shares,A,B
target,A,B=shares_jac(delta,.5)
der=-np.linalg.solve(A,B)
fd_errors={}
for h in (1e-3,1e-4,1e-5,1e-6):
 roots=[]
 for s in (.5-h,.5+h):
  sol=root(lambda d:shares_jac(d,s)[0]-target,delta,jac=lambda d:shares_jac(d,s)[1],tol=1e-12)
  assert np.max(np.abs(shares_jac(sol.x,s)[0]-target))<1e-12
  roots.append(sol.x)
 fd=(roots[1]-roots[0])/(2*h)
 fd_errors[str(h)]=float(np.max(np.abs(fd-der)/np.maximum(1,np.abs(der))))
P0=np.array([[.8,.2],[.1,.9]])
P1=np.array([[.4,.6],[.6,.4]])
V=np.linalg.solve(np.eye(2)-.9*P1,np.array([.2,.7]))
gap=.2+.9*(P1-P0)@V
assert np.all(gap>0)
J=np.linalg.solve(np.eye(2)-.9*P1,np.column_stack(([0,1],[1,1])))
record={'ch02_14':{'sample_size':1200,'sample_seed':2,'parameter_seed':20261002,'step':1e-6,'points':gradient_checks,
                  'max_absolute_error':max(x['max_absolute_error'] for x in gradient_checks),
                  'max_scaled_error':max(x['max_scaled_error'] for x in gradient_checks)},
        'ch07_13_15':{'integration_rule':'midpoint normal quantiles','cases':diversion_checks},
        'ch07_16':{'markets':20,'market_seed':20261004,'draw_seed':20260831,'draws':1201,'step':1e-6,'max_absolute_error':max(derivative_checks),'market_errors':derivative_checks},
        'ch07_17':{'cases':merger_checks,'max_difference_accepted_prices':merger_max_difference},
        'ch25_1':{'shares':target.tolist(),'derivative':der.tolist(),'fd_max_scaled_error':fd_errors,'share_jac_condition':float(np.linalg.cond(A))},
        'ch25_2':{'value':V.tolist(),'action1_gap':gap.tolist(),'value_jacobian':J.tolist(),'policy':[1,1]}}
record['provenance']={'numpy_version':np.__version__,'scipy_version':scipy.__version__,'sources':{str(p.relative_to(ROOT)):hashlib.sha256(p.read_bytes()).hexdigest() for p in [ROOT/'scripts/check_reference_answers.py',ROOT/'code/ch09/mnl.py',ROOT/'code/ch10/blp.py']}}
output=Path(__file__).resolve().parents[1]/'results/answers/benchmarks.json'
output.parent.mkdir(parents=True,exist_ok=True)
output.write_text(json.dumps(record,indent=2))
print(json.dumps(record,indent=2))
