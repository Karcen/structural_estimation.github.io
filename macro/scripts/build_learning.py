# SPDX-License-Identifier: GPL-3.0-or-later
"""Build original bilingual lessons and Python-computed chapter experiments.

All displayed numeric results below are constructed teaching experiments, except
the reused RBC/NK equilibrium solvers and the saved household wage Jacobian.
This module does not fetch or estimate new historical data.
"""
from pathlib import Path
from dataclasses import replace
import argparse
import hashlib
import json
import sys

import numpy as np
from scipy.optimize import brentq
from scipy.special import logsumexp
from scipy.stats import norm, chi2

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "code"))
from structmacro import rbc, applications

SOURCE = ROOT / "web/learning"
OUT = ROOT / "interactive_html/data"
SEED = 20261114


def text(en, zh):
    return {"en": en, "zh": zh}


def formatted(value):
    value = float(value)
    if value == 0:
        return "0"
    if abs(value) < .001 or abs(value) >= 100000:
        return f"{value:.4e}"
    return f"{value:.4f}".rstrip("0").rstrip(".")


def control(en, zh, values, labels=None):
    return {"label": text(en, zh), "options": [
        {"value": float(v), "label": labels[i] if labels else formatted(v)}
        for i, v in enumerate(values)]}


def line(en, zh, values, dashed=False):
    return {"name": text(en, zh), "y": np.asarray(values, dtype=float).tolist(),
            "unit": "", "dashed": dashed}


def metric(key, en, zh, value, unit_en="", unit_zh=""):
    return {"key": key, "name": text(en, zh), "number": float(value),
            "value": formatted(value), "unit": text(unit_en, unit_zh)}


