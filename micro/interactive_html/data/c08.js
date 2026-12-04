/* Bilingual chapter 08; preserved lesson and interaction identifiers. */
window.SE_P=window.SE_P||{};
window.SE_P["08"] = {
  "sub": {
    "zh": "1982–1990 年，美国林务局用一级价格密封投标拍卖出售伐木合同。档案里有出价、投标人数、林务局估价、面积与地块特征——但**没有**每家公司的价值。",
    "en": "Between 1982 and 1990 the U.S. Forest Service sold timber-harvesting contracts by first-price sealed-bid auction. The file records bids, bidder counts, the Forest Service appraisal, acreage and tract characteristics — but **not** each firm’s value."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "林务局档案里，每笔交易记录都写下出价、投标人数、估价与地块特征，却没有一处写着“这块地对你值多少”。制度还有两套支付规则：**一次性总付（lump-sum）**由投标人为地块报一个总额，并自负“实际出材量与估价不符”的风险；**按量计价（scaled）**则让公司报单位价格，最终按采伐时实测的材积付款。林务局会预先踏勘（cruise），而企业还可能对材积、成本、库存或下游销售掌握私人信息。",
        "en": "Every transaction in the Forest Service file records bids, bidder counts, appraisals and tract characteristics, yet nowhere does it record what the tract is worth to a firm. The institution had two payment rules: in a **lump-sum** sale a bidder offered a total payment and bore the risk that realized timber volume differed from the appraisal; in a **scaled** sale firms bid unit prices and payment used the volume measured at harvest. The Forest Service conducted a pre-sale cruise, and firms could hold private information about volume, costs, inventories, or downstream sales."
      }
    ],
    [
      "co",
      "motivation",
      {
        "zh": "设想两场拍卖里都出现了一个 75 的出价：一场只有 2 个投标人，另一场有 6 个。数字一样，**策略环境并不一样**——面对更多对手的投标人通常会压低得不同，因为中标的概率随出价而变。所以投标单上那个数字是**博弈产生的一个行动**，不是支付意愿的直接观测。Guerre–Perrigne–Vuong（GPV）反演做的正是：在明确的一级价格投标模型下，从**出价分布**里把一个私人价值还原出来。",
        "en": "Suppose two sales both contain a bid of 75. One has two bidders, the other six. The amounts match, but the strategic settings do not — a bidder facing more opponents usually shades differently, because the chance of winning changes with the bid. The number on the bid sheet is therefore an **action produced by a game**, not a direct observation of willingness to pay. The Guerre–Perrigne–Vuong (GPV) inversion does exactly this: under a specified first-price bidding model it recovers a private value from the **bid distribution**."
      }
    ],
    [
      "co",
      "prereq",
      {
        "zh": "本章沿用全书的证据纪律：制度叙述来自 Haile、Hong、Shum (2003)，而仓库里的图与计算来自 `code/ch11/auction.py`，用的是**四个投标人、均匀独立私人价值**的模型。图中每个数字都标注为 **SIMULATED DATA**，**不是**对某场木材拍卖的重建。",
        "en": "This chapter keeps the book’s evidence discipline: the institutional account comes from Haile, Hong and Shum (2003), while the figure and calculations come from `code/ch11/auction.py`, which uses a **four-bidder uniform independent-private-values** model. Every number there is labelled **SIMULATED DATA** and is **not** a reconstruction of any timber sale."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "出价是均衡选择，不是价值",
        "en": "The observed bid is an equilibrium choice"
      },
      "bl": [
        [
          "p",
          {
            "zh": "把拍卖编号为 $\\ell=1,\\dots,L$，第 $\\ell$ 场有 $n_\\ell$ 个参与投标人（$n_\\ell$ 即观测到的投标人数）。投标人 $i$ 的私人价值是 $V_{i\\ell}$，提交的出价是 $B_{i\\ell}$。研究者观测到出价与投标人数，若档案齐全还能看到拍卖协变量 $X_\\ell$。为了让反演的机制显形，先从一个狭窄的基准出发。",
            "en": "Index auctions by $\\ell=1,\\dots,L$; auction $\\ell$ has $n_\\ell$ participating bidders ($n_\\ell$ is the observed bidder count). Bidder $i$’s private value is $V_{i\\ell}$ and the submitted bid is $B_{i\\ell}$. The researcher observes bids and bidder counts, plus auction covariates $X_\\ell$ when those records exist. To expose the inversion, begin with a narrow baseline."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**假设（对称风险中性 IPV 基准）**：条件于拍卖协变量与投标人数，价值独立同分布，累计分布 $F$ 严格递增、密度 $f>0$ 于某区间；投标人风险中性，知道自己的价值、知道 $F$，并使用同一个严格递增的纯策略 $b=s_n(v)$；拍卖把标的判给出价最高者、按**其自己的出价**付款；基准中没有约束性的保留价。",
            "en": "**Assumption (symmetric risk-neutral IPV baseline):** conditional on auction covariates and bidder count, values are i.i.d. with a strictly increasing CDF $F$ and positive density $f$ on an interval; bidders are risk neutral, know their own value and $F$, and use the same strictly increasing pure strategy $b=s_n(v)$; the auction awards the object to the highest bidder at **that bidder’s own bid**; there is no binding reserve price in the baseline."
          }
        ],
        [
          "p",
          {
            "zh": "IPV 携带两条限制：**独立性**（价值条件于“可比拍卖”的界定变量后相互独立）与**对称性**（同一组内所有投标人共享同一个条件价值分布与策略）。均衡概念是上述不完全信息一级价格拍卖的**对称、严格递增 Bayes–Nash 均衡**。单调性把出价的序与价值的序绑在一起——这正是能让研究者用**出价分布**去认识**价值分布**的原因。",
            "en": "IPV carries two restrictions: **independence** (values are independent conditional on the variables used to define a comparable auction) and **symmetry** (the same conditional value distribution and strategy apply to every bidder in the group). The equilibrium concept is a **symmetric, strictly increasing Bayes–Nash equilibrium** of this incomplete-information first-price auction. Monotonicity links the rank of bids to the rank of values — precisely what lets a researcher learn about the **value** distribution from the **bid** distribution."
          }
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "出价能压低多少？",
        "en": "How much can a bidder shade?"
      },
      "bl": [
        [
          "p",
          {
            "zh": "固定一场有 $n$ 个投标人的拍卖。令 $G_n$ 与 $g_n$ 表示某个对手出价的均衡累计分布与密度。价值为 $v$、出价为 $b$ 的投标人，当其余 $n-1$ 个对手都出价低于 $b$ 时中标。期望利润是“中标后的利润”乘“中标概率”。",
            "en": "Fix an auction with $n$ bidders. Let $G_n$ and $g_n$ be the equilibrium CDF and density of an opponent’s bid. A bidder with value $v$ who submits $b$ wins when all $n-1$ opponents bid below $b$. Expected profit is profit conditional on winning times the winning probability."
          }
        ],
        [
          "eq",
          "\\Pi(b;v,n)=(v-b)G_n(b)^{n-1}",
          "期望利润：中标利润 $\\times$ 中标概率",
          "Expected profit: profit if winning times winning probability"
        ],
        [
          "deriv",
          [
            [
              "-G_n(b)^{n-1}+(v-b)(n-1)G_n(b)^{n-2}g_n(b)=0",
              "对内点最优处关于 $b$ 求导：第一项是“加价损失中标概率”的边际成本。",
              "Differentiate in $b$ at an interior optimum: the first term is the marginal cost of winning less often."
            ],
            [
              "v=b+\\frac{G_n(b)}{(n-1)g_n(b)}",
              "在 $G_n>0$、$g_n>0$ 处除以 $G_n(b)^{n-2}g_n(b)$，解出价值——这就是 **GPV 反演**。",
              "Divide by $G_n(b)^{n-2}g_n(b)$ where both terms are positive and solve for value — the **GPV inversion**."
            ]
          ]
        ],
        [
          "co",
          "intuition",
          {
            "zh": "第一项 $b$ 是中标时实际支付的金额；分式是**价值对出价的均衡加成（markup）**。为什么加成会随出价位置变化？因为**在出价分布稠密处**，抬高一点出价对中标概率的影响，比在稀疏处更大——所以最优压价幅度不同。注意**投标人数直接进入反演**：把 2 人场和 6 人场混在一起而不条件于 $n$，还原出来的就是另一个对象。",
            "en": "The first term $b$ is the amount actually paid on winning; the fraction is the **equilibrium markup of value over bid**. Why does the markup vary with location? Because a bid near a **dense** part of the bid distribution can be raised with a larger change in winning probability than a bid in a sparse part, so the optimal amount of shading differs. Note that the **bidder count enters the inversion directly**: pooling two-bidder and six-bidder auctions without conditioning on $n$ changes the recovered object."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（教材与本站均已按改正版呈现）。** 教材与本站原先都写：在出价分布**稠密处**抬高出价对中标概率的影响“比稀疏处更小”。这与反演式矛盾：中标概率为 $G_n(b)^{n-1}$，其导数 $(n-1)G_n(b)^{n-2}g_n(b)$ 与密度 $g_n$ 成正比，所以在稠密处（$g_n$ 大）抬高出价对中标概率的改变**更大**，均衡加成 $\\frac{G_n(b)}{(n-1)g_n(b)}$ 因而**更小**。上文已把“更小”改正为“更大”。",
            "en": "**Erratum (source and site now follow the corrected version).** The textbook and this site both wrote that raising a bid near a **dense** part of the bid distribution changes the winning probability by *less* than raising one in a sparse part. That contradicts the inversion: the winning probability is $G_n(b)^{n-1}$, whose derivative $(n-1)G_n(b)^{n-2}g_n(b)$ is proportional to the density $g_n$, so at a dense bid (large $g_n$) raising the bid changes the winning probability *more*, and the equilibrium markup $\\frac{G_n(b)}{(n-1)g_n(b)}$ is correspondingly *smaller*. The comparison above has been corrected to “larger”."
          }
        ],
        [
          "co",
          "formal",
          {
            "zh": "**命题（基准模型下的价值还原）**：在 IPV 基准假设下，若对称均衡策略可微且严格递增，则对每个满足 $G_n(b)>0$、$g_n(b)>0$ 的内点出价 $b$，逆均衡策略为 $s_n^{-1}(b)=b+\\dfrac{G_n(b)}{(n-1)g_n(b)}$。证明：严格单调使“出价 $b$”等价于“价值截点 $s_n^{-1}(b)$”，而一阶条件在均衡出价处成立，解出 $v$ 即得。**当观测出价来自不同的信息结构或不同的目标函数时，这个反演不成立。**",
            "en": "**Proposition (value recovery under the baseline):** under the IPV baseline, if the symmetric equilibrium strategy is differentiable and strictly increasing, then at every interior bid $b$ with $G_n(b)>0$ and $g_n(b)>0$ the inverse strategy is $s_n^{-1}(b)=b+\\dfrac{G_n(b)}{(n-1)g_n(b)}$. Proof: strict monotonicity makes a bid $b$ equivalent to the value cutoff $s_n^{-1}(b)$, and the first-order condition holds at the equilibrium bid; solving for $v$ gives the result. **The inversion is not valid when observed bids come from a different information structure or objective.**"
          }
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "一个有闭式解的基准",
        "en": "A benchmark with a closed-form answer"
      },
      "bl": [
        [
          "p",
          {
            "zh": "设价值是 $[0,1]$ 上独立均匀抽取。在没有约束性保留价的对称均衡中，策略是 $s_n(v)=\\frac{n-1}{n}v$：对每个 $v>0$，出价都低于价值；$n$ 越大，竞争把出价推向价值。该策略把价值映射为 $[0,\\frac{n-1}{n}]$ 上的均匀出价分布。",
            "en": "Let values be independent uniform draws on $[0,1]$. With no binding reserve, the symmetric equilibrium strategy is $s_n(v)=\\frac{n-1}{n}v$: the bid lies below the value for every $v>0$, and as $n$ grows competition pushes the bid toward the value. The strategy maps values into a uniform bid distribution on $[0,\\frac{n-1}{n}]$."
          }
        ],
        [
          "eq",
          "s_n(v)=\\frac{n-1}{n}v,\\qquad G_n(b)=\\frac{n}{n-1}b,\\qquad g_n(b)=\\frac{n}{n-1}",
          "均匀基准：策略、出价分布与密度",
          "Uniform benchmark: strategy, bid CDF and density"
        ],
        [
          "eq",
          "b+\\frac{b}{n-1}=\\frac{n}{n-1}b=v",
          "把出价分布代回反演，恒等还原价值",
          "Substituting the bid distribution back into the inversion returns the value exactly"
        ],
        [
          "co",
          "confusion",
          {
            "zh": "这个恒等式之所以有用，是因为**每个对象都已知**，所以它非常适合检验代码。但它**对木材价值是否均匀、是否私人，什么也没说**——把“教学模型里的恒等式成立”读成“观测拍卖满足 IPV”，是这类练习最常见的越界。",
            "en": "This identity is useful for testing code because **every object is known**. It says **nothing** about whether timber values are uniform or private. Reading “the identity holds in a teaching model” as “observed auctions satisfy IPV” is the most common overreach in this kind of exercise."
          }
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "一个可复现的模拟实验室",
        "en": "A worked simulated laboratory"
      },
      "bl": [
        [
          "p",
          {
            "zh": "仓库在四投标人均匀模型中取 $0.01$ 到 $1$ 之间的 120 个价值；均衡出价由上式给出 $b=0.75v$；代码把该出价送进解析的 $G_4$ 与 $g_4$，反演在每个绘图点都把原价值还原回来（只差浮点误差）。",
            "en": "The repository evaluates 120 values from $0.01$ to $1$ in the four-bidder uniform model; the equilibrium bid is $b=0.75v$; the code passes that bid through the analytic $G_4$ and $g_4$, and inversion returns the original value at every plotted point up to floating-point error."
          }
        ],
        [
          "eq",
          "v=0.40\\\\ \\Rightarrow\\\\ b=0.30,\\\\ G_4(0.30)=0.40,\\\\ g_4(0.30)=\\frac{4}{3}\\\\ \\Rightarrow\\\\ 0.30+\\frac{0.40}{3\\cdot(\\frac{4}{3})}=0.30+0.10=0.40",
          "$v=0.40$ 的完整算例：10 分的差额就是压价",
          "The worked case $v=0.40$: the ten-cent gap is bid shading"
        ],
        [
          "co",
          "extra",
          {
            "zh": "**练习（复现）**：对 $v=0.20$ 与 $v=0.80$ 复现上面算例中的数值计算。",
            "en": "**Exercise (replication).** Reproduce the numerical calculation in the worked-number equation for $v=0.20$ and $v=0.80$."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "这张图是一次**代数与实现检查**。在真实应用里，可观测对象是**出价**，不是横轴上的私人价值——**价值线之所以在这里可得，是因为模拟器把它造了出来**。此外该例的区间是归一化单位，**没有货币含义**。",
            "en": "The figure is an **algebra and implementation check**. In an application the observed object is the **bid**, not the private value on the horizontal axis — **the value line is available here only because the simulator created it**. The interval is a normalized unit with **no currency attached**."
          }
        ],
        [
          "vis",
          "auctionInversion",
          {
            "zh": "模拟实验室：四个投标人、均匀 IPV 下的出价与精确 GPV 反演",
            "en": "Simulated laboratory: bidding and exact GPV inversion in the four-bidder uniform IPV model"
          },
          {
            "note": {
              "zh": "调整投标人数 $n$ 与观察到的出价 $b$，看策略 $b=\\frac{n-1}{n}v$、出价分布 $G_n$、密度 $g_n$ 如何由同一个 $b$ 还原出价值，以及压价（$v-b$）随 $n$ 的变化。全部为 **SIMULATED DATA**。",
              "en": "Vary the bidder count $n$ and an observed bid $b$ to see how the strategy $b=\\frac{n-1}{n}v$, the bid CDF $G_n$ and density $g_n$ recover a value from the same $b$, and how shading ($v-b$) falls as $n$ rises. All **SIMULATED DATA**."
            }
          }
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "用估计量替代 $G_n$ 与 $g_n$",
        "en": "Replacing $G_n$ and $g_n$ with estimates"
      },
      "bl": [
        [
          "p",
          {
            "zh": "样本里研究者**不知道**出价分布。对投标人数为 $n$ 的拍卖，用经验分布估计 $G_n$、用核密度估计 $g_n$；在每个观测出价 $B_{i\\ell}$ 处得到**第一步伪价值（pseudo-value）**，第二步再去估计这些伪价值的分布或密度。",
            "en": "In a sample the researcher does not know the bid distribution. For auctions with bidder count $n$, an empirical CDF estimates $G_n$ and a kernel density estimator estimates $g_n$; at each observed bid $B_{i\\ell}$ this gives a **first-step pseudo-value**, and a second step then estimates the distribution or density of those pseudo-values."
          }
        ],
        [
          "eq",
          "\\widehat V_{i\\ell}:=B_{i\\ell}+\\frac{\\widehat G_n(B_{i\\ell})}{(n-1)\\widehat g_n(B_{i\\ell})}",
          "第一步伪价值：把估计的分布与密度代入反演",
          "First-step pseudo-value: plug estimated CDF and density into the inversion"
        ],
        [
          "co",
          "warn",
          {
            "zh": "**密度在分母上。** 一个几乎看不出变化的密度图，在 $\\widehat g_n$ 接近零处仍可能让伪价值剧烈跳动；而由于出价支撑有界，**边界偏倚**尤其明显。因此实证实现必须写明**带宽规则、修剪（trimming）规则，以及每条规则删掉了多少出价**——这些选择可以在“显示的出价密度看起来差不多”的情况下改变保留价计算。",
            "en": "**The density sits in a denominator.** Sampling noise that barely moves a density plot can still move a pseudo-value sharply where $\\widehat g_n$ is close to zero, and because bids have bounded support, **boundary bias** is pronounced. An empirical implementation therefore needs a **bandwidth rule, a trimming rule, and a record of how many bids each rule removes** — choices that can change a reserve-price calculation even when the displayed bid density looks similar."
          }
        ],
        [
          "p",
          {
            "zh": "协变量带来另一个决定：一条路是非参数地估计**条件**出价分布；另一条路先用第一步模型把出价“同质化”，再在可比组内做反演。**两条路都需要协变量与投标人数上有足够的重叠**——把拍卖称作“可比的”，并不会让它变得可比。本地测试含一个核密度练习：2,500 场四投标人模拟拍卖、种子 1101、均匀 DGP，只在内部区间上评估，要求伪价值平均绝对误差低于 $0.035$、Pearson 相关高于 $0.995$。**这些阈值检验的是该 DGP 下的代码，不是标准误，也不为观测拍卖的核选择背书。**",
            "en": "Covariates force another decision: one route estimates **conditional** bid distributions nonparametrically, another homogenizes bids with a first-step model and applies the inversion within comparable groups. **Either route needs enough overlap in covariates and bidder counts** — calling auctions comparable does not make them so. The local test suite includes a kernel exercise with 2,500 simulated four-bidder auctions (seed 1101, uniform DGP); it evaluates only an interior range and requires mean absolute pseudo-value error below $0.035$ with Pearson correlation above $0.995$. **Those thresholds check the code under its uniform DGP; they are not standard errors and do not validate a kernel choice for observed auctions.**"
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**勘误（教材与本站均已按改正版呈现）。** 教材与本站原先都把 $0.995$ 阈值称作“秩相关（rank correlation）”，但 `tests/python/test_ch11_auction.py` 实际用 `np.corrcoef` 计算的是 **Pearson 相关系数**；在种子 1101 的样本上它约为 $0.99996$（Spearman 秩相关为 $1.0$）。上文已改称 Pearson 相关；阈值与测试结论均不变。",
            "en": "**Erratum (source and site now follow the corrected version).** The textbook and this site both called the $0.995$ threshold a “rank correlation”, but `tests/python/test_ch11_auction.py` actually computes the **Pearson correlation** with `np.corrcoef`; on the seed-1101 sample it is about $0.99996$ (the Spearman rank correlation is $1.0$). The text above now says Pearson correlation; the threshold and the test's verdict are unchanged."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "抽样单位是拍卖，不是出价",
        "en": "The sampling unit is the auction"
      },
      "bl": [
        [
          "co",
          "confusion",
          {
            "zh": "在拍卖协变量固定、价值独立的严格条件 IPV 模型下，同一拍卖内出价条件独立。共同的潜在拍卖属性或拍卖层面抽样设计则可能需要聚类。拍卖是独立抽样单位时，应重抽完整拍卖的出价与协变量。每次 bootstrap 都要重做 CDF、密度、伪价值、第二步分布与目标；固定第一步估计会遗漏生成对象的不确定性。",
            "en": "Under the literal conditional IPV model with fixed auction covariates and independent values, bids within an auction are conditionally independent. Shared latent auction attributes or an auction-level sampling design can instead require clustering. When auctions are the independent sampling units, resample complete auctions with their bids and covariates. Each bootstrap must redo the CDF, density, pseudo-values, second-step distribution, and target; holding first-stage estimates fixed omits generated-object uncertainty."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**每个投标人数上的拍卖场数，比总出价条数更重要。** 如果只有寥寥几场拍卖有 6 个投标人，哪怕画出来的 6 人密度很平滑，它在统计上依然是脆弱的。实现记录应当报告：$L$、$n_\\ell$ 的分布、每组的出价条数、带宽、修剪率、以及 bootstrap 失败次数。",
            "en": "**The number of auctions at each bidder count matters more than the total bid count.** If only a few auctions have six bidders, a smooth six-bidder density can still be statistically fragile. An implementation record should report $L$, the distribution of $n_\\ell$, bids per group, bandwidths, trimming rates, and bootstrap failures."
          }
        ]
      ]
    },
    {
      "id": "estimation-workshop",
      "t": {
        "en": "From a bid file to an estimated value distribution",
        "zh": "从投标文件到估计的价值分布"
      },
      "bl": [
        [
          "p",
          {
            "en": "Keep complete auction identifiers, bids and covariates. Estimate individual-bid distributions within comparable payment rules, bidder counts and covariate groups. Winning bids alone have a different CDF. Recompute density, CDF, trimming, pseudo-values and the target in every whole-auction bootstrap draw.",
            "zh": "保留完整的拍卖编号、投标和协变量。在可比较的支付规则、投标人数和协变量组内估计个人投标分布；仅有获胜投标时 CDF 已改变。每次以整场拍卖为单位重抽样，都重新计算密度、CDF、修剪、伪价值和最终目标。"
          }
        ],
        [
          "eq",
          "\\Delta v(b)\\approx \\frac{\\Delta G(b)}{(n-1)g(b)}-\\frac{G(b)\\Delta g(b)}{(n-1)g(b)^2}",
          "反演的一阶敏感性",
          "First-order inversion sensitivity"
        ],
        [
          "p",
          {
            "en": "Thin density regions amplify density error by g(b)^{-2}. Compare the target and retained sample across bandwidth and support choices; a visually smooth density is not an uncertainty estimate.",
            "zh": "密度稀薄区域通过 g(b)^{-2} 放大密度误差。应比较带宽和支持处理下的目标及保留样本；视觉上平滑的密度并非不确定性估计。"
          }
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "当反演回答的是另一个博弈",
        "en": "When the inversion answers the wrong game"
      },
      "bl": [
        [
          "p",
          {
            "zh": "GPV 反演**完全依赖**前面那个支付与中标概率。若干改动会改变那条一阶条件：",
            "en": "The GPV inversion **rests entirely** on the payoff and winning probability above. Several changes alter that first-order condition:"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**风险厌恶**：效用函数递增且凹时，投标人最大化利润效用的期望。一阶条件取决于利润的效用水平和边际效用。套用风险中性反演，会把风险补偿归入另一种估值分布。",
              "en": "**Risk aversion:** with increasing concave utility, the bidder maximizes expected utility of profit. The first-order condition depends on the utility level and marginal utility of profit. Applying the risk-neutral inversion can attribute risk compensation to a different value distribution."
            },
            {
              "zh": "**共同价值（common values）**：中标本身传递了关于标的价值的信息——“所有对手出价都更低”这件事会改变投标人对价值的条件期望，于是期望利润里的 $v-b$ 不再是正确的支付对象。",
              "en": "**Common values:** winning conveys information about the object’s value — the event that every opponent bid lower changes the bidder’s conditional expectation, so $v-b$ is no longer the right payoff object."
            },
            {
              "zh": "**未观测的拍卖异质性**：即便投标人各自的价值条件独立，拍卖层面的共同成分也会让同场出价相依。",
              "en": "**Unobserved auction heterogeneity:** even when bidder-specific values are conditionally independent, a common auction-level component makes bids within an auction dependent."
            },
            {
              "zh": "**投标人不对称**与**串谋**：前者同时改变中标概率与反演形式，后者直接替换掉竞争性 Bayes–Nash 模型。",
              "en": "**Bidder asymmetry** and **collusion:** the former changes both the winning probability and the inversion; the latter replaces the competitive Bayes–Nash model outright."
            }
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "Haile–Hong–Shum (2003) 用**投标人数的变异**与伪价值分布去检验私人价值含义：在**按量计价**的拍卖中，结果一般**不拒绝**私人价值；在**一次性总付**中，证据对该模型**好坏参半**。这条证据**不足以**为所有木材拍卖签发 IPV 通行证。Athey–Haile (2002) 完整刻画了哪些拍卖记录能在私人价值与共同价值环境之间做出区分。",
            "en": "Haile, Hong and Shum (2003) use variation in **bidder counts** and pseudo-value distributions to test private-values implications: in **scaled** sales the results generally do **not** reject private values, while in **lump-sum** sales the evidence is **mixed** against that model. That evidence does **not** license an IPV assumption for every timber sale. Athey and Haile (2002) spell out which auction records can distinguish several private- and common-values environments."
          }
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "参与：投标人数到底在数什么",
        "en": "Participation and the meaning of bidder count"
      },
      "bl": [
        [
          "p",
          {
            "zh": "基准把观测到的 $n$ 当作**价值抽签之前**就固定的量。但在许多拍卖里，企业是在对自身价值或投标成本有所了解**之后**才决定要不要准备标书——于是“提交了标书的出价集合”是一个**被选择过的样本**。",
            "en": "The baseline treats the observed $n$ as fixed **before** values are drawn. In many auctions, however, firms decide whether to prepare a bid **after** learning something about their value or bidding cost — so the set of submitted bids is a **selected** sample."
          }
        ],
        [
          "co",
          "confusion",
          {
            "zh": "要把三个数分开：**潜在投标人数**、**实际投标人数**、以及**超过保留价的出价数**。保留价也会让低价值投标人干脆退出。**如果参与本身依赖私人信息，那么提交标书的出价分布就不等于总体价值分布。** 这时必须对进入过程建模，或条件于一组能让参与对“私人价值新息”外生的信息。林务局的情形很具体：准备一份针对地块的标书要踏勘木材、评估采伐成本、核对锯木厂产能——实证分析必须决定哪些变量进入价值方程、哪些单独影响进入。**本地的均匀模型没有这一参与阶段。**",
            "en": "Distinguish three counts: **potential bidders**, **actual bidders**, and **bids above a reserve**. A reserve price can also make a low-value bidder stay out. **If participation depends on private information, the distribution among submitted bids differs from the population value distribution.** The entry process must then be modeled, or the analysis must condition on information that makes participation exogenous with respect to the private-value innovation. The Forest Service setting makes this tangible: preparing a tract-specific bid can require inspecting timber, assessing harvest costs and checking mill capacity — so an empirical analysis must decide which variables belong in the value equation and which affect entry separately. **The local uniform code has no such participation stage.**"
          }
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "保留价同时改变成交概率与支付",
        "en": "Reserve prices change sale probability and payment"
      },
      "bl": [
        [
          "p",
          {
            "zh": "设卖方把保留价从 $r$ 改到 $r\\prime$。IPV 模型下的反事实必须在新规则下**重新求解投标或参与**。卖方**无条件**期望收入为：",
            "en": "Suppose the seller changes the reserve from $r$ to $r\\prime$. A counterfactual under the IPV model must recompute bidding or participation under the new rule. The seller’s unconditional expected revenue is:"
          }
        ],
        [
          "eq",
          "\\mathcal R(r):=\\E\\left[\\ind\\{V_{(n)}\\geq r\\}\\times\\text{中标支付}\\right]",
          "无条件收入：$V_{(n)}$ 为最高价值",
          "Unconditional revenue, with $V_{(n)}$ the highest value"
        ],
        [
          "eq",
          "\\Prb(V_{(n)}\\geq r)=1-r^n",
          "独立均匀价值下的成交概率",
          "Probability of sale under independent uniform values"
        ],
        [
          "co",
          "warn",
          {
            "zh": "**只报告“已成交拍卖里的中标价”，就丢掉了流拍事件。** 更高的保留价在一些成交场次里抬高支付，同时提高流拍概率——所以**收入曲线在最大值附近可能相当平坦**，即使“最优保留价”的点估计看起来很尖锐。本地测试模拟 120,000 场四投标人拍卖（种子 777）：在 $r=0.45$ 处核对模拟成交频率与 $1-0.45^4$、验证已成交支付不低于保留价，并发现无条件平均收入高于零保留价——**这是均匀 IPV DGP 内部的一次反事实，不是给林务局的保留价建议。**",
            "en": "**Reporting the winning bid only among sold objects drops the no-sale event.** A higher reserve raises payment in some sold auctions while increasing the chance of no sale — so the **revenue curve can be flat near its maximum** even when the point estimate of the maximizing reserve looks sharp. The local test simulates 120,000 four-bidder auctions (seed 777): at $r=0.45$ it checks the simulated sale frequency against $1-0.45^4$, verifies that sold-auction payments meet the reserve, and finds higher mean unconditional revenue than at a zero reserve — **a counterfactual inside the uniform IPV DGP, not a reserve recommendation for the Forest Service.**"
          }
        ],
        [
          "p",
          {
            "zh": "福利还要求更多东西：**配置效率**要把中标者与“持有最高价值者”作比较；而进入成本、未售木材、采伐时点与保护的社会价值各自需要单独的项。**收入与福利应当分行报告。**",
            "en": "Welfare requires more than seller revenue: **allocative efficiency** compares the winner with the bidder holding the highest value, while entry costs, unsold timber, harvest timing and any social value of conservation need separate terms. **Revenue and welfare should be reported in separate rows.**"
          }
        ]
      ]
    },
    {
      "id": "reserve-derivation",
      "t": {
        "en": "A reserve calculation with a known population answer",
        "zh": "已知总体答案的保留价计算"
      },
      "bl": [
        [
          "eq",
          "b_r(v)=\\frac{n-1}{n}v+\\frac{r^n}{nv^{n-1}},\\quad v\\ge r",
          "均匀 IPV 下有保留价的均衡投标",
          "Uniform IPV equilibrium bid with reserve"
        ],
        [
          "eq",
          "\\mathcal R_n(r)=\\frac{n-1}{n+1}(1-r^{n+1})+r^n(1-r),\\quad \\mathcal R_n^prime(r)=nr^{n-1}(1-2r)",
          "卖方期望收入及导数",
          "Expected seller revenue and derivative"
        ],
        [
          "eq",
          "\\mathcal W_n(r)=\\frac{n}{n+1}(1-r^{n+1})",
          "期望配置价值；支付属于转移",
          "Expected allocated value; payments are transfers"
        ],
        [
          "p",
          {
            "en": "For fixed $n \\ge 2$, risk neutrality, uniform private values and zero seller retention value, the revenue-maximizing reserve is 1/2. Four bidders give revenue 3/5 at zero reserve and 49/80 at the optimum; no-sale probability then is 1/16. Allocated value falls as a positive reserve rises. These exact normalized benchmarks are not a timber policy recommendation.",
            "zh": "固定 $n \\ge 2$、风险中性、均匀私人价值、卖方保留价值为零时，收入最优保留价为 1/2。4 个投标人的零保留价收入为 3/5，最优时为 49/80，流拍概率为 1/16；配置价值随正保留价上升而下降。这些是归一化的精确基准，不能直接用作林木政策建议。"
          }
        ]
      ]
    },
    {
      "id": "s10",
      "t": {
        "zh": "练习",
        "en": "Exercises"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**解读（Interpretation）**：先确认每个量的经济含义，以及它在反演里的位置。",
            "en": "**Interpretation:** first fix the economic meaning of each object and where it sits in the inversion."
          }
        ],
        [
          "q",
          {
            "zh": "**8.1** 解释：为什么在两投标人和六投标人的拍卖中，出价 75 不必蕴含同一个价值。",
            "en": "**8.1** Explain why a bid of 75 need not imply the same value in auctions with two and six bidders."
          },
          [
            [
              "因为反演式 $v=b+\\frac{G_n(b)}{(n-1)g_n(b)}$ 依赖 $n$，且 $G_n,g_n$ 是按投标人数分别估计的条件出价分布与密度。",
              "Because the inversion $v=b+\\frac{G_n(b)}{(n-1)g_n(b)}$ depends on $n$, and $G_n,g_n$ are the bid distribution and density estimated conditional on the bidder count.",
              true,
              "正确。反演在**每个 $n$ 内部**进行：投标策略、出价分布与密度都条件于 $n$，加成项还显含 $\\frac{1}{n-1}$。两人与六人拍卖即使出现同一个出价 75，它也落在不同条件的分布里，对应不同的价值截点 $s_n^{-1}(75)$。把不同 $n$ 的拍卖混池而不按 $n$ 条件化，还原出来的是另一个对象。",
              "Correct. The inversion is performed **within each $n$**: the bidding strategy, the bid distribution and its density are all conditional on $n$, and the markup contains $\\frac{1}{n-1}$ explicitly. Even with the same bid 75, it sits in different conditional distributions, so it maps to different value cutoffs $s_n^{-1}(75)$. Pooling auctions with different $n$ without conditioning recovers a different object."
            ],
            [
              "因为投标人更多的拍卖，投标人的价值一定更高。",
              "Because bidders must have higher values in the auction with more participants.",
              false,
              "价值水平并不由人数决定。人数是被给定（或在进入模型里内生决定）的环境特征，不是“同一出价对应更高价值”的理由；本章基准还明确把 $n$ 当作在价值抽取之前就已经固定。",
              "Value levels across auctions are not determined by the number of participants; the count is a feature of the environment, given or endogenously determined, not evidence about value levels. The baseline also fixes $n$ before values are drawn."
            ],
            [
              "因为 75 只有在两场拍卖都超过保留价时才有意义。",
              "Because the number 75 is only meaningful when it exceeds the reserve in both sales.",
              false,
              "保留下限会截断哪部分出价被观测到，但基准模型**没有约束性保留价**；它不是“同一个出价对应不同价值”的原因。",
              "A reserve truncates which bids are observed, but the baseline model has **no binding reserve**; it is not why the same bid maps to different values."
            ],
            [
              "因为六人拍卖中的 75 一定是输标价，而两人拍卖中的 75 一定是中标价。",
              "Because 75 must be a losing bid with six bidders and the winning bid with two.",
              false,
              "是否中标取决于该场其他出价，而不是人数本身；反演也不需要知道这一笔出价是否中标，只需要条件出价分布 $G_n,g_n$ 与 $n$。",
              "Whether a bid wins depends on the other bids in that auction, not on the count itself; the inversion does not need to know whether this bid won, only the conditional bid distribution $G_n,g_n$ and $n$."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.2** 指出把 $G_n(b)^{n-1}$ 变成期望利润式中的中标概率所需要的全部假设。",
            "en": "**8.2** Name the assumptions that turn $G_n(b)^{n-1}$ into the winning probability in the expected-profit equation."
          },
          [
            [
              "条件独立、对称性（同一条件价值分布与同一严格递增策略）、单调性、无约束性保留价与最高价中标，以及风险中性的目标。",
              "Conditional independence, symmetry (the same conditional value distribution and the same strictly increasing strategy), monotonicity, no binding reserve with highest-bid-wins, and a risk-neutral objective.",
              true,
              "正确。对称性使每名对手的出价分布都是 $G_n$；条件独立使 $n-1$ 个独立事件相交的概率变成 $G_n(b)^{n-1}$；策略严格递增把“出价低于 $b$”翻译成“价值低于截点 $s_n^{-1}(b)$”，在保留价为零时中标事件正好是这个交集。风险中性保证目标就是期望利润 $(v-b)G_n(b)^{n-1}$，而不是期望效用或其他对象。",
              "Correct. Symmetry gives every opponent the same bid distribution $G_n$; conditional independence turns the intersection of $n-1$ independent events into $G_n(b)^{n-1}$; strict monotonicity translates “bids below $b$” into “values below the cutoff $s_n^{-1}(b)$”, so with a zero reserve the winning event is exactly that intersection. Risk neutrality makes the objective expected profit $(v-b)G_n(b)^{n-1}$ rather than expected utility or something else."
            ],
            [
              "只需要风险中性；独立性与对称性与中标概率无关。",
              "Only risk neutrality is needed; independence and symmetry are irrelevant to the winning probability.",
              false,
              "独立性与对称性正是乘积形式 $G_n(b)^{n-1}$ 的来源。没有条件独立，$n-1$ 个“对手出价低于 $b$”的事件不能相乘；没有对称性，每个对手的出价分布不同，就不能用同一个 $G_n$。",
              "Independence and symmetry are exactly what produce the product form $G_n(b)^{n-1}$. Without conditional independence the $n-1$ events “opponent bids below $b$” do not multiply; without symmetry each opponent has a different bid distribution and a single $G_n$ cannot be used."
            ],
            [
              "需要共同价值假设，因为中标事件本身携带关于对象价值的信息。",
              "A common-values assumption is needed, because winning itself conveys information about the object’s value.",
              false,
              "那是共同价值模型，它会改变获胜后的收益对象：$v-b$ 不再正确，条件期望要按中标事件修正。本章基准是私人价值，$G_n^{n-1}$ 只是概率，不承担信息更新。",
              "That is the common-value model, which changes the payoff object conditional on winning: $v-b$ is no longer correct and a conditional expectation must be updated on the winning event. The baseline here is private values, and $G_n^{n-1}$ is a probability with no informational content."
            ],
            [
              "只需要价值独立同分布，不需要策略单调。",
              "Only i.i.d. values are needed; the strategy need not be monotone.",
              false,
              "没有严格单调，出价事件与价值截点之间没有等价关系，$\\{B\\leq b\\}$ 不再对应一个价值区间，反演式也就无从写起。",
              "Without strict monotonicity there is no equivalence between a bid event and a value cutoff: $\\{B\\leq b\\}$ need not correspond to a value interval, and the inversion formula cannot be written."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.3** 比较一次性总付（lump-sum）木材销售与按量计价（scaled）销售。哪一种信息结构担忧发生了改变，哪些担忧依然存在？",
            "en": "**8.3** Compare a lump-sum timber sale with a scaled sale. Which information-structure concern changes, and which concerns remain?"
          },
          [
            [
              "变化的是**信息结构**：一次性总付把“实际出材量与踏勘估计不符”的风险连同共同价值／赢家诅咒维度压给中标人；按量计价按采伐实测材积付款，移除了这一维度。成本、库存、下游销售的私人信息，压价，进入与投标人数内生性，以及未观测拍卖异质性都仍然存在。",
              "What changes is the **information structure**: lump-sum pushes the risk that realized volume differs from the cruise estimate, and with it a common-value / winner’s-curse dimension, onto the winner; a scaled sale pays on measured volume and removes that dimension. Private information about costs, inventories and downstream sales, shading, entry and endogenous bidder counts, and unobserved auction heterogeneity all remain.",
              true,
              "正确。两者都是密封一级价格拍卖，所以压价与反演的一般逻辑不变；但一次性总付让中标事件与“我是否高估了材积”相关，$v-b$ 不再是正确的获胜后收益对象，必须处理共同价值。按量计价去掉材积风险，却不消除成本与销售的私人信息。Haile、Hong、Shum (2003) 正是把一次性总付与按量计价分开检验，并在一次性总付样本上得到对私人价值模型的混合证据。",
              "Correct. Both are sealed-bid first-price auctions, so shading and the general inversion logic are unchanged; but lump-sum couples the winning event to overestimating volume, so $v-b$ is no longer the right payoff conditional on winning and a common-value treatment is required. Scaling removes volume risk without eliminating private cost or resale information. Haile, Hong and Shum (2003) test lump-sum and scaled sales separately and report mixed evidence against private values in the lump-sum sample."
            ],
            [
              "按量计价消除了所有不对称信息，因此不需要反演。",
              "A scaled sale eliminates all asymmetric information, so no inversion is needed.",
              false,
              "按量计价只把材积风险从投标人身上移走；成本、库存、下游销售仍可能是私人信息，而且它仍然是一级价格拍卖，策略性压价依旧存在，反演依旧需要。",
              "Scaling only removes volume risk from the bidder; costs, inventories and downstream sales can remain private, and the sale is still first-price, so strategic shading and the inversion are still present."
            ],
            [
              "只有一次性总付拍卖存在策略性压价；按量计价下投标人报出真实价值。",
              "Only lump-sum auctions involve strategic shading; under scaling bidders bid their true values.",
              false,
              "压价来自“收益与中标概率的权衡”，而不是支付规则；两种规则下投标人都出价低于价值，真实报价一般不是均衡。",
              "Shading comes from trading profit against the probability of winning, not from the payment rule; under either rule bidders bid below value, and truthful bidding is generally not an equilibrium."
            ],
            [
              "两种规则在计量上是同一个模型，只是付款时间不同。",
              "The two rules are econometrically the same model, differing only in the timing of payment.",
              false,
              "支付规则改变获胜后的收益对象与均衡一阶条件，因此改变反演；把两者混池会把不同的价值对象混在一起。",
              "The payment rule changes the payoff conditional on winning and the equilibrium first-order condition, hence the inversion; pooling the two mixes different value objects."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.4** 解释：为什么众数出价附近精确的出价密度估计，并不保证尾部伪价值也精确。",
            "en": "**8.4** Explain why a precise bid density estimate around the modal bid need not make tail pseudo-values precise."
          },
          [
            [
              "因为伪价值 $\\widehat V=b+\\frac{\\widehat G_n(b)}{(n-1)\\widehat g_n(b)}$ 把密度放在**分母**上：在尾部与支撑边界附近 $g_n$ 很小并且有边界偏倚，密度的绝对误差即便很小，也会被 $\\frac{1}{\\widehat g_n}$ 放大成很大的伪价值误差。",
              "Because the pseudo-value $\\widehat V=b+\\frac{\\widehat G_n(b)}{(n-1)\\widehat g_n(b)}$ puts the density in a **denominator**: in the tails and near the bounded support, $g_n$ is small and boundary-biased, so even a small absolute density error is amplified by $\\frac{1}{\\widehat g_n}$ into a large pseudo-value error.",
              true,
              "正确。众数附近的密度高、样本多，$\\widehat g_n$ 的相对误差小；但误差界必须对全支撑一致成立，而尾部恰好是 $\\widehat g_n\\to0$ 与边界偏倚同时出现的地方。一个几乎看不出变化的密度曲线，可以在尾部把伪价值推移很多，进而改变保留价与收入计算。因此实现必须声明带宽与修剪规则，并报告每个规则删除的观测数与尾部误差。",
              "Correct. Near the mode the density is large and well sampled, so the relative error of $\\widehat g_n$ is small; but an error bound must hold uniformly over the support, and the tail is exactly where $\\widehat g_n\\to0$ and boundary bias coincide. A density plot that looks unchanged can move tail pseudo-values a lot, which then changes reserve-price and revenue calculations. An implementation must therefore declare the bandwidth and trimming rule and report the observations removed and the tail error."
            ],
            [
              "尾部出价数量少，因此尾部伪价值由大数定律自动精确。",
              "The tail has few observations, so the law of large numbers makes tail pseudo-values automatically precise.",
              false,
              "观测少意味着噪声更大而不是更小，而且分母上的小密度会把这点噪声放大；大数定律在这里帮不上忙。",
              "Few observations mean more noise, not less, and a small density in the denominator amplifies that noise; the law of large numbers does not rescue this."
            ],
            [
              "因为反演是单调变换，误差同比例传递，所以密度精度无关。",
              "Because the inversion is a monotone transform, errors pass through proportionally and density precision is irrelevant.",
              false,
              "反演通过 $\\frac{1}{\\widehat g_n}$ 是非线性的：$\\widehat g_n$ 越接近零，同样的绝对误差被放大得越厉害，误差不是同比例传递。",
              "The inversion is nonlinear through $\\frac{1}{\\widehat g_n}$: the closer $\\widehat g_n$ is to zero, the more a given absolute error is inflated, so errors are not transmitted proportionally."
            ],
            [
              "只要用经验分布估计 $G_n$，密度从来不必估计。",
              "As long as $G_n$ is estimated by the empirical distribution, the density never has to be estimated.",
              false,
              "反演的分母需要 $g_n$；$G_n$ 本身不能给出加成项，所以密度必须估计，尾部问题也就无法回避。",
              "The inversion needs $g_n$ in the denominator; $G_n$ alone does not deliver the markup, so the density must be estimated and the tail problem cannot be avoided."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.5** 区分潜在投标人、实际投标人，以及超过保留价的出价。基准反演里应当使用哪一个计数？",
            "en": "**8.5** Distinguish potential bidders, actual bidders, and bids above a reserve. Which count belongs in the baseline inversion?"
          },
          [
            [
              "使用**实际投标人数** $n$，即在“无约束性保留价、参与在价值抽取之前固定”的基准下提交标书的人数。",
              "The **actual bidder count** $n$ — the number who submitted bids under a baseline with no binding reserve and participation fixed before values are drawn.",
              true,
              "正确。$G_n$ 是“一个对手的出价分布”，其样本只能来自实际提交的出价，所以 $n$ 是实际参与人数。潜在投标人数界定了进入博弈的规模，但在基准里不进入 $G_n$；超过保留价的出价数是截断样本，保留价会使被观测出价来自 $V\\geq r$ 的条件分布，此时 $\\widehat G_n,\\widehat g_n$ 有偏、必须改模型。若参与本身依赖私人信息，提交出价的价值分布就与总体价值分布不同，基准反演还原的是一个被选择过的对象。",
              "Correct. $G_n$ is the distribution of one opponent’s bid, so its sample can only be submitted bids, which makes $n$ the number of actual participants. Potential bidders define the size of the entry game but do not enter $G_n$ in the baseline; the count of bids above a reserve is a truncated sample, because a reserve makes observed bids come from the conditional distribution given $V\\geq r$, so $\\widehat G_n,\\widehat g_n$ are biased unless the model changes. If participation depends on private information, the value distribution among submitted bids differs from the population value distribution and the baseline inversion recovers a selected object."
            ],
            [
              "使用潜在投标人数，因为它才是外生给定的。",
              "The potential bidder count, because it is the exogenous one.",
              false,
              "潜在人数不是生成被观测出价分布的计数；用它会让 $G_n$ 与 $n$ 不匹配，反而把外生性当成可识别性。",
              "The potential count is not what generates the observed bid distribution; using it mismatches $G_n$ and $n$ and mistakes exogeneity for identifiability."
            ],
            [
              "使用超过保留价的出价数，因为只有这些出价进入了支付。",
              "The number of bids above the reserve, because only those bids enter payment.",
              false,
              "这个计数来自被截断的样本，它改变的是条件分布，而不是提供基准所需的 $n$；用它等于把选择问题藏进样本定义。",
              "That count comes from a truncated sample; it changes the conditional distribution rather than supplying the baseline $n$, hiding the selection problem inside the sample definition."
            ],
            [
              "三个计数在基准模型下相等，所以用哪一个都可以。",
              "The three counts coincide under the baseline model, so any of them will do.",
              false,
              "它们只在“无保留价、无进入选择”的特殊情形下相等；在木材拍卖档案里三者不同，正是这种不同决定了哪种反演合适。",
              "They coincide only in the special case of no reserve and no entry selection; in the timber record they differ, and precisely that difference determines which inversion is appropriate."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**推导（Derivations）**：把一阶条件、均匀基准与保留价概率一步步写出来。",
            "en": "**Derivations:** work through the first-order condition, the uniform benchmark and the reserve probability step by step."
          }
        ],
        [
          "q",
          {
            "zh": "**8.6** 对期望利润式求导，推导出 GPV 反演式，并指出每一处需要内部支撑条件（interior support）的除法。",
            "en": "**8.6** Differentiate the expected-profit equation and derive the GPV inversion. State every division that requires an interior-support condition."
          },
          [
            [
              "$\\frac{\\partial\\Pi}{\\partial b}=-G_n(b)^{n-1}+(v-b)(n-1)G_n(b)^{n-2}g_n(b)=0$；除以 $G_n(b)^{n-2}g_n(b)$ 得 $v=b+\\frac{G_n(b)}{(n-1)g_n(b)}$。所有除法都要求 $b$ 是内部点且 $G_n(b)>0$、$g_n(b)>0$，此外还要 $n>1$。",
              "$\\frac{\\partial\\Pi}{\\partial b}=-G_n(b)^{n-1}+(v-b)(n-1)G_n(b)^{n-2}g_n(b)=0$; dividing by $G_n(b)^{n-2}g_n(b)$ gives $v=b+\\frac{G_n(b)}{(n-1)g_n(b)}$. Every division requires $b$ interior with $G_n(b)>0$ and $g_n(b)>0$, and $n>1$ is needed to divide by $n-1$.",
              true,
              "正确。第一项来自 $-(v-b)$ 的导数乘以 $G_n^{n-1}$，第二项来自 $(v-b)$ 乘以 $G_n^{n-1}$ 的导数；约去公因子 $G_n^{n-2}g_n$ 后解出 $v$。当 $G_n(b)=0$ 时对手不可能出这么低、中标概率为零；当 $g_n(b)=0$ 时加成发散；当 $b$ 落在支撑边界上时一阶条件不再刻画内部最优——这些点必须排除或修剪，这也正是估计时要声明修剪规则的原因。",
              "Correct. The first term is the derivative of $-(v-b)$ times $G_n^{n-1}$; the second is $(v-b)$ times the derivative of $G_n^{n-1}$. Cancelling the common factor $G_n^{n-2}g_n$ and solving gives $v$. When $G_n(b)=0$ no opponent can bid that low and the winning probability is zero; when $g_n(b)=0$ the markup diverges; and at a support boundary the first-order condition no longer characterizes an interior optimum, so those points must be excluded or trimmed — which is exactly why a trimming rule must be declared."
            ],
            [
              "对 $b$ 求导后直接除以 $G_n(b)^{n-1}$，所以只需要 $G_n(b)>0$。",
              "Differentiate with respect to $b$ and divide by $G_n(b)^{n-1}$, so only $G_n(b)>0$ is needed.",
              false,
              "这样会漏掉分母里的 $g_n$ 与 $n-1$；反演式的加成正是由 $G_n^{n-2}g_n$ 约去后剩下的 $\\frac{G_n}{(n-1)g_n}$。",
              "That misses the $g_n$ and the $n-1$ in the denominator; the markup in the inversion is exactly what remains after cancelling $G_n^{n-2}g_n$."
            ],
            [
              "一阶条件在 $g_n(b)=0$ 处仍然成立，因为该因子被约掉了。",
              "The first-order condition still holds at $g_n(b)=0$, because that factor cancels.",
              false,
              "约去的前提正是它不为零；$g_n(b)=0$ 时这个除法无效，一阶条件本身也退化。",
              "The cancellation presumes it is nonzero; at $g_n(b)=0$ the division is invalid and the first-order condition itself degenerates."
            ],
            [
              "不需要内部支撑条件，支撑边界上的出价同样满足反演。",
              "No interior-support condition is needed; boundary bids satisfy the inversion too.",
              false,
              "在边界上最优反应可能被边界而不是驻点决定，边界偏倚也会使核密度估计失效，因此这些点必须排除或修剪。",
              "At a boundary the best response can be determined by the boundary rather than a stationary point, and boundary bias also breaks kernel density estimation, so those points must be excluded or trimmed."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.7** 验证：当价值在 $[0,1]$ 上均匀分布时，$s_n(v)=\\frac{n-1}{n}v$ 是一个对称均衡。",
            "en": "**8.7** Verify that $s_n(v)=\\frac{n-1}{n}v$ is a symmetric equilibrium when values are uniform on $[0,1]$."
          },
          [
            [
              "若对手都用 $s(v)=\\frac{n-1}{n}v$，则对手出价分布为 $G_n(b)=\\frac{n}{n-1}b$；出价 $b$ 的期望利润为 $(v-b)\\left(\\frac{n}{n-1}b\\right)^{n-1}$，一阶条件化简为 $(n-1)(v-b)=b$，解得 $b=\\frac{n-1}{n}v$，与候选策略一致。",
              "If every opponent uses $s(v)=\\frac{n-1}{n}v$, the opponent bid distribution is $G_n(b)=\\frac{n}{n-1}b$; expected profit from bidding $b$ is $(v-b)\\left(\\frac{n}{n-1}b\\right)^{n-1}$, whose first-order condition reduces to $(n-1)(v-b)=b$ and gives $b=\\frac{n-1}{n}v$, reproducing the candidate strategy.",
              true,
              "正确。代入 $G_n(b)=\\frac{n}{n-1}b$ 后，公因子 $\\left(\\frac{n}{n-1}\\right)^{n-1}b^{n-2}$ 可约去，剩下 $-b+(v-b)(n-1)=0$，即 $(n-1)v=nb$，故 $b=\\frac{n-1}{n}v$。该驻点也是全局最优：利润在 $b=0$ 处为零、在 $b\\to v$ 时趋于零，而驻点处为正；并且 $b<v$，压价方向正确，无需考虑出价高于价值的劣策略。",
              "Correct. Substituting $G_n(b)=\\frac{n}{n-1}b$ lets the common factor $\\left(\\frac{n}{n-1}\\right)^{n-1}b^{n-2}$ cancel, leaving $-b+(v-b)(n-1)=0$, i.e. $(n-1)v=nb$, so $b=\\frac{n-1}{n}v$. The stationary point is also the global maximum: profit is zero at $b=0$ and tends to zero as $b\\to v$, while it is positive at the stationary point; and $b<v$ means shading goes the right way, so no overbidding deviation is profitable."
            ],
            [
              "$s(v)=v$ 是均衡，因为出价等于价值时中标收益为零。",
              "$s(v)=v$ is an equilibrium, because bidding value leaves zero profit when winning.",
              false,
              "出价等于价值时获胜的条件收益为零，而只要稍微压低出价就能以正概率获胜并获得正收益，所以真实报价永远不可能是均衡。",
              "Bidding value leaves zero conditional profit, while shading slightly keeps a positive winning probability and positive profit, so truthful bidding can never be an equilibrium."
            ],
            [
              "$s(v)=\\frac{n}{n-1}v$ 是均衡，因为竞争会把出价推到价值之上。",
              "$s(v)=\\frac{n}{n-1}v$ is an equilibrium, because competition pushes bids above value.",
              false,
              "出价高于价值时一旦中标就亏损，是严格劣策略，不可能是均衡；竞争只会把出价从下方推向价值。",
              "Bidding above value loses money whenever it wins, so it is strictly dominated and cannot be an equilibrium; competition pushes bids toward value from below."
            ],
            [
              "候选策略只需满足一阶条件，不必再检查 $G_n$ 与全局最优。",
              "It suffices that the candidate satisfies the first-order condition; neither $G_n$ nor global optimality needs checking.",
              false,
              "验证一个策略是均衡必须先从候选策略导出对手的出价分布，再比较利润；只断言一阶条件是把结论当作前提。",
              "Verifying that a strategy is an equilibrium requires deriving the opponent bid distribution from the candidate and then comparing profits; merely asserting the first-order condition assumes the conclusion."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.8** 从单调投标策略出发，推导出 $G_n(b)=\\frac{n}{n-1}b$ 与 $g_n(b)=\\frac{n}{n-1}$。",
            "en": "**8.8** Derive $G_n(b)=\\frac{n}{n-1}b$ and $g_n(b)=\\frac{n}{n-1}$ from the monotone bidding strategy."
          },
          [
            [
              "严格递增使 $G_n(b)=\\Prb(B\\leq b)=\\Prb\\left(V\\leq s^{-1}(b)\\right)=F\\!\\left(s^{-1}(b)\\right)$；在 $F(v)=v$ 下 $s^{-1}(b)=\\frac{n}{n-1}b$，故 $G_n(b)=\\frac{n}{n-1}b$、$g_n(b)=\\frac{n}{n-1}$，支撑为 $\\left[0,\\frac{n-1}{n}\\right]$。",
              "Strict monotonicity gives $G_n(b)=\\Prb(B\\leq b)=\\Prb\\left(V\\leq s^{-1}(b)\\right)=F\\!\\left(s^{-1}(b)\\right)$; with $F(v)=v$ we get $s^{-1}(b)=\\frac{n}{n-1}b$, hence $G_n(b)=\\frac{n}{n-1}b$ and $g_n(b)=\\frac{n}{n-1}$ on the support $\\left[0,\\frac{n-1}{n}\\right]$.",
              true,
              "正确。关键一步是把出价事件翻译成价值事件：对称且单调时 $\\{B\\leq b\\}=\\{V\\leq s^{-1}(b)\\}$，所以出价分布是价值分布在策略逆映射下的像，而不是价值分布本身。均匀价值使 $G_n$ 线性、密度为常数；在 $b=\\frac{n-1}{n}$ 以上有 $G_n=1$。把它代入反演式得 $b+\\frac{b}{n-1}=\\frac{n}{n-1}b=v$，这正是可用来做单元测试的恒等式。",
              "Correct. The key step translates a bid event into a value event: with symmetry and monotonicity $\\{B\\leq b\\}=\\{V\\leq s^{-1}(b)\\}$, so the bid distribution is the value distribution composed with the inverse strategy, not the value distribution itself. Uniform values make $G_n$ linear with constant density; above $b=\\frac{n-1}{n}$ we have $G_n=1$. Substituting into the inversion gives $b+\\frac{b}{n-1}=\\frac{n}{n-1}b=v$, an identity usable as a unit test."
            ],
            [
              "$G_n(b)=F(b)=b$，因为出价与价值同分布。",
              "$G_n(b)=F(b)=b$, because bids and values are identically distributed.",
              false,
              "那要求策略是恒等映射；单调变换会改变分布，所以出价分布是 $F(s^{-1}(b))$，不是 $F(b)$。",
              "That would require the strategy to be the identity; a monotone transformation changes the distribution, so the bid distribution is $F(s^{-1}(b))$, not $F(b)$."
            ],
            [
              "$g_n(b)=\\frac{n-1}{n}$，与 $G_n$ 的斜率互为倒数。",
              "$g_n(b)=\\frac{n-1}{n}$, the reciprocal of the slope of $G_n$.",
              false,
              "密度是 $G_n$ 的导数，即 $\\frac{n}{n-1}$，不是它的倒数。",
              "The density is the derivative of $G_n$, namely $\\frac{n}{n-1}$, not its reciprocal."
            ],
            [
              "$G_n(b)=\\left(\\frac{n-1}{n}b\\right)^{n-1}$，因为要算 $n-1$ 个对手。",
              "$G_n(b)=\\left(\\frac{n-1}{n}b\\right)^{n-1}$, because there are $n-1$ opponents.",
              false,
              "那个指数属于中标概率 $G_n(b)^{n-1}$，而不是单个对手的边际分布 $G_n$。",
              "That exponent belongs to the winning probability $G_n(b)^{n-1}$, not to the marginal distribution $G_n$ of a single opponent."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.9** 对 $v=0.20$ 与 $v=0.80$ 复现课本中 $v=0.40$ 的那步数值计算。",
            "en": "**8.9** Reproduce the numerical calculation done in the text for $v=0.40$ at $v=0.20$ and $v=0.80$."
          },
          [
            [
              "$n=4$ 时 $s_4(v)=0.75v$。$v=0.20$：$b=0.15$，$G_4(0.15)=0.20$，还原值 $0.15+\\frac{0.20}{3\\times(\\frac{4}{3})}=0.15+0.05=0.20$。$v=0.80$：$b=0.60$，$G_4(0.60)=0.80$，还原值 $0.60+\\frac{0.80}{4}=0.60+0.20=0.80$。",
              "With $n=4$, $s_4(v)=0.75v$. For $v=0.20$: $b=0.15$, $G_4(0.15)=0.20$, so the recovered value is $0.15+\\frac{0.20}{3\\times(\\frac{4}{3})}=0.15+0.05=0.20$. For $v=0.80$: $b=0.60$, $G_4(0.60)=0.80$, and $0.60+\\frac{0.80}{4}=0.60+0.20=0.80$.",
              true,
              "正确。加成项为 $\\frac{G_4(b)}{3g_4(b)}=\\frac{G_4(b)}{3\\times\\frac{4}{3}}=\\frac{G_4(b)}{4}$，而 $G_4(0.75v)=\\frac{4}{3}\\times0.75v=v$，所以加成恰好等于 $\\frac{v}{4}$，与压价幅度 $v-0.75v=0.25v$ 相同；两者相加得 $0.75v+0.25v=v$。$v=0.20$ 时压价 0.05，$v=0.80$ 时压价 0.20——差额随价值等比放大。",
              "Correct. The markup is $\\frac{G_4(b)}{3g_4(b)}=\\frac{G_4(b)}{3\\times\\frac{4}{3}}=\\frac{G_4(b)}{4}$, and $G_4(0.75v)=\\frac{4}{3}\\times0.75v=v$, so the markup equals $\\frac{v}{4}$ — exactly the shading $v-0.75v=0.25v$. Adding gives $0.75v+0.25v=v$. At $v=0.20$ the shading is 0.05 and at $v=0.80$ it is 0.20: the gap scales with value."
            ],
            [
              "$v=0.20$ 还原为 0.15，因为反演只是把出价加回密度。",
              "$v=0.20$ recovers 0.15, because the inversion just adds the density back to the bid.",
              false,
              "密度项不为零：它贡献 $0.05$，漏掉它就等于直接返回出价 0.15，也就是把压价当成价值。",
              "The density term is not zero: it contributes $0.05$, and dropping it just returns the bid 0.15, mistaking shading for value."
            ],
            [
              "$v=0.80$ 还原为 1.00，因为 $\\frac{G_4}{3g_4}=0.40$。",
              "$v=0.80$ recovers 1.00, because $\\frac{G_4}{3g_4}=0.40$.",
              false,
              "加成是 $\\frac{G_4}{4}=0.20$，不是 0.40；$\\frac{G_4}{3g_4}=\\frac{0.80}{4}$。",
              "The markup is $\\frac{G_4}{4}=0.20$, not 0.40; $\\frac{G_4}{3g_4}=\\frac{0.80}{4}$."
            ],
            [
              "两个价值还原结果比例不同，说明均匀模型下反演只在 $v=0.40$ 处成立。",
              "The two values recover at different ratios, showing that the inversion only holds at $v=0.40$ under the uniform model.",
              false,
              "恒等式在每个内部价值处都成立，$v=0.40$ 只是课本举的例子，没有任何特殊性。",
              "The identity holds at every interior value; $v=0.40$ is simply the textbook example and is not special."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.10** 推导成交概率 $\\Prb(V_{(n)}\\geq r)=1-r^n$。",
            "en": "**8.10** Derive the sale probability $\\Prb(V_{(n)}\\geq r)=1-r^n$."
          },
          [
            [
              "$V_{(n)}\\geq r$ 的补事件是所有 $n$ 个独立均匀价值都低于 $r$，概率为 $F(r)^n=r^n$，所以 $\\Prb(V_{(n)}\\geq r)=1-r^n$。",
              "$V_{(n)}\\geq r$ fails exactly when all $n$ independent uniform values fall below $r$, an event of probability $F(r)^n=r^n$; hence $\\Prb(V_{(n)}\\geq r)=1-r^n$.",
              true,
              "正确。$\\Prb(V_{(n)}<r)=\\Prb(V_1<r,\\dots,V_n<r)=\\prod_{i=1}^{n}F(r)=r^n$ 用到条件独立与同分布，取补即得。这也是保留价模拟在 $r=0.45$、$n=4$ 时核对成交频率 $1-0.45^4\\approx0.95899$ 的依据。注意这是**无条件**成交概率：它把流拍事件保留在样本里，而不是只在已成交拍卖里算支付。",
              "Correct. $\\Prb(V_{(n)}<r)=\\Prb(V_1<r,\\dots,V_n<r)=\\prod_{i=1}^{n}F(r)=r^n$ uses conditional independence and identical distributions; taking complements gives the result. This is what the reserve simulation uses at $r=0.45$, $n=4$ to check the sale frequency $1-0.45^4\\approx0.95899$. It is the **unconditional** sale probability: it keeps no-sale events in the sample instead of computing payments only among sold lots."
            ],
            [
              "$\\Prb=1-r$，因为只需一个最高价值超过 $r$。",
              "$\\Prb=1-r$, because only the highest value needs to exceed $r$.",
              false,
              "那是单投标人或一阶上界的概率；这里 $V_{(n)}$ 是 $n$ 个抽取的最大值，其分布不是均匀分布。",
              "That is the single-bidder or first-order upper-bound probability; here $V_{(n)}$ is the maximum of $n$ draws, which is not uniform."
            ],
            [
              "$\\Prb=1-(1-r)^n$。",
              "$\\Prb=1-(1-r)^n$.",
              false,
              "那是“至少一个价值低于 $r$”的概率；这里需要的是**全部**价值都低于 $r$ 才能流拍。",
              "That is the probability that at least one value is below $r$; a no-sale here requires **all** values below $r$."
            ],
            [
              "$\\Prb=n r^{n-1}$。",
              "$\\Prb=n r^{n-1}$.",
              false,
              "$n r^{n-1}$ 是最大值 $V_{(n)}$ 的密度，不是尾部概率。",
              "$n r^{n-1}$ is the density of the maximum $V_{(n)}$, not its tail probability."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.11** 把风险中性换成可微效用 $u(v-b)$。推导修改后的一阶条件，并指出 GPV 反演中缺失的那一项。",
            "en": "**8.11** Replace risk neutrality with differentiable utility $u(v-b)$. Derive the modified first-order condition and identify the term absent from the GPV inversion."
          },
          [
            [
              "目标变为 $u(v-b)G_n(b)^{n-1}$，一阶条件为 $-u'(v-b)G_n^{n-1}+u(v-b)(n-1)G_n^{n-2}g_n=0$，约简得 $\\frac{G_n(b)}{(n-1)g_n(b)}=\\frac{u(v-b)}{u'(v-b)}$，即 $v=b+\\frac{u(v-b)}{u'(v-b)}$。GPV 反演缺失的正是曲率项 $\\frac{u(\\cdot)}{u'(\\cdot)}$。",
              "The objective becomes $u(v-b)G_n(b)^{n-1}$, whose first-order condition is $-u'(v-b)G_n^{n-1}+u(v-b)(n-1)G_n^{n-2}g_n=0$, reducing to $\\frac{G_n(b)}{(n-1)g_n(b)}=\\frac{u(v-b)}{u'(v-b)}$, i.e. $v=b+\\frac{u(v-b)}{u'(v-b)}$. What the GPV inversion omits is exactly the curvature term $\\frac{u(\\cdot)}{u'(\\cdot)}$.",
              true,
              "正确。风险中性意味着 $u$ 为线性，$\\frac{u(z)}{u'(z)}=z$，于是回到 $v=b+\\frac{G_n}{(n-1)g_n}$。风险厌恶时 $u$ 凹，$\\frac{u(z)}{u'(z)}>z$，投标人要求的风险补偿被误读成更大的加成，因此把风险中性反演用于风险厌恶数据会系统性地把价值估高，并把风险态度混入价值分布。识别风险态度或假设其函数形式是额外负担。",
              "Correct. Risk neutrality makes $u$ linear, so $\\frac{u(z)}{u'(z)}=z$ and the formula collapses to $v=b+\\frac{G_n}{(n-1)g_n}$. With risk aversion $u$ is concave, so $\\frac{u(z)}{u'(z)}>z$: the risk premium the bidder demands is misread as a larger markup, so applying the risk-neutral inversion to risk-averse data systematically overstates values and mixes risk attitudes into the value distribution. Identifying risk attitudes, or assuming their functional form, is an extra burden."
            ],
            [
              "风险厌恶下仍可套用 $v=b+\\frac{G_n}{(n-1)g_n}$，因为效用函数会被市场平均掉。",
              "Risk aversion still permits $v=b+\\frac{G_n}{(n-1)g_n}$, because the utility function averages out across the market.",
              false,
              "一阶条件显示 $v-b$ 被效用比 $\\frac{u}{u'}$ 替换，它不会在市场上平均掉；每个投标人自己的曲率都进入其加成。",
              "The first-order condition shows $v-b$ is replaced by the utility ratio $\\frac{u}{u'}$, which does not average out; each bidder’s own curvature enters her markup."
            ],
            [
              "$u$ 的曲率只影响水平项，不影响加成项。",
              "The curvature of $u$ affects only a level term, not the markup.",
              false,
              "效用比正好坐在加成项的位置上，因此曲率直接改变加成。",
              "The utility ratio sits exactly in the markup, so curvature changes the markup directly."
            ],
            [
              "只要 $u$ 递增，反演形式就不变。",
              "As long as $u$ is increasing the inversion is unchanged.",
              false,
              "递增不足以保证 $\\frac{u(z)}{u'(z)}=z$；正是凹性（曲率）使该比值大于 $z$。",
              "Monotonicity does not guarantee $\\frac{u(z)}{u'(z)}=z$; concavity (curvature) is exactly what makes the ratio exceed $z$."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**计算与可复现性（Computation and reproducibility）**：把上面的代数放进代码，并记录每一次抽样的单位、种子与修剪规则。",
            "en": "**Computation and reproducibility:** put the algebra into code and record the sampling unit, seeds and trimming rules at every step."
          }
        ],
        [
          "q",
          {
            "zh": "**8.12** 运行 `tests/python/test_ch11_auction.py`。对每个测试，说明它检验的是精确恒等式、有限样本近似，还是模拟反事实。",
            "en": "**8.12** Run `tests/python/test_ch11_auction.py`. For each test, state whether it checks an exact identity, a finite-sample approximation, or a simulated counterfactual."
          },
          [
            [
              "反演还原检验用解析 $G_n,g_n$，是**精确恒等式**（浮点误差内，最大绝对偏差低于 $10^{-12}$）；2,500 场拍卖、种子 1101 的核练习检验**有限样本近似**（平均绝对误差低于 $0.035$、Pearson 相关高于 $0.995$）；种子 777 的 120,000 场保留价模拟是**模拟反事实**。",
              "The recovery check uses the analytic $G_n,g_n$ and is an **exact identity** (up to floating point, maximum absolute discrepancy below $10^{-12}$); the kernel exercise with 2,500 auctions and seed 1101 checks a **finite-sample approximation** (mean absolute error below 0.035, Pearson correlation above 0.995); the reserve simulation with 120,000 auctions and seed 777 is a **simulated counterfactual**.",
              true,
              "正确。三类证据强度不同：精确恒等式只检验代数与浮点实现；有限样本近似检验估计量在声明 DGP 与带宽下的数值表现，阈值不是标准误；模拟反事实检验“换一个规则后模型内部会发生什么”，依赖同一维护 DGP，不构成对观测拍卖的实证主张。把三者混为一谈会把实现检查误读为识别证据。",
              "Correct. The three carry different evidential weight: an exact identity only checks algebra and floating-point implementation; a finite-sample approximation checks numerical performance of the estimator under a declared DGP and bandwidth, and its thresholds are not standard errors; a simulated counterfactual checks what happens inside the model under a different rule and depends on the same maintained DGP, so it is not an empirical claim about observed auctions. Conflating them turns implementation checks into imagined identification evidence."
            ],
            [
              "三者都是精确恒等式，因为代码可以精确算出每个数。",
              "All three are exact identities, because the code computes every number exactly.",
              false,
              "核还原天然有噪声，保留价练习是在选定 DGP 下的模拟；只有用解析分布的反演检验才是恒等式。",
              "Kernel recovery is noisy by construction and the reserve exercise is a simulation under a chosen DGP; only the inversion check with analytic distributions is an identity."
            ],
            [
              "反演还原检验是有限样本近似，因为样本只有 120 个点。",
              "The recovery check is a finite-sample approximation, because the sample has only 120 points.",
              false,
              "它使用精确的解析分布而不是估计量，所以 120 个点只是绘图网格，不引入抽样误差。",
              "It uses the exact analytic distributions rather than an estimator, so the 120 points are just a plotting grid and introduce no sampling error."
            ],
            [
              "保留价检验是精确恒等式，因为 $1-0.45^4$ 有闭式解。",
              "The reserve test is an exact identity, because $1-0.45^4$ has a closed form.",
              false,
              "检验比较的是模拟频率与闭式概率；比较的另一端是模拟，所以它是模拟反事实，不是恒等式。",
              "The check compares a simulated frequency with the closed-form probability; since one side is simulated it is a simulated counterfactual, not an identity."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.13** 复现反演图。使用解析出价分布与密度，验证最大绝对还原误差低于 $10^{-12}$。",
            "en": "**8.13** Reproduce the inversion figure. Verify a maximum absolute recovery discrepancy below $10^{-12}$ using the analytic bid CDF and density."
          },
          [
            [
              "在四投标人均匀模型里取 120 个从 0.01 到 1 的价值，令 $b=0.75v$，用 $G_4(b)=\\frac{4}{3}b$、$g_4(b)=\\frac{4}{3}$ 代入反演；还原值与原值逐点相同，最大绝对偏差处于浮点量级、低于 $10^{-12}$。",
              "Take 120 values from 0.01 to 1 in the four-bidder uniform model, set $b=0.75v$, and substitute $G_4(b)=\\frac{4}{3}b$ and $g_4(b)=\\frac{4}{3}$ into the inversion; the recovered value equals the original at every point, with a maximum absolute discrepancy at floating-point level, below $10^{-12}$.",
              true,
              "正确。因为 $G_4(0.75v)=\\frac{4}{3}\\times0.75v=v$，加成 $\\frac{G_4}{3g_4}=\\frac{G_4}{4}=\\frac{v}{4}$，于是 $0.75v+\\frac{v}{4}=v$ 逐点成立，误差只来自二进制浮点表示。这是一次**代数与实现检查**：横轴上的价值由模拟器生成，真实应用里研究者只观测到出价，所以这张图不能证明观测拍卖具有均匀或私人价值。",
              "Correct. Since $G_4(0.75v)=\\frac{4}{3}\\times0.75v=v$ and the markup is $\\frac{G_4}{3g_4}=\\frac{G_4}{4}=\\frac{v}{4}$, the identity $0.75v+\\frac{v}{4}=v$ holds point by point and only binary floating-point representation contributes error. This is an **algebra and implementation check**: the value on the horizontal axis was created by the simulator, and in an application the researcher observes only bids, so the figure cannot establish that observed auctions have uniform or private values."
            ],
            [
              "偏差应接近 $10^{-3}$，因为核密度估计有偏差。",
              "The discrepancy should be near $10^{-3}$, because kernel density estimation is biased.",
              false,
              "本练习使用解析密度；核密度偏倚属于 2,500 场拍卖那个练习，不进入这里的误差。",
              "This exercise uses the analytic density; kernel bias belongs to the 2,500-auction exercise and does not enter here."
            ],
            [
              "需要 $10^{-12}$ 的容差是因为价值只取 120 个点、覆盖不完整。",
              "A tolerance of $10^{-12}$ is needed because the 120 values do not cover the interval completely.",
              false,
              "恒等式对任意内部网格逐点成立；容差反映的是浮点精度，不是网格覆盖度。",
              "The identity holds pointwise on any interior grid; the tolerance reflects floating-point precision, not grid coverage."
            ],
            [
              "还原成功证明林务局拍卖可以用该模型描述。",
              "Successful recovery proves that the Forest Service auctions can be described by this model.",
              false,
              "它只是关于模拟器的陈述：数据由该模型生成，所以反演当然成功，这对观测拍卖没有任何识别含义。",
              "It is a statement about the simulator only: the data were generated by the model, so recovery is guaranteed and says nothing about observed auctions."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.14** 用种子 1101 模拟 2,500 场拍卖。把伪价值误差对出价秩作图，并解释测试为什么只评估内部区间。",
            "en": "**8.14** Simulate 2,500 auctions using seed 1101. Plot pseudo-value error against bid rank and explain why the test evaluates an interior range."
          },
          [
            [
              "核密度在**支撑边界**附近要用单侧邻域，边界偏倚最大；在秩接近 1 或 2,500 的极端出价处 $\\widehat g_n$ 又很小，$\\frac{1}{\\widehat g_n}$ 放大误差。误差对秩作图呈两端上升的 U 形，所以测试只评估内部区间。",
              "A kernel density needs one-sided neighborhoods near the **support boundary**, where boundary bias is largest; at extreme bids with rank near 1 or 2,500 the estimate $\\widehat g_n$ is small, so $\\frac{1}{\\widehat g_n}$ inflates the error. The error-versus-rank plot shows a U shape rising at both ends, which is why the test evaluates only an interior range.",
              true,
              "正确。内部区间两侧邻域都存在、密度较大，偏差与方差可控，平均绝对误差阈值 $0.035$ 与 Pearson 相关阈值 $0.995$ 才检验了有意义的东西。两端的高误差不是代码错误，而是边界问题的固有表现——报告必须写出被评估的秩区间、带宽与修剪比例，否则读者无法判断测试覆盖了什么。",
              "Correct. In the interior both sides of the neighborhood are available and the density is larger, so bias and variance are controlled and the thresholds of 0.035 mean absolute error and 0.995 Pearson correlation test something meaningful. The larger errors at the ends are not a code bug but the inherent boundary problem; the report must state the rank range evaluated, the bandwidth and the trimming fraction, otherwise a reader cannot tell what the test covered."
            ],
            [
              "因为极端出价是异常值，应当直接删除而不报告。",
              "Because extreme bids are outliers and should simply be dropped without reporting.",
              false,
              "删除会改变估计对象；边界问题必须用声明规则处理并报告，不能悄悄删除。",
              "Dropping changes the estimand; the boundary problem must be handled by a declared rule that is reported, not silently deleted."
            ],
            [
              "因为内部区间样本量最大，所以更精确——与外生边界无关。",
              "Because the interior has the largest sample, it is more precise — the boundary is irrelevant.",
              false,
              "样本量有帮助，但测试必须排除两端的**具体原因**是边界偏倚与小密度，而不是样本量。",
              "Sample size helps, but the specific reason the test must exclude the tails is boundary bias and small density, not sample size."
            ],
            [
              "因为均匀模型只在内部区间有效。",
              "Because the uniform model is only valid on an interior range.",
              false,
              "均匀模型在其整个支撑上都有效；内部限制是估计上的处理，不是模型定义域的限制。",
              "The uniform model is valid on its entire support; the interior restriction is an estimation artefact, not a restriction of the model’s domain."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.15** 在一个明确声明的带宽网格上重复核密度练习。对每个带宽报告平均绝对误差、尾部误差与被修剪观测的占比。",
            "en": "**8.15** Repeat the kernel exercise over a declared bandwidth grid. Report mean absolute error, tail error, and the fraction of observations trimmed for each bandwidth."
          },
          [
            [
              "带宽决定偏差—方差权衡：$h$ 太小则 $\\widehat g_n$ 方差大、伪价值噪声大（尾部尤其严重）；$h$ 太大则过度平滑、在密度变化快的区域引入偏差。三列必须同时报告，因为修剪比例本身随 $h$ 变化并改变剩余样本的构成。",
              "The bandwidth governs a bias–variance trade-off: too small an $h$ leaves $\\widehat g_n$ noisy and the pseudo-values volatile (especially in the tail); too large an $h$ oversmooths and biases regions where the density changes quickly. All three columns must be reported together, because the trimming rate itself moves with $h$ and changes the composition of the retained sample.",
              true,
              "正确。反演把密度放在分母上，所以小 $h$ 的方差被放大；修剪又丢掉 $\\widehat g_n$ 最小的观测，恰好是最难还原的尾部，于是低误差可能只是“把难样本删掉了”。三列一起看才能判断一个带宽是真的更好，还是靠修剪掩盖了尾部误差——这正是本章强调带宽、边界处理与修剪规则都要记录的原因。",
              "Correct. The inversion puts the density in the denominator, so the variance of a small $h$ is amplified; trimming then removes the observations with the smallest $\\widehat g_n$ — exactly the hard tail — so a low error can simply mean the difficult observations were deleted. Only the three columns together show whether a bandwidth is genuinely better or is masking tail error with trimming, which is why the chapter insists that bandwidth, boundary treatment and trimming rule all be recorded."
            ],
            [
              "带宽只影响计算速度，不影响还原精度。",
              "The bandwidth affects only computation time, not recovery precision.",
              false,
              "带宽直接设定 $\\widehat g_n$ 的偏差—方差权衡，从而影响每一个伪价值。",
              "The bandwidth directly sets the bias–variance trade-off of $\\widehat g_n$ and hence every pseudo-value."
            ],
            [
              "只要报告平均绝对误差就够了，修剪比例是内部实现细节。",
              "Reporting mean absolute error is enough; the trimming fraction is an internal implementation detail.",
              false,
              "修剪改变估计对象与保留样本，是结果的一部分，必须报告。",
              "Trimming changes the estimand and the retained sample; it is part of the result and must be reported."
            ],
            [
              "最优带宽一定是最小的那个，因为偏差最小。",
              "The optimal bandwidth is always the smallest one, because bias is smallest there.",
              false,
              "小 $h$ 提高方差并恶化尾部误差，存在权衡而不是角点解。",
              "A small $h$ raises variance and worsens tail error; there is a trade-off, not a corner solution."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.16** 先独立重抽单个出价，再整场重抽拍卖。对伪价值分布的某一个分位数比较这两种不确定性估计。",
            "en": "**8.16** Resample bids independently and then resample whole auctions. Compare the two uncertainty estimates for one quantile of the pseudo-value distribution."
          },
          [
            [
              "整场重抽拍卖给出更宽、更可信的不确定性；独立重抽单个出价会打破同一场拍卖内出价之间的依赖（共享标的、规则与策略环境），通常**低估**不确定性。完整自助还应重估第一步的 $\\widehat G_n,\\widehat g_n$。",
              "Resampling whole auctions gives the wider, more credible uncertainty; resampling individual bids independently breaks the dependence among bids within an auction (shared object, rules and strategic environment) and typically **understates** uncertainty. A full bootstrap must also re-estimate the first-step $\\widehat G_n,\\widehat g_n$.",
              true,
              "正确。抽样单位是拍卖：把一个市场的全部出价与协变量放在一起重抽，才保留了拍卖内相关与拍卖间异质性。独立重抽出价等于假设 2,500 个出价来自 2,500 个独立市场，会人为压低方差。若固定 $\\widehat G_n$ 与 $\\widehat g_n$，第一步估计的不确定性被遗漏，分位数区间还会进一步偏窄。两个错误都会让保留价或收入区间看起来比实际更精确。",
              "Correct. The sampling unit is the auction: resampling the full vector of bids and covariates together preserves within-auction dependence and between-auction heterogeneity. Resampling bids independently pretends 2,500 bids came from 2,500 independent markets and artificially shrinks the variance. Holding $\\widehat G_n$ and $\\widehat g_n$ fixed omits first-step estimation uncertainty and narrows quantile intervals further. Both errors make reserve-price or revenue intervals look more precise than they are."
            ],
            [
              "两种重抽给出相同结果，因为出价是可交换的。",
              "The two resampling schemes give the same answer, because bids are exchangeable.",
              false,
              "同一场拍卖内的出价不可交换：它们共享标的、规则与策略环境，这正是需要整场重抽的原因。",
              "Bids within an auction are not exchangeable: they share an object, rules and a strategic environment, which is exactly why whole auctions must be resampled."
            ],
            [
              "独立重抽更保守，因为它产生更大的方差。",
              "Independent resampling is more conservative because it produces a larger variance.",
              false,
              "忽略拍卖内相关会**低估**方差，因此它偏激进而不是保守。",
              "Ignoring within-auction correlation **understates** the variance, so it is anti-conservative rather than conservative."
            ],
            [
              "只重抽伪价值即可，第一步估计没有不确定性。",
              "Resampling pseudo-values only is enough; first-step estimation carries no uncertainty.",
              false,
              "$\\widehat G_n,\\widehat g_n$ 是估计量；完整自助要重复整个估计过程，包括第一步。",
              "$\\widehat G_n,\\widehat g_n$ are estimators; a full bootstrap repeats the whole estimator, including the first step."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.17** 用种子 777 复现保留价模拟。把成交概率、条件于成交的收入与无条件收入分列报告。",
            "en": "**8.17** Reproduce the reserve simulation with seed 777. Report sale probability, revenue conditional on sale, and unconditional revenue in separate columns."
          },
          [
            [
              "三列分别是：**成交概率** $\\Prb(V_{(n)}\\geq r)$（模拟中核对 $1-0.45^4$）、**条件于成交的收入**（只对已成交拍卖求平均）、以及**无条件收入** $\\mathcal R(r)=\\E[\\ind\\{V_{(n)}\\geq r\\}\\times\\text{中标支付}]$。只报告前两列会丢掉流拍事件。",
              "The three columns are: the **sale probability** $\\Prb(V_{(n)}\\geq r)$ (checked in the simulation against $1-0.45^4$), **revenue conditional on sale** (averaged over sold auctions only), and **unconditional revenue** $\\mathcal R(r)=\\E[\\ind\\{V_{(n)}\\geq r\\}\\times\\text{winner payment}]$. Reporting only the first two drops the no-sale event.",
              true,
              "正确。无条件收入等于条件收入乘以成交概率；更高的保留价在一些成交场次抬高支付，同时提高流拍概率，所以两条曲线形状不同，收入曲线在最大值附近可能很平。模拟在种子 777、120,000 场四投标人拍卖下发现无条件平均收入高于零保留价情形——这是均匀 IPV DGP 内部的反事实，不是对林务局的建议。福利还要另算配置效率与进入成本，收入与福利必须分行。",
              "Correct. Unconditional revenue equals conditional revenue times the sale probability; a higher reserve raises payment in some sold auctions while increasing the chance of no sale, so the two curves differ in shape and the revenue curve can be flat near its maximum. With seed 777 and 120,000 four-bidder auctions the simulation finds higher mean unconditional revenue than at a zero reserve — a counterfactual inside the uniform IPV DGP, not advice to the Forest Service. Welfare additionally requires allocative efficiency and entry costs, and revenue and welfare must be reported in separate rows."
            ],
            [
              "只报告已成交拍卖的中标价即可，流拍没有收入所以不影响比较。",
              "Reporting winning bids among sold lots is enough; no-sale events earn nothing and do not affect the comparison.",
              false,
              "丢掉流拍事件会抬高表面收入，并隐藏更高保留价的广延边际成本——它影响的正是比较本身。",
              "Dropping no-sale events raises apparent revenue and hides the extensive-margin cost of a higher reserve, which is precisely what the comparison is about."
            ],
            [
              "条件收入与无条件收入在无保留价时相等，所以无需分列。",
              "Conditional and unconditional revenue coincide at a zero reserve, so no separate columns are needed.",
              false,
              "它们只在成交概率为 1 时相等；一旦保留价有约束力，两者就不同。",
              "They coincide only when the sale probability is one; once the reserve binds, they differ."
            ],
            [
              "无条件收入一定随保留价上升，因为支付更高。",
              "Unconditional revenue must rise with the reserve, because payments are higher.",
              false,
              "成交概率同时下降，净效应可正可负，收入曲线可能在最大值附近很平。",
              "The sale probability falls at the same time, so the net effect can go either way and the revenue curve can be flat near its maximum."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.18** 加入进入成本，并让投标人在看到自己的价值之后再决定是否进入。用模拟展示：把基准反演直接用于提交的出价，会如何改变还原出的分布。",
            "en": "**8.18** Add an entry cost and let bidders enter after seeing their value. Show through simulation how applying the baseline inversion to submitted bids changes the recovered distribution."
          },
          [
            [
              "若进入取决于价值，提交出价来自**被选择过**的价值分布：只有价值足够高（足以覆盖进入成本、并在对手存在下仍然盈利）的企业才提交标书。把基准反演直接用于这些出价，会把进入选择并进价值分布，还原出的分布相对总体价值分布发生截断／位置移动（通常是向上选择）。",
              "If entry depends on the value, submitted bids come from a **selected** value distribution: only firms whose value is high enough to cover the entry cost and still profit against rivals submit a bid. Applying the baseline inversion straight to those bids folds entry selection into the value distribution, so the recovered distribution is truncated or shifted relative to the population (typically selected upward).",
              true,
              "正确。基准把 $n$ 当作在价值抽取前固定，因此 $G_n$ 是总体价值分布经策略映射的像；一旦企业在看到价值后才进入，被观测的出价条件于 $V\\geq\\bar v$（进入阈值），$\\widehat G_n$ 估计的是选择后的出价分布，反演自然还原选择后的价值。这与本章早期“参与依赖私人信息时，提交出价的价值分布不同于总体价值分布”的结论一致；修复办法是对进入建模，或条件于使参与外生的信息。",
              "Correct. The baseline fixes $n$ before values are drawn, so $G_n$ is the image of the population value distribution under the strategy; once firms enter after observing their value, observed bids are conditional on $V\\geq\\bar v$ (the entry threshold), $\\widehat G_n$ estimates the post-selection bid distribution, and the inversion recovers post-selection values. This matches the chapter’s earlier point that with participation depending on private information the value distribution among submitted bids differs from the population; the fix is to model entry or condition on information that makes participation exogenous."
            ],
            [
              "进入成本只会改变投标人数，不改变被还原的价值分布。",
              "An entry cost changes only the bidder count, not the recovered value distribution.",
              false,
              "它改变了哪些价值进入样本，而反演读的正是样本的出价分布，所以还原对象随之改变。",
              "It changes which values enter the sample, and the inversion reads the sample bid distribution, so the recovered object changes."
            ],
            [
              "基准反演会自动校正进入选择，因为 $n$ 已进入公式。",
              "The baseline inversion automatically corrects for entry selection, because $n$ already appears in the formula.",
              false,
              "$n$ 进入加成项，但它无法撤销“条件于 $V\\geq\\bar v$”这一选择；两者是不同的问题。",
              "$n$ enters the markup but cannot undo conditioning on $V\\geq\\bar v$; the two are different problems."
            ],
            [
              "只要把出价按 $n$ 分组，选择问题就消失了。",
              "Grouping bids by $n$ makes the selection problem disappear.",
              false,
              "按 $n$ 分组不使参与独立于价值；在每个 $n$ 内部仍然只有被选择的价值出现。",
              "Grouping by $n$ does not make participation independent of value; within each $n$ the selected values are still all that appear."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**模型评估（Model assessment）**：把哪些事实有来源、哪些只是假设写清楚，并设计一个能真正区分模型的含义。",
            "en": "**Model assessment:** make explicit which facts have sources and which are only assumptions, then design an implication that genuinely distinguishes models."
          }
        ],
        [
          "q",
          {
            "zh": "**8.19** 为一次木材拍卖应用起草证据表。表中要包含：拍卖规则、观测到的投标人数、保留价执行情况、投标人身份与地块协变量各自的来源。没有来源支撑的单元格留空。",
            "en": "**8.19** Draft an evidence table for a timber application. Include the source for the auction rule, observed bidder counts, reserve enforcement, bidder identities, and tract covariates. Leave unsupported cells blank."
          },
          [
            [
              "每一行都要有来源：拍卖规则（法律／制度文本）、观测投标人数（拍卖档案）、保留价是否真正执行（规则与档案核对）、投标人身份（企业名录或投标记录）、地块协变量（林务局踏勘与地块档案）。没有来源的单元格留空，而不是填入假设或常识。",
              "Every row needs a source: the auction rule (legal or institutional text), observed bidder counts (auction records), whether the reserve was actually enforced (rule checked against records), bidder identities (firm directories or bid records), and tract covariates (Forest Service cruise and tract files). Cells without a source are left blank rather than filled with an assumption or common sense.",
              true,
              "正确。证据表的作用是让“哪些事实被制度来源支持、哪些只是模型假设”可见。留空不是失败，而是准确的记录：它标出识别所依赖但尚未被证实的地方。本章的仓库没有那些木材数据，所以真正的应用表格在这里无法填满——本地只有均匀 IPV 的实现检查。把空白填上先验，会让后面的反演结论看起来比证据更强。",
              "Correct. The point of the table is to make visible which facts institutional sources support and which are only model assumptions. A blank is not a failure but an accurate record: it marks where identification depends on something unverified. The repository does not contain the timber data, so a real application table cannot be completed here — locally there is only the uniform IPV implementation check. Filling the blanks with priors would make the later inversion look better supported than the evidence allows."
            ],
            [
              "缺失单元格应填入文献中的典型值，以保证表格完整。",
              "Missing cells should be filled with typical values from the literature so the table is complete.",
              false,
              "照搬典型值会制造这次应用并没有收集到的证据，把外部信息伪装成本样本事实。",
              "Importing typical values manufactures evidence this application did not assemble, disguising external information as sample fact."
            ],
            [
              "只要投标人数与出价可得，其余行都可以省略。",
              "As long as bidder counts and bids are available, the remaining rows can be omitted.",
              false,
              "规则、保留价执行与身份决定了哪种反演有效；省略它们等于隐藏识别假设。",
              "The rule, reserve enforcement and identities determine which inversion is valid; omitting them hides the identifying assumptions."
            ],
            [
              "证据表的目的是汇总估计结果，不是记录来源。",
              "The purpose of the evidence table is to collect estimation results, not to record sources.",
              false,
              "它是来源表；没有来源的结果无法被审计，也无法判断模型假设是否被制度事实支持。",
              "It is a provenance table; results without provenance cannot be audited and it is impossible to tell whether modeling assumptions are supported by institutional facts."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**8.20** 设计一个利用投标人数变化来区分私人价值与共同价值的实证含义。并说明：如果投标人数是内生的，这一比较为什么会失效。",
            "en": "**8.20** Design one empirical implication that could distinguish private values from common values using bidder-count variation. State why the comparison would fail if bidder counts were endogenous."
          },
          [
            [
              "在 GPV 反演**按 $n$ 分别**还原后，私人价值下伪价值的条件分布不随 $n$ 系统移动；共同价值下中标对更多对手是坏消息，伪价值分布随 $n$ 增大而左移。若投标人数内生（企业因预期价值或成本而进入），$n$ 就与被还原的价值相关，这个比较会把进入选择误读成共同价值，检验失效。",
              "After the GPV inversion is applied **within each $n$**, the conditional distribution of pseudo-values does not shift systematically with $n$ under private values; under common values winning against more rivals is bad news and the pseudo-value distribution shifts left as $n$ grows. If bidder counts are endogenous (firms enter because of anticipated value or cost), $n$ is correlated with the recovered values, the comparison misreads entry selection as a common-value effect, and the test fails.",
              true,
              "正确。这就是 Haile、Hong、Shum (2003) 用投标人数变化与伪价值分布检验私人价值的思路：私人价值下同一条件价值分布应跨 $n$ 稳定，共同价值下中标事件的坏消息随 $n$ 增强。但该检验的合理性依赖投标人数相对于私人价值新息外生；若进入取决于价值，伪价值分布本身随 $n$ 变化，方向可能被选择性进入污染，无法与共同价值区分。修复需要对进入建模，或使用使 $n$ 外生的制度变动。",
              "Correct. This is the logic by which Haile, Hong and Shum (2003) use bidder-count variation and pseudo-value distributions to test private values: under private values the same conditional value distribution should be stable across $n$, whereas under common values the bad news of winning strengthens with $n$. The test is valid only if the bidder count is exogenous with respect to the private-value innovation; if entry depends on value, the pseudo-value distribution itself moves with $n$ and the direction can be contaminated by selective entry, so it cannot separate the two models. The fix is to model entry or exploit institutional variation that makes $n$ exogenous."
            ],
            [
              "可以用总出价数的变化来区分，因为人数与出价数总是成比例。",
              "The variation in the total number of bids can be used, because counts and bids are always proportional.",
              false,
              "相关变异是跨 $n$ 定义的分组，而不是出价总数；按比例放大不提供额外识别内容。",
              "The relevant variation is across $n$-defined groups, not the raw total of bids; proportionality adds no identifying content."
            ],
            [
              "只要在回归里加入 $n$ 就能区分两种模型，无需关心 $n$ 的来源。",
              "Including $n$ in a regression distinguishes the two models; the origin of $n$ does not matter.",
              false,
              "加入内生变量不能去除选择相关性：伪价值与 $n$ 同时被进入过程决定，系数没有因果解释。",
              "Including an endogenous variable does not remove the selection correlation: pseudo-values and $n$ are jointly determined by the entry process, so the coefficient has no causal reading."
            ],
            [
              "私人价值与共同价值在数据上不可区分，因此不必设计检验。",
              "Private and common values are empirically indistinguishable, so no test need be designed.",
              false,
              "在声明外生性的条件下，投标人数变化确实提供识别内容，所以这个检验值得设计并为其假设辩护。",
              "Under stated exogeneity, bidder-count variation does provide identifying content, which is why the test is worth designing and its assumptions worth defending."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s11",
      "t": {
        "zh": "注释与延伸阅读",
        "en": "Notes and further reading"
      },
      "bl": [
        [
          "p",
          {
            "zh": "**注释与延伸阅读（Notes and further reading）**",
            "en": "**Notes and further reading**"
          }
        ],
        [
          "p",
          {
            "en": "The payment rule changes value recovery. In a second-price sealed-bid auction, the highest bidder wins and pays the highest opposing bid, $h$. A bidder with known private value $v$ gains $v-h$ by winning: winning is desirable when $h<v$ and undesirable when $h>v$. Bidding $b=v$ implements that decision for every opposing bid; indifference at equality makes truth-telling weakly dominant. Vickrey (1961), “Counterspeculation, Auctions, and Competitive Sealed Tenders,” establishes this mechanism. In an ideal continuous-price English auction under the same private-value environment and no reserve, bidders exit at their values, so the highest-value bidder pays the second-highest value. A Dutch auction instead charges the first accepted descending price. The first-price GPV shading correction therefore does not apply to truthful second-price bids or English exit values.",
            "zh": "支付规则改变了价值恢复的方法。在第二价格密封投标拍卖中，最高出价者中标，但支付最高的对手出价 $h$。私人价值已知为 $v$ 的投标人中标后获利 $v-h$：$h<v$ 时愿意中标，$h>v$ 时不愿中标。报出 $b=v$ 对每个对手出价都实现这一选择；相等时无差异，因此真实报价是弱占优策略。Vickrey（1961）的《Counterspeculation, Auctions, and Competitive Sealed Tenders》（反投机、拍卖与竞争性密封投标）研究了这一机制。在相同私人价值环境、无保留价的理想连续升价英式拍卖中，投标人到达自身价值时退出，最高价值者支付第二高的价值。荷式拍卖则从高价向下降，按第一个被接受的价格收费。因此，一级价格 GPV 的压价修正不能用于真实的第二价格报价或英式退出价值。"
          }
        ],
        [
          "p",
          {
            "en": "With correlated private values, the first-price winning probability must be conditioned on the bidder’s own information. With common or interdependent values, English-auction exits can also reveal information about the winner’s payoff. Athey and Haile (2002) examine identification under the information and equilibrium restrictions appropriate to each format; the private-value comparison alone does not settle those richer cases.",
            "zh": "私人价值相关时，一级价格拍卖的中标概率必须条件于投标人掌握的信息。价值共同或相互依赖时，英式拍卖中的退出还可能透露影响中标者收益的信息。Athey 与 Haile（2002）研究各机制在相应信息结构与均衡限制下的识别；上面的私人价值比较不足以解决这些更丰富的情形。"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "Guerre、Perrigne、Vuong（2000）在 IPV 模型下给出了密封一级价格拍卖的两步非参数估计量。",
              "en": "Guerre, Perrigne and Vuong (2000) derive the two-step nonparametric estimator for first-price auctions under the IPV model."
            },
            {
              "zh": "Athey、Haile（2002）研究不同拍卖记录在私人价值与共同价值模型下分别能识别什么。",
              "en": "Athey and Haile (2002) study what different auction records identify across private- and common-values models."
            },
            {
              "zh": "Haile、Hong、Shum（2003）用基于出价的伪价值与投标人数变化，检验美国林务局木材拍卖中的私人价值含义。",
              "en": "Haile, Hong and Shum (2003) use bid-based pseudo-values and bidder-count variation to test private-values implications in U.S. Forest Service timber auctions."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "这些来源承担不同的任务。GPV 提供基准反演与估计量；Athey 与 Haile 梳理拍卖数据的识别内容；Haile、Hong、Shum 提供本章开头的木材实证环境。本地仓库只提供均匀 IPV 的实现检查，它既不是木材数据，也不是对任何观测拍卖的估计。",
            "en": "These sources do different jobs. GPV supplies the baseline inversion and estimator; Athey and Haile map the identification content of auction data; Haile, Hong and Shum supply the empirical timber setting used at the start of this chapter. The local repository supplies only a uniform IPV implementation check — neither timber data nor an estimate for any observed auction."
          }
        ]
      ]
    }
  ],
  "tail": [
    [
      "co",
      "takeaway",
      {
        "zh": "**本章确立了什么。** 投标单只有在**拍卖环境被明确指定之后**才包含足以做反演的信息。在对称风险中性 IPV 之下，出价累计分布、出价密度与投标人数通过 $v=b+\\frac{G_n(b)}{(n-1)g_n(b)}$ 还原出一个伪价值；核估计让这件事可操作，但**密度在分母上，使它在支撑稀薄处格外敏感**。林务局档案同时给出了怀疑基准的理由：一次性总付与按量计价的支付规则不同；踏勘制造了公共信息、也可能留下投标人特异信息的空间；**进入可以取决于准备标书的成本**——这些制度事实决定了哪种反演才是合适的。本地实验室确立的是一条更窄的结论：**当模拟器服从四投标人均匀 IPV 模型、且真实出价分布已知时，GPV 反演能还原每一个模拟价值**；核与保留价测试在同一维护 DGP 下检查了相关代码路径，**它们并不确立观测拍卖具有私人价值、风险中性、对称性或外生参与**。",
        "en": "**What this chapter established.** The bid sheet contains enough information for the inversion only **after the auction environment is specified**. Under symmetric risk-neutral IPV, the bid CDF, bid density and bidder count recover a pseudo-value through $v=b+\\frac{G_n(b)}{(n-1)g_n(b)}$; kernel estimation makes that feasible, but **the density sits in a denominator, which makes the recovery sensitive near thin support**. The Forest Service record also contains reasons to question the baseline: payment rules differ between lump-sum and scaled sales; cruises create public information and may leave room for bidder-specific information; and **entry can depend on the cost of preparing a bid** — institutional facts that determine which inversion is appropriate. The local laboratory established one narrower result: **when the simulator obeys the four-bidder uniform IPV model and the true bid distribution is supplied, GPV inversion recovers every simulated value**; the kernel and reserve tests check related code paths under the same maintained DGP, and **they do not establish that an observed auction has private values, risk neutrality, symmetry, or exogenous participation.**"
      }
    ],
    [
      "q",
      {
        "zh": "两场拍卖里都出现出价 75，一场有 2 个投标人、一场有 6 个。按 GPV 反演，为什么这两个出价**不蕴含**同一个价值？",
        "en": "Two auctions both contain a bid of 75, one with 2 bidders and one with 6. Under the GPV inversion, why do these two bids **not** imply the same value?"
      },
      [
        [
          "因为反演式里的加成项 $\\frac{G_n(b)}{(n-1)g_n(b)}$ 含 $n$，而 $G_n$、$g_n$ 本身是按投标人数分别估计的条件分布。",
          "Because the markup term $\\frac{G_n(b)}{(n-1)g_n(b)}$ contains $n$, and $G_n$ and $g_n$ are themselves estimated conditional on the bidder count.",
          true,
          "正确。反演是在**每个 $n$ 内部**做的：策略、出价分布与密度都条件于 $n$。把不同 $n$ 的拍卖混池而不用 $n$ 条件化，还原出来的是另一个对象。",
          "Correct. The inversion is performed **within each $n$**: the strategy, bid distribution and density are all conditional on the bidder count. Pooling different $n$ without conditioning recovers a different object."
        ],
        [
          "因为投标人数更多的那场拍卖里，投标人的价值一定更高。",
          "Because bidders must have higher values in the auction with more participants.",
          false,
          "拍卖之间的价值水平并不由人数决定；人数是被给定（或内生决定）的环境特征，不是价值高低的证据。",
          "Value levels across auctions are not determined by the number of participants; the count is a feature of the environment, given or endogenously determined, not evidence about value levels."
        ],
        [
          "因为 75 这个数只在两家都高于保留价时才有意义。",
          "Because the number 75 is only meaningful when it exceeds the reserve in both sales.",
          false,
          "保留下限会截断哪部分出价被观测到，但它不是“同一个出价对应不同价值”的原因；基准模型本身没有约束性保留价。",
          "A reserve truncates which bids are observed, but it is not why the same bid maps to different values; the baseline model has no binding reserve at all."
        ]
      ]
    ]
  ]
};