def experiments():
    labs = []

    def add(n, controls, default, equation, x_en, x_zh, y_en, y_zh):
        lab = {"id": f"lesson-{n:02d}", "chapter": n,
               "controls": controls, "default": default,
               "equation": equation, "xlabel": text(x_en, x_zh),
               "ylabel": text(y_en, y_zh), "cases": {},
               "backend": "scripts/build_learning.py",
               "comparison_series": {1:1,11:2,13:2,16:1,19:3,27:2}.get(n,0)}
        labs.append(lab)
        return lab

    def put(lab, indices, x, series, metrics, **extra):
        values = np.concatenate([np.asarray(s["y"]) for s in series])
        assert np.isfinite(values).all(), lab["id"]
        assert all(np.isfinite(m["number"]) for m in metrics), lab["id"]
        lab["cases"][":".join(map(str, indices))] = {
            "x": np.asarray(x, dtype=float).tolist(), "series": series,
            "metrics": metrics, "extent": [float(values.min()), float(values.max())],
            **extra}

    lab = add(1, [control("Causal effect $\\theta$", "财政干预效应 $\\theta$", [0,.25,.5,.75,1]),
                  control("Demand loading $\\lambda$", "需求因素载荷 $\\lambda$", [0,.5,1,1.5,2])], [2,2],
              r"g=\eta+u,\quad y=\theta g+\lambda\eta,\quad b_{OLS}=\theta+\frac{\lambda}{2}",
              "Spending change", "政府支出变化", "Output change", "产出变化")
    x = np.linspace(-2,2,81)
    for i, a in enumerate([0,.25,.5,.75,1]):
        for j, b in enumerate([0,.5,1,1.5,2]):
            put(lab,[i,j],x,[line("Intervention", "外生干预",a*x),line("Observational regression", "观测回归",(a+b/2)*x,True)],
                [metric("causal","Intervention slope","干预斜率",a),metric("ols","OLS slope","OLS 斜率",a+b/2),metric("gap","Slope difference","斜率差",b/2)])

    real = [.1,.25,.5,.75,1.]; prices = [0,.25,.5,.75,1.]
    lab=add(2,[control("Real growth per quarter (%)","季度实际增长率（%）",real),control("Price inflation per quarter (%)","季度价格涨幅（%）",prices)],[2,2],
            r"Y_t^N=P_tY_t^R,\qquad g_{annual}=100\left[\left(1+\frac{g_q}{100}\right)^4-1\right]",
            "Quarter","季度","Index (initial = 100)","指数（初始值为 100）")
    x=np.arange(21)
    for i,g in enumerate(real):
        for j,p in enumerate(prices):
            yr=100*(1+g/100)**x; pn=(1+p/100)**x
            put(lab,[i,j],x,[line("Real output index","实际产出指数",yr),line("Nominal output index","名义产出指数",yr*pn)],
                [metric("annual_real","Annual real growth","年度实际增长率",100*((1+g/100)**4-1),"%","%"),metric("nominal_q","Quarterly nominal growth","季度名义增长率",100*((1+g/100)*(1+p/100)-1),"%","%")])

    savings=[.1,.15,.2,.25,.3,.35,.4]; depreciations=[.04,.06,.08,.1,.12]
    lab=add(3,[control("Saving rate $s$","储蓄率 $s$",savings),control("Depreciation $\\delta$","折旧率 $\\delta$",depreciations)],[2,2],
            r"k_{t+1}=(1-\delta)k_t+sk_t^{0.33},\qquad k^*=\left(\frac{s}{\delta}\right)^{\frac{1}{1-0.33}}",
            "Period","时期","Capital per worker","人均资本")
    for i,s in enumerate(savings):
        for j,d in enumerate(depreciations):
            k=[.5]
            for _ in range(80):k.append((1-d)*k[-1]+s*k[-1]**.33)
            ks=(s/d)**(1/(1-.33))
            put(lab,[i,j],np.arange(81),[line("Capital path","资本路径",k),line("Steady-state capital","稳态资本",np.full(81,ks),True)],
                [metric("capital","Steady-state capital","稳态资本",ks),metric("consumption","Steady-state consumption","稳态消费",(1-s)*ks**.33)])

    betas=[.3,.45,.6,.75,.9]; taxes=[0,.05,.1,.2,.3]
    lab=add(4,[control("Discount factor $\\beta$","折现因子 $\\beta$",betas),control("Tax and pension $\\tau$","缴费与养老金 $\\tau$",taxes)],[2,2],
            r"c_1=1-\tau-s,\quad c_2=1.04s+\tau,\quad s^*=\max\left\{0,\frac{\beta(1-\tau)-\frac{\tau}{1.04}}{1+\beta}\right\}",
            "Saving choice","储蓄选择","Lifetime log utility","终身对数效用")
    for i,b in enumerate(betas):
        for j,t in enumerate(taxes):
            s=max(0,(b*(1-t)-t/1.04)/(1+b)); x=np.linspace(1e-5,1-t-1e-5,101)
            u=np.log(1-t-x)+b*np.log(1.04*x+t)
            put(lab,[i,j],x,[line("Utility over saving choices","不同储蓄选择的效用",u)],
                [metric("saving","Optimal saving","最优储蓄",s),metric("young_consumption","Young consumption","年轻期消费",1-t-s),metric("old_consumption","Old consumption","老年期消费",1.04*s+t)],event=s)

    rhos=[.1,.3,.5,.7,.85,.95]; sigmas=[.1,.2,.4,.6,.8]
    lab=add(5,[control("Persistence $\\rho$","持续性 $\\rho$",rhos),control("Innovation SD $\\sigma$","创新标准差 $\\sigma$",sigmas)],[4,1],
            r"x_t=\rho x_{t-1}+\sigma\varepsilon_t,\quad IRF_h=\sigma\rho^h,\quad \operatorname{Var}(x)=\frac{\sigma^2}{1-\rho^2}",
            "Horizon","响应期数","State response","状态响应")
    x=np.arange(41)
    for i,r in enumerate(rhos):
        for j,s in enumerate(sigmas):
            put(lab,[i,j],x,[line("One-SD innovation response","一个标准差创新的响应",s*r**x)],
                [metric("variance","Unconditional variance","无条件方差",s*s/(1-r*r)),metric("impact","Impact response","当期响应",s),metric("h12","Response at horizon 12","第 12 期响应",s*r**12)])

    lambdas=[.6,.8,1.,1.2,1.4]; rhos=[.2,.35,.5]
    lab=add(6,[control("Forward root $\\lambda$","前瞻变量的根 $\\lambda$",lambdas),control("State root $\\rho$","预定状态的根 $\\rho$",rhos)],[3,1],
            r"E_tq_{t+1}=\lambda q_t+x_t,\quad x_{t+1}=\rho x_t,\quad q_t=\frac{x_t}{\rho-\lambda}+a\lambda^t",
            "Date","日期","Forward variable $q$","前瞻变量 $q$")
    x=np.arange(21)
    for i,l in enumerate(lambdas):
        for j,r in enumerate(rhos):
            coefficient=1/(r-l); q=coefficient*r**x
            put(lab,[i,j],x,[line("Particular path ($a = 0$)","特解路径（$a = 0$）",q),line("Alternative path ($a = 0.1$)","另一条路径（$a = 0.1$）",q+.1*l**x,True)],
                [metric("coefficient","Particular-solution coefficient","特解系数",coefficient),metric("explosive","Roots outside unit circle","单位圆外的根数",int(l>1))])

    betas=[.9,.94,.96,.98]; grids=[20,40,80,160]
    lab=add(7,[control("Discount factor $\\beta$","折现因子 $\\beta$",betas),control("Capital grid points","资本网格点数",grids)],[1,1],
            r"V(k)=\max_{0<k'<k^{0.33}}\{\log(k^{0.33}-k')+\beta V(k')\},\quad k'_{exact}=0.33\beta k^{0.33}",
            "Current capital","当期资本","Next capital","下期资本")
    for i,b in enumerate(betas):
        for j,n in enumerate(grids):
            k=np.geomspace(.02,2,n); c=k[:,None]**.33-k[None,:]
            reward=np.full_like(c,-np.inf); feasible=c>0; reward[feasible]=np.log(c[feasible]); v=np.zeros(n)
            for iteration in range(4000):
                values=reward+b*v[None,:]; nxt=values.max(axis=1)
                residual=float(np.max(abs(nxt-v))); v=nxt
                if residual<1e-10:break
            else:raise RuntimeError("VFI did not converge")
            values=reward+b*v[None,:]; policy=k[values.argmax(axis=1)]; exact=.33*b*k**.33
            put(lab,[i,j],k,[line("Grid solution","网格解",policy),line("Exact policy","解析策略",exact,True)],
                [metric("policy_error","Maximum policy error","最大策略误差",np.max(abs(policy-exact))),metric("residual","Bellman residual","Bellman 残差",np.max(abs(values.max(axis=1)-v))),metric("iterations","Iterations","迭代次数",iteration+1)])

    future=[.2,.5,.8,1.2,1.6,2.]; limits=[0,.1,.2,.4,.6]
    lab=add(8,[control("Known future income","已知的未来收入",future),control("Borrowing limit $b$","借款上限 $b$",limits)],[3,1],
            r"a'_{u}=\frac{0.96(1+a_0)-\frac{y_2}{1.04}}{1+0.96},\quad a'=\max\{-b,a'_u\},\quad c_1=1+a_0-a'",
            "Initial assets","初始资产","Current consumption","当期消费")
    x=np.linspace(0,1,81)
    for i,y in enumerate(future):
        for j,b in enumerate(limits):
            au=(.96*(1+x)-y/1.04)/1.96; chosen=np.maximum(-b,au)
            put(lab,[i,j],x,[line("Constrained policy","有借款约束的策略",1+x-chosen),line("Unconstrained policy","无借款约束的策略",1+x-au,True)],
                [metric("consumption","Consumption at initial assets 0","初始资产为 0 时的消费",1-max(-b,(.96-y/1.04)/1.96)),metric("binding","Constraint binds at assets 0","初始资产为 0 时约束是否生效",int((.96-y/1.04)/1.96 < -b))])

    loadings=[.5,.75,1,1.5,2]; scales=[.25,.5,.75,1,1.5,2]
    lab=add(9,[control("Measurement loading $b$","观测载荷 $b$",loadings),control("Latent innovation SD $\\sigma$","潜在创新标准差 $\\sigma$",scales)],[2,3],
            r"y_t=bz_t,\quad z_t=0.8z_{t-1}+\sigma\varepsilon_t,\quad \gamma_h=\frac{(b\sigma)^2\,0.8^h}{1-0.8^2}",
            "Lag","滞后期数","Observable covariance","观测变量的协方差")
    x=np.arange(13)
    for i,b in enumerate(loadings):
        for j,s in enumerate(scales):
            put(lab,[i,j],x,[line("Autocovariance","自协方差",(b*s)**2*.8**x/(1-.8**2))],
                [metric("product","Observable innovation SD $b\\sigma$","观测创新标准差 $b\\sigma$",b*s),metric("variance","Observable variance","观测变量方差",(b*s)**2/(1-.8**2))])

    rhos=[.2,.4,.6,.7,.8,.9]; scales=[.3,.5,float(np.sqrt(.51)),.9,1.1]
    lab=add(10,[control("Candidate persistence $\\rho$","候选持续性 $\\rho$",rhos),control("Candidate innovation SD $\\sigma$","候选创新标准差 $\\sigma$",scales)],[2,2],
            r"\gamma_0=\frac{\sigma^2}{1-\rho^2},\quad\gamma_1=\rho\gamma_0,\quad Q=(\gamma_0-1)^2+(\gamma_1-0.7)^2",
            "Lag","滞后期数","Autocovariance","自协方差")
    x=np.arange(9)
    for i,r in enumerate(rhos):
        for j,s in enumerate(scales):
            v=s*s/(1-r*r)
            put(lab,[i,j],x,[line("Candidate model","候选模型",v*r**x),line("Teaching target","教学目标",.7**x,True)],
                [metric("objective","Moment objective $Q$","矩匹配目标函数 $Q$",(v-1)**2+(r*v-.7)**2),metric("variance","Model variance","模型方差",v),metric("lag1","Lag-one covariance","一阶自协方差",r*v)])

    variances=[.1,.25,.5,1.,2.]
    lab=add(11,[control("Prior variance $P$","先验方差 $P$",variances),control("Measurement variance $R$","测量噪声方差 $R$",variances)],[3,2],
            r"K=\frac{P}{P+R},\quad m=K,\quad V=\frac{PR}{P+R}",
            "Latent state","潜在状态","Probability density","概率密度")
    x=np.linspace(-4,5,241)
    for i,p in enumerate(variances):
        for j,r in enumerate(variances):
            k=p/(p+r);v=p*r/(p+r)
            put(lab,[i,j],x,[line("Prior","先验",norm.pdf(x,0,np.sqrt(p))),line("Normalized likelihood","归一化似然",norm.pdf(x,1,np.sqrt(r)),True),line("Posterior","后验",norm.pdf(x,k,np.sqrt(v)))],
                [metric("gain","Kalman gain","Kalman 增益",k),metric("posterior_variance","Posterior variance","后验方差",v)])

    means=[-.2,0,.3,.5,.7,1,1.2]; sizes=[20,50,100,200]
    draws=np.random.default_rng(SEED+12).normal(.5,1,200)
    lab=add(12,[control("Candidate mean $\\mu$","候选均值 $\\mu$",means),control("Sample size $n$","样本量 $n$",sizes)],[3,1],
            r"\widehat\mu=\bar y,\quad 2[\ell(\widehat\mu)-\ell(\mu)]=n(\mu-\bar y)^2",
            "Candidate mean","候选均值","Log likelihood relative to maximum","相对于最大值的对数似然")
    x=np.linspace(-.5,1.5,241); cutoff=-chi2.ppf(.95,1)/2
    for i,m in enumerate(means):
        for j,n in enumerate(sizes):
            avg=float(draws[:n].mean())
            put(lab,[i,j],x,[line("Profile log likelihood","剖面对数似然",-n*(x-avg)**2/2),line("95% likelihood cutoff","95% 似然阈值",np.full(len(x),cutoff),True)],
                [metric("likelihood_ratio","Likelihood-ratio statistic","似然比统计量",n*(m-avg)**2),metric("mean","Sample mean / MLE","样本均值 / 最大似然估计",avg),metric("standard_error","Standard error","标准误",1/np.sqrt(n))],event=m)

    prior_means=[-1,-.5,0,.5,1.]; prior_sds=[.1,.2,.5,1.,2.]
    lab=add(13,[control("Prior mean $m$","先验均值 $m$",prior_means),control("Prior SD $\\tau$","先验标准差 $\\tau$",prior_sds)],[2,2],
            r"V=\left(\frac{1}{\tau^2}+\frac{1}{0.2^2}\right)^{-1},\qquad m_{post}=V\left(\frac{m}{\tau^2}+\frac{0.5}{0.2^2}\right)",
            "Mean parameter","均值参数","Probability density","概率密度")
    x=np.linspace(-3,3,301)
    for i,m in enumerate(prior_means):
        for j,t in enumerate(prior_sds):
            v=1/(1/t**2+1/.2**2); post=v*(m/t**2+.5/.2**2)
            put(lab,[i,j],x,[line("Prior","先验",norm.pdf(x,m,t)),line("Normalized likelihood","归一化似然",norm.pdf(x,.5,.2),True),line("Posterior","后验",norm.pdf(x,post,np.sqrt(v)))],
                [metric("posterior_mean","Posterior mean","后验均值",post),metric("posterior_sd","Posterior SD","后验标准差",np.sqrt(v)),metric("log_evidence","Log marginal likelihood","对数边缘似然",norm.logpdf(.5,m,np.sqrt(t*t+.2**2)))])

    particles=[100,500,2000]; noise=[.15,.25,.5,.75,1.]
    particle_draws=np.random.default_rng(SEED+14).normal(size=(100,max(particles)))
    lab=add(14,[control("Number of particles $N$","粒子数 $N$",particles),control("Observation-noise SD","观测噪声标准差",noise)],[1,2],
            r"\widehat L=\frac{1}{N}\sum_{i=1}^N\varphi(1;x_i,s^2),\quad x_i\sim N(0,1),\quad L=\varphi(1;0,1+s^2)",
            "Independent replication","独立重复次数","Log likelihood estimate","对数似然估计值")
    x=np.arange(1,101)
    for i,n in enumerate(particles):
        for j,s in enumerate(noise):
            logw=norm.logpdf(1,particle_draws[:,:n],s); logs=logsumexp(logw,axis=1)-np.log(n)
            normalized=np.exp(logw-logsumexp(logw,axis=1)[:,None]);ess=1/(normalized**2).sum(axis=1)
            exact=float(norm.logpdf(1,0,np.sqrt(1+s*s)))
            put(lab,[i,j],x,[line("Particle estimate","粒子估计",logs),line("Exact log evidence","精确对数边缘似然",np.full(100,exact),True)],
                [metric("exact_log_evidence","Exact log evidence","精确对数边缘似然",exact),metric("log_variance","Sample variance of log estimates","对数估计的样本方差",logs.var(ddof=1)),metric("mean_ess","Mean effective particle count","平均有效粒子数",ess.mean()),metric("mean_bias","Mean log estimate minus exact","平均对数估计与精确值之差",logs.mean()-exact)])

    rhos=[.5,.65,.75,.85,.95]; scales=[.003,.005,.007,.009,.011]
    lab=add(15,[control("Technology persistence $\\rho_z$","技术持续性 $\\rho_z$",rhos),control("Technology innovation SD","技术创新标准差",scales)],[3,2],
            r"s_{t+1}=A(\theta)s_t+B(\theta)\varepsilon_{t+1},\quad y_t=Z(\theta)s_t",
            "Quarter after the innovation","创新发生后的季度","Percent deviation","百分比偏离")
    for i,r in enumerate(rhos):
        for j,s in enumerate(scales):
            solution=rbc.solve(replace(rbc.RBCParameters(),rho_z=r,sd_z=s));y=100*rbc.impulse_response(solution)["observations"]
            put(lab,[i,j],np.arange(len(y)),[line("Output","产出",y[:,0]),line("Consumption","消费",y[:,1]),line("Hours","工时",y[:,2])],
                [metric("output_impact","Impact output","产出当期响应",y[0,0],"%","%"),metric("euler_residual","Euler coefficient residual","Euler 方程系数残差",solution["euler_coefficient_residual"])])

    reactions=[1.1,1.5,2.,2.5,3.]; slopes=[.05,.075,.1,.15,.2]
    lab=add(16,[control("Inflation reaction $\\phi_\\pi$","通胀反应系数 $\\phi_\\pi$",reactions),control("Phillips slope $\\kappa$","Phillips 曲线斜率 $\\kappa$",slopes)],[1,2],
            r"\pi_t=0.99E_t\pi_{t+1}+\kappa x_t,\quad i_t=\phi_\pi\pi_t+0.125x_t+u_t",
            "Quarter","季度","Gap (%) / inflation (annualized pp)","缺口（%）/ 通胀（年化百分点）")
    for i,p in enumerate(reactions):
        for j,k in enumerate(slopes):
            response=applications.new_keynesian_irf(phi_pi=p,kappa=k)
            put(lab,[i,j],np.arange(40),[line("Output gap (%)","产出缺口（%）",100*response["gap"]),line("Inflation (annualized pp)","通胀（年化百分点）",400*response["inflation"])],
                [metric("inflation_impact","Impact inflation","通胀当期响应",400*response["inflation"][0],"annualized pp","年化百分点"),metric("gap_impact","Impact output gap","产出缺口当期响应",100*response["gap"][0],"%","%"),metric("residual","Equilibrium residual","均衡残差",response["residual"])])

    elasticities=[.05,.1,.15,.2,.3]; depreciation=[.02,.04,.06,.08,.1]
    lab=add(17,[control("Public-capital elasticity $\\eta$","公共资本弹性 $\\eta$",elasticities),control("Public depreciation $\\delta_g$","公共资本折旧率 $\\delta_g$",depreciation)],[1,2],
            r"\Delta G_0=0,\quad\Delta G_t=0.01(1-\delta_g)^{t-1}\ (t\ge1),\quad\Delta Y_t(\%)=100[(1+\Delta G_t)^\eta-1]",
            "Date","日期","Output response (%)","产出响应（%）")
    x=np.arange(41)
    for i,e in enumerate(elasticities):
        for j,d in enumerate(depreciation):
            dg=np.r_[0,.01*(1-d)**np.arange(40)];dy=100*((1+dg)**e-1)
            put(lab,[i,j],x,[line("Output from public capital","公共资本带来的产出响应",dy)],
                [metric("first_output","Output response at date 1","日期 1 的产出响应",dy[1],"%","%"),metric("output20","Output response at date 20","日期 20 的产出响应",dy[20],"%","%")],event=1)

    taxes=[0,.1,.2,.3,.4]; information=[0,1]
    lab=add(18,[control("Future tax $\\tau$","未来税收 $\\tau$",taxes),control("Information at date 0","日期 0 的信息",information,[text("Announced now","现在公布"),text("Surprise at date 1","日期 1 才获知")])],[2,0],
            r"s_{announced}=\frac{0.96-\frac{1-\tau}{1.04}}{1+0.96},\quad c_0=1-s,\quad c_1=1-\tau+1.04s",
            "Date","日期","Consumption (income units)","消费（收入单位）")
    baseline=(.96-1/1.04)/1.96
    for i,t in enumerate(taxes):
        for j,info in enumerate(information):
            saving=(.96-(1-t)/1.04)/1.96 if info==0 else baseline
            put(lab,[i,j],[0,1],[line("Selected information scenario","当前信息情景",[1-saving,1-t+1.04*saving]),line("No-tax baseline","无税基线",[1-baseline,1+1.04*baseline],True)],
                [metric("saving_change","Change in date-0 saving","日期 0 储蓄的变化",saving-baseline),metric("saving","Date-0 saving","日期 0 的储蓄",saving),metric("consumption0","Date-0 consumption","日期 0 的消费",1-saving)])

    capitals=[.8,1.,1.2,1.5,2.]; hours=[.7,.85,1.,1.15,1.3]
    lab=add(19,[control("End-point capital ratio","终点资本比值",capitals),control("End-point hours ratio","终点工时比值",hours)],[2,2],
            r"Y=ZK^{0.33}H^{0.67},\qquad Z=\frac{1.2}{K^{0.33}H^{0.67}}",
            "Constructed period","构造的时期","Ratio to initial value","相对于初始值的比值")
    x=np.arange(21)
    for i,k in enumerate(capitals):
        for j,h in enumerate(hours):
            z=1.2/(k**.33*h**.67)
            put(lab,[i,j],x,[line("Output","产出",1.2**(x/20)),line("Capital input contribution","资本投入贡献",k**(.33*x/20)),line("Hours input contribution","工时投入贡献",h**(.67*x/20)),line("TFP residual $Z$","TFP 残差 $Z$",z**(x/20))],
                [metric("tfp","End-point TFP residual $Z$","终点 TFP 残差 $Z$",z),metric("capital_contribution","Capital log contribution","资本的对数贡献",.33*np.log(k)),metric("hours_contribution","Hours log contribution","工时的对数贡献",.67*np.log(h))])

    tightness=[.5,.75,1.,1.5,2.]; separations=[.01,.02,.03,.04,.06]
    lab=add(20,[control("Labor-market tightness $\\theta$","劳动力市场紧张度 $\\theta$",tightness),control("Separation probability $s$","离职概率 $s$",separations)],[2,2],
            r"f=0.4\sqrt\theta,\quad u_{t+1}=u_t+s(1-u_t)-fu_t,\quad u^*=\frac{s}{s+f}",
            "Period","时期","Unemployment (%)","失业率（%）")
    for i,t in enumerate(tightness):
        for j,s in enumerate(separations):
            f=.4*np.sqrt(t);u=[.1]
            for _ in range(40):u.append(u[-1]+s*(1-u[-1])-f*u[-1])
            us=s/(s+f)
            put(lab,[i,j],np.arange(41),[line("Unemployment path","失业率路径",100*np.asarray(u)),line("Stationary unemployment","稳态失业率",np.full(41,100*us),True)],
                [metric("unemployment","Stationary unemployment","稳态失业率",100*us,"%","%"),metric("finding","Job-finding probability","找到工作的概率",f)])

    spreads=[.1,.3,.5,.7,.8]; assets=[0,.25,.5,1.,1.5]
    def consumption(a0,d):
        cash=1+a0
        def euler(a):return 1/(cash-a)-.96*1.04*.5*(1/(1-d+1.04*a)+1/(1+d+1.04*a))
        saving=0. if euler(0)>=0 else brentq(euler,0,cash-1e-10,xtol=1e-13)
        return cash-saving
    lab=add(21,[control("Future income spread $d$","未来收入波动幅度 $d$",spreads),control("Initial assets $a_0$","初始资产 $a_0$",assets)],[2,2],
            r"\frac{1}{c_0}=0.96(1.04)E\left[\frac{1}{y_1+1.04a'}\right]\quad\text{for }a'>0",
            "Initial assets","初始资产","Optimal current consumption","最优当期消费")
    x=np.linspace(0,2,81);safe=np.array([consumption(a,0) for a in x])
    for i,d in enumerate(spreads):
        risky=np.array([consumption(a,d) for a in x])
        for j,a in enumerate(assets):
            c=consumption(a,d)
            put(lab,[i,j],x,[line("Risky future income","未来收入有风险",risky),line("Certain future income","未来收入确定",safe,True)],
                [metric("consumption","Current consumption","当期消费",c),metric("saving","Saving choice","储蓄选择",1+a-c),metric("risk_difference","Consumption minus certainty case","消费与确定收入情形之差",c-consumption(a,0))],event=a)

    mobilities=[.05,.1,.25,.5,1.]; poor=[.2,.4,.5,.7,.9];pi=np.array([.5,.3,.2])
    lab=add(22,[control("Mobility $m$","流动参数 $m$",mobilities),control("Initial low-asset share $p$","初始低资产人群占比 $p$",poor)],[2,3],
            r"P=(1-m)I+m\mathbf1\pi,\quad\mu_{t+1}=\mu_tP,\quad\pi=(0.5,0.3,0.2)",
            "Number of updates","分布更新次数","Population share","人口占比")
    for i,m in enumerate(mobilities):
        for j,p in enumerate(poor):
            transition=(1-m)*np.eye(3)+m*np.tile(pi,(3,1));mu=[np.array([p,.6*(1-p),.4*(1-p)])]
            for _ in range(40):mu.append(mu[-1]@transition)
            mu=np.asarray(mu)
            put(lab,[i,j],np.arange(41),[line("Assets 0","资产为 0",mu[:,0]),line("Assets 1","资产为 1",mu[:,1]),line("Assets 2","资产为 2",mu[:,2])],
                [metric("distance","TV distance after 20 updates","更新 20 次后的总变差距离",.5*np.abs(mu[20]-pi).sum()),metric("mass_error","Maximum probability-mass error","最大概率质量误差",np.max(abs(mu.sum(axis=1)-1))),metric("stationary_mean","Stationary mean assets","稳态平均资产",pi@np.arange(3))])

    loadings=[0,.1,.2,.35,.5]; correlations=[0,.3,.6,.8,.95]
    data=np.random.default_rng(SEED+23).normal(size=(120,3));k,eta,eps=data.T
    lab=add(23,[control("Distribution loading $b$","分布因素载荷 $b$",loadings),control("Correlation of state summaries","状态概括量之间的相关系数",correlations)],[2,2],
            r"k' =0.8k+bd+0.05\varepsilon,\quad d=ck+\sqrt{1-c^2}\eta",
            "Held-out observation","留出样本观测序号","Next log capital","下一期对数资本")
    for i,b in enumerate(loadings):
        for j,c in enumerate(correlations):
            d=c*k+np.sqrt(1-c*c)*eta;y=.8*k+b*d+.05*eps
            restricted=np.column_stack([np.ones(120),k]);full=np.column_stack([restricted,d])
            fit1=np.linalg.lstsq(restricted[:80],y[:80],rcond=None)[0];fit2=np.linalg.lstsq(full[:80],y[:80],rcond=None)[0]
            p1=restricted[80:]@fit1;p2=full[80:]@fit2
            put(lab,[i,j],np.arange(1,41),[line("Realized outcome","实际生成的结果",y[80:]),line("Capital-only prediction","只用资本的预测",p1,True),line("Prediction with distribution summary","加入分布概括量的预测",p2)],
                [metric("restricted_rmse","Capital-only test RMSE","只用资本的留出样本 RMSE",np.sqrt(np.mean((p1-y[80:])**2))),metric("full_rmse","Augmented test RMSE","加入分布因素的留出样本 RMSE",np.sqrt(np.mean((p2-y[80:])**2))),metric("capital_slope","Capital-only fitted slope","只用资本时的估计斜率",fit1[1]),metric("training_restricted","Capital-only training SSE","只用资本的训练平方误差和",np.sum((restricted[:80]@fit1-y[:80])**2)),metric("training_full","Augmented training SSE","加入分布因素的训练平方误差和",np.sum((full[:80]@fit2-y[:80])**2))])

    jw=np.load(ROOT/"results/sequence_jacobians.npz")["Jw"]
    dates=[0,3,6,10,15,20,29];shocks=[.0025,.005,.01,.02]
    lab=add(24,[control("Date of wage change $s$","工资变化日期 $s$",dates),control("Wage perturbation","工资扰动幅度",shocks)],[3,2],
            r"dA_{t+1}=\sum_sJ^w_{t,s}dw_s,\qquad dA_0=0",
            "Date of asset holdings","资产持有日期","Asset response","资产响应")
    for i,s in enumerate(dates):
        for j,dw in enumerate(shocks):
            path=np.r_[0,jw[:,s]*dw]
            put(lab,[i,j],np.arange(len(path)),[line("Household assets","家庭资产",path),line("Unchanged baseline","不变的基线",np.zeros(len(path)),True)],
                [metric("next_assets","Date-1 asset response","日期 1 的资产响应",path[1]),metric("wage_derivative","Date-1 wage derivative $J^w_{0,s}$","日期 1 的工资导数 $J^w_{0,s}$",jw[0,s]),metric("initial_assets","Date-0 asset response","日期 0 的资产响应",path[0]),metric("peak","Maximum absolute response","最大绝对响应",np.max(abs(path)))],event=s)

    levies=[0,.05,.1,.2,.3];costs=[.05,.1,.15,.2,.25]
    lab=add(25,[control("Revenue levy $\\tau$","收入税率 $\\tau$",levies),control("Fixed operating cost $F$","固定经营成本 $F$",costs)],[2,2],
            r"n^*=[0.7(1-\tau)z]^{\frac{1}{0.3}},\quad\Pi=\frac{0.3}{0.7}n^*-F,\quad z^*=\frac{(\frac{0.7F}{0.3})^{0.3}}{0.7(1-\tau)}",
            "Firm productivity $z$","企业生产率 $z$","Profit / exit payoff","利润 / 退出后的收益")
    z=np.linspace(.4,2.2,121)
    for i,t in enumerate(levies):
        for j,f in enumerate(costs):
            n=(.7*(1-t)*z)**(1/.3);profit=.3/.7*n-f;cutoff=(.7*f/.3)**.3/(.7*(1-t));active=profit>=0
            put(lab,[i,j],z,[line("Profit from operating","继续经营的利润",profit),line("Payoff including exit","允许退出后的收益",np.maximum(0,profit),True)],
                [metric("cutoff","Operating productivity cutoff","继续经营的生产率门槛",cutoff),metric("active_share","Active share of grid types","网格类型中的经营比例",active.mean()),metric("survivor_z","Mean productivity of active types","经营类型的平均生产率",z[active].mean())],event=cutoff)

    feedbacks=[.1,.3,.5,.7,.9];steps=[.00001,.0001,.001,.01,.1,.2]
    def equilibrium(theta,k):return brentq(lambda v:v-np.tanh(theta+k*v),-1,1,xtol=1e-14)
    lab=add(26,[control("Feedback $\\kappa$","反馈系数 $\\kappa$",feedbacks),control("Difference step $h$","差分步长 $h$",steps)],[2,3],
            r"x=\tanh(\theta+\kappa x),\qquad\frac{dx}{d\theta}=\frac{1-x^2}{1-\kappa(1-x^2)}",
            "Parameter $\\theta$","参数 $\\theta$","Equilibrium $x$","均衡 $x$")
    x=np.linspace(-.8,.8,121)
    for i,k in enumerate(feedbacks):
        eq=equilibrium(.2,k);derivative=(1-eq*eq)/(1-k*(1-eq*eq));curve=[equilibrium(t,k) for t in x]
        for j,h in enumerate(steps):
            finite=(equilibrium(.2+h,k)-equilibrium(.2-h,k))/(2*h)
            put(lab,[i,j],x,[line("Equilibrium map","均衡映射",curve),line("Exact local tangent","精确局部切线",eq+derivative*(x-.2),True),line("Finite-difference tangent","有限差分切线",eq+finite*(x-.2),True)],
                [metric("equilibrium","Equilibrium at $\\theta = 0.2$","$\\theta = 0.2$ 时的均衡 $x$",eq),metric("derivative","Implicit derivative","隐函数导数",derivative),metric("finite_difference","Centered finite difference","中心有限差分",finite),metric("error","Absolute derivative error","导数的绝对误差",abs(finite-derivative))],event=.2)

    weights=[.1,.25,.5,.75,.9];policies=[0,.1,.25,.5,.75,.9,1.]
    lab=add(27,[control("Weight on model A","模型 A 的权重",weights),control("Candidate policy $p$","候选政策 $p$",policies)],[2,3],
            r"L_A(p)=p^2,\quad L_B(p)=(p-1)^2,\quad p_{Bayes}=1-w,\quad p_{minimax}=\frac{1}{2}",
            "Policy $p$","政策 $p$","Loss","损失")
    x=np.linspace(0,1,101)
    for i,w in enumerate(weights):
        for j,p in enumerate(policies):
            put(lab,[i,j],x,[line("Model A loss","模型 A 的损失",x*x),line("Model B loss","模型 B 的损失",(x-1)**2),line("Weighted expected loss","加权期望损失",w*x*x+(1-w)*(x-1)**2),line("Worst-case loss","最坏情形损失",np.maximum(x*x,(x-1)**2),True)],
                [metric("optimal_policy","Expected-loss optimal policy","期望损失最优政策",1-w),metric("expected_loss","Candidate expected loss","候选政策的期望损失",w*p*p+(1-w)*(p-1)**2),metric("worst_loss","Candidate worst-case loss","候选政策的最坏情形损失",max(p*p,(p-1)**2))],event=p)

    units=[1,2,4,10,100];errors=[-.1,-.05,0,.05,.1]
    lab=add(28,[control("Capital-unit multiplier $q$","资本单位换算倍数 $q$",units),control("Relative choice error $\\varepsilon$","选择的相对误差 $\\varepsilon$",errors)],[0,2],
            r"\widetilde k=qk,\quad\widetilde a=\frac{2}{\sqrt q},\quad\widetilde p=\frac{1}{q},\quad k^*=1",
            "Capital in original units","原单位下的资本","Payoff in original income units","原收入单位下的收益")
    x=np.r_[np.geomspace(1e-5,.1,65),np.linspace(.11,2,96)]
    for i,q in enumerate(units):
        for j,e in enumerate(errors):
            correct=2*np.sqrt(x)-x;wrong=2*np.sqrt(x)-q*x;kchoice=1+e
            put(lab,[i,j],x,[line("Correctly converted payoff","正确换算后的收益",correct),line("Unconverted-cost implementation","成本未换算的实现",wrong,True)],
                [metric("foc_error","FOC residual in original units","原单位下的一阶条件残差",abs(1/np.sqrt(kchoice)-1)),metric("choice","Approximate capital in original units","原单位下的近似资本选择",kchoice),metric("value_loss","Economic value loss","经济价值损失",1-(2*np.sqrt(kchoice)-kchoice)),metric("wrong_choice","Wrong-port capital in original units","错误移植所得的原单位资本",1/q**2)],event=kchoice)

    assert [lab["chapter"] for lab in labs]==list(range(1,29))
    return labs


def build(only_experiments=False):
    OUT.mkdir(exist_ok=True)
    labs=experiments()
    lessons=[]
    for lab in labs:
        path=SOURCE/"lessons"/f"{lab['chapter']:02d}.json"
        if only_experiments and not path.exists():
            lab.update(title=text(f"Chapter {lab['chapter']}",f"第 {lab['chapter']} 章"),
                       question=text("Explore the model","操作模型"),conditions=text("Teaching experiment","教学实验"))
            continue
        lesson=json.loads(path.read_text())
        assert lesson["chapter"]==lab["chapter"]
        assert len(lesson["prediction"]["options"])==3
        assert sum(o["correct"] for o in lesson["prediction"]["options"])==1
        assert 3<=len(lesson["steps"])<=5
        assert all(lesson["challenge"]["metric"] in {m["key"] for m in case["metrics"]} for case in lab["cases"].values())
        lab.update(title=lesson["title"],question=lesson["question"],conditions=lesson["setup"])
        lessons.append(lesson)
    payload={"lessons":lessons,"labs":labs,"evidence":"Constructed teaching experiments; numerical results computed in Python.","backend":"scripts/build_learning.py"}
    encoded=json.dumps(payload,ensure_ascii=False,separators=(",",":"),allow_nan=False)
    (OUT/"learning.json").write_text(encoded+"\n")
    (OUT/"learning.js").write_text("window.MACRO_LEARNING="+encoded+";\n")
    report={"status":"experiments built" if only_experiments else "passed", "lessons":len(lessons),"chapter_experiments":len(labs),
            "parameter_cases":sum(len(lab["cases"]) for lab in labs),"numerical_backend":"Python","seed":SEED,
            "source":"web/learning/lessons/*.json and scripts/build_learning.py", "data_sha256":hashlib.sha256(encoded.encode()).hexdigest(),
            "reused_scientific_sources":["code/structmacro/rbc.py","code/structmacro/applications.py","results/sequence_jacobians.npz"],
            "scope":"Original bilingual active-learning lessons. Manuscript reader remains a separate reference resource."}
    (ROOT/"build/validation").mkdir(parents=True,exist_ok=True)
    (ROOT/"build/validation/learning_build.json").write_text(json.dumps(report,indent=2)+"\n")
    return report


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--experiments-only",action="store_true")
    args=parser.parse_args()
    print(json.dumps(build(args.experiments_only),indent=2))
