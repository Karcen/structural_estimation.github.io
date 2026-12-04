/* Bilingual lesson with current observed-data scope. */
window.SE_P = window.SE_P || {};
window.SE_P["27"] = {
  "sub": {
    "zh": "2026年10月1日检查的 AEA 政策标识为2026年2月版本，覆盖接受前的实证、模拟及实验研究，并有记录法律/访问限制的例外。README 模板为强烈建议，不是强制；也并非普遍要求合成替代数据。其他期刊应另行检查。",
    "en": "The AEA policy checked October 1, 2026 identifies a February 2026 version and covers empirical, simulation and experimental work before acceptance, with documented legal/access exceptions. Its README template is strongly encouraged, not compulsory; synthetic substitutes are not universally required. Check other journals separately."
  },
  "lead": [
    [
      "lead",
      {
        "zh": "结构估计中的可复现性**不止于共享代码**。它要求把从数据到结论的**认识论链条**（epistemic chain）展示得足够清楚，使读者能够核查它。一个结构估计是一个命题：给定这个模型、这些数据与这些维护假设，使似然最大的参数值是 $\\hat{\\theta}$，标准误为 $\\widehat{se}$。这条链上的每一环都可以**独立地**失败。数据可能无法再取得；模型实现可能含有一个略读论文的读者看不见的错误；求解器容差可能松到使所报告的极优点其实不是极优点；模拟的随机种子可能在不同运行之间变化。**只处理其中第一个问题的复现包满足了一项归档要求；处理了全部这些问题的复现包则推进了科学。**",
        "en": "Reproducibility in structural estimation requires more than sharing code. It requires making the **epistemic chain** from data to conclusion visible enough that a reader can verify it. A structural estimate is a claim: given this model, these data, and these maintained assumptions, the parameter value that maximizes the likelihood is $\\hat{\\theta}$ with standard error $\\widehat{se}$. Each link in that chain can fail independently. The data might not be recoverable. The model implementation might contain an error invisible to a reader skimming the paper. The solver tolerances might be loose enough that the reported optimum is not actually an optimum. The random seed for simulation might vary across runs. **A replication package that addresses only the first of these concerns satisfies a filing requirement. A replication package that addresses all of them advances the science.**"
      }
    ],
    [
      "p",
      {
        "zh": "本章被组织成一份**实践指南**。它从概念层面——可复现性对结构工作意味着什么——出发，经过项目组织、数据来源、代码结构与数值文档的技术细节，最后落到期刊投稿的具体要求。目标不是一张清单，而是一种**思维习惯**：从写下第一行代码的那一刻起，就把研究建成每一个论断都可被独立核验的样子。",
        "en": "This chapter is organized as a practical guide. It moves from the conceptual — what reproducibility means for structural work — through the technical details of project organization, data provenance, code structure, and numerical documentation, and ends with the concrete requirements of journal submission. The goal is not a checklist but a **habit of mind**: building research so that every claim is independently verifiable from the moment the first line of code is written."
      }
    ],
    [
      "co",
      "prereq",
      {
        "zh": "本章反复出现三个具体对象：第 11 章的 **Rust (1987) 公共汽车引擎更换模型**（NFXP 估计、Zurcher 数据、条件选择概率图）、一份 **NFXP 的配置文件**，以及一份**收敛诊断日志**。若对 NFXP 的内层（Bellman 方程求解）与外层（似然最大化）循环不熟悉，请先回看第 10–11 章的嵌套不动点算法；本章关心的不是如何算，而是**如何记录与核查**所算的东西。",
        "en": "Three concrete objects recur throughout this chapter: the **Rust (1987) bus engine replacement model** of Chapter 11 (NFXP estimation, the Zurcher data, the conditional choice probability plot), a **configuration file for NFXP**, and a **convergence diagnostics log**. If the inner (Bellman equation solution) and outer (likelihood maximization) loops of NFXP are unfamiliar, revisit the nested fixed point algorithm of Chapters 10–11 first; this chapter is not about how to compute those objects but about **how to record and verify** what was computed."
      }
    ]
  ],
  "secs": [
    {
      "id": "s1",
      "t": {
        "zh": "可复现性作为模型纪律",
        "en": "Reproducibility as model discipline"
      },
      "bl": [
        [
          "p",
          {
            "zh": "一个结构估计**不是一个数字**。它是一个具有结构的命题：给定模型 $\\mathcal{M}$、数据 $\\mathcal{D}$ 与维护假设 $\\mathcal{A}$，参数向量 $\\hat{\\theta}\\in\\Theta$ 满足下面这个最大化问题，并伴随估计协方差 $\\hat{V}(\\hat{\\theta})$。命题的每一个元素——$\\mathcal{D}$、$\\mathcal{M}$、$\\mathcal{A}$、最大化过程，以及协方差估计量——**都可以独立地失败**。可复现性意味着每一个元素都是**可核查的**（checkable）。",
            "en": "A structural estimate is not a number. It is a claim with a structure: given model $\\mathcal{M}$, data $\\mathcal{D}$, and maintained assumptions $\\mathcal{A}$, the parameter vector $\\hat{\\theta} \\in \\Theta$ satisfies the maximization below, with estimated covariance $\\hat{V}(\\hat{\\theta})$. Each element of that claim — $\\mathcal{D}$, $\\mathcal{M}$, $\\mathcal{A}$, the maximization procedure, and the covariance estimator — **can fail independently**. Reproducibility means each element is **checkable**."
          }
        ],
        [
          "eq",
          "\\hat{\\theta} = \\arg\\max_{\\theta \\in \\Theta} \\, \\mathcal{L}(\\theta \\mid \\mathcal{D}, \\mathcal{M}, \\mathcal{A})",
          "结构估计命题的中心对象：给定数据、模型与维护假设的似然最大化",
          "The central object of the structural claim: likelihood maximization given data, model, and maintained assumptions"
        ],
        [
          "p",
          {
            "zh": "这个框架之所以重要，是因为它把问题**定位正确**了。可复现性不是发表后的义务，不是在项目末尾才需要满足的一项期刊要求，也不是对研究征收的官僚税。它是**结构估计实践内在的认识论标准**。如果数据无法再取得，命题 $\\hat{\\theta}$ 就条件于某个读者无法检查的东西。如果模型实现含有未记录的近似，上式中的 $\\mathcal{M}$ 就不是论文所说的那个 $\\mathcal{M}$。如果求解器容差太松，所报告的极大值可能不是一个极大值。**这些错误都可以在没有研究者任何欺骗意图的情况下发生——它们是文档的失败，不是诚实的失败。**",
            "en": "This framing matters because it locates the problem correctly. Reproducibility is not a post-publication obligation, a journal requirement to be satisfied at the end of a project, or a bureaucratic tax on research. It is an **epistemic standard internal to the practice of structural estimation**. If the data cannot be recovered, the claim $\\hat{\\theta}$ is conditioned on something a reader cannot examine. If the model implementation contains an undocumented approximation, $\\mathcal{M}$ in the equation above is not what the paper says it is. If the solver tolerance is loose, the reported maximum may not be a maximum. **The estimate can be wrong in any of these ways without any deception on the researcher’s part. These are failures of documentation, not of honesty.**"
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**结构工作中的可复现性失败倾向于聚集在三个位置。**（1）**数据来源**：用于估计的清洗后样本无法从原始数据与代码重建，因为清洗步骤是交互式执行的、覆盖了原始文件，或只存在于研究者的记忆里。（2）**模型实现**：代码中的价值函数、似然或矩函数与论文里的公式不同，通常通过符号、下标或归一化这类**微小差异**，它们会复合成估计值上非平凡（non-trivial）的差异。（3）**数值设定**：内层与外层求解器容差、起始值、不动点迭代次数与收敛准则只设一次便不再复查，于是使用不同默认值的复现者得到不同答案，**并且无法判断这个差异是否是实质性的**。",
            "en": "**Reproducibility failures in structural work tend to cluster around three sites.** (1) **Data provenance**: the cleaned sample used for estimation cannot be reconstructed from the raw data and the code, because cleaning steps were applied interactively, saved over the original, or documented only in a researcher’s memory. (2) **Model implementation**: the value function, likelihood, or moment function in the code differs from the formula in the paper, usually through small discrepancies — a sign, an index, a normalization — that compound into non-trivial differences in estimates. (3) **Numerical settings**: inner and outer solver tolerances, starting values, the number of fixed-point iterations, and the convergence criterion are set once and never revisited, so that a replicator who uses different defaults reaches a different answer **and cannot tell whether the difference is substantive**."
          }
        ],
        [
          "p",
          {
            "zh": "可复现性的标准**直接来自上面那个命题的结构**。每一个元素都必须是可核查的：",
            "en": "The standard for reproducibility follows **directly from the structure of that claim**. Every element must be checkable:"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "归档法律允许再分发的原始输入，或记录精确抽取与可复现访问路径。合成类似数据检验逻辑，但不能复现实证估计。",
              "en": "Archive legally redistributable raw inputs or document the exact extract and reproducible access route. Synthetic analogs test logic but cannot reproduce the empirical estimate."
            },
            {
              "zh": "模型实现 $\\mathcal{M}$ **可被检查**：计算 $\\mathcal{L}(\\theta \\mid \\mathcal{D}, \\mathcal{M}, \\mathcal{A})$ 的代码与论文中的公式**逐行对应**，且这种对应是可记录的。",
              "en": "The model implementation $\\mathcal{M}$ **is inspectable**: the code that computes $\\mathcal{L}(\\theta \\mid \\mathcal{D}, \\mathcal{M}, \\mathcal{A})$ corresponds **line by line** to the formulas in the paper, and the correspondence is documentable."
            },
            {
              "zh": "维护假设 $\\mathcal{A}$ **是显式的**：样本限制、归一化选择、分布假设与状态空间离散化都在论文中陈述，并在代码中以相同方式实现。",
              "en": "The maintained assumptions $\\mathcal{A}$ **are explicit**: sample restrictions, normalization choices, distributional assumptions, and state space discretizations are stated in the paper and implemented identically in the code."
            },
            {
              "zh": "优化过程**有文档**：容差选择、起始值、迭代次数、解处的梯度范数、极优点处的 Hessian 特征值都与估计值一起被记录。",
              "en": "The optimization procedure **is documented**: tolerance choices, starting values, iteration counts, gradient norms at the solution, and Hessian eigenvalues at the optimum are recorded alongside the estimates."
            },
            {
              "zh": "输出**可由单条命令重建**：运行一个入口脚本就能按顺序、无需人工干预地复现论文中的每一张表与每一张图。",
              "en": "The output is **regenerable from a single command**: running one entry-point script reproduces every table and figure in the paper, in order, without manual intervention."
            }
          ]
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "**这些要求没有一项在技术上很难。** 它们全部要求的是从研究伊始就具备的**项目组织纪律**，而不是投稿时的回溯性清理。其实际含义是：**可复现性实践与研究实践不可分离**。一个被建造成可复现的项目，同时也是一个研究者能够信任自己结果的项目，因为从数据到结论的链条对研究者本人也是透明的。",
            "en": "**None of these requirements is technically demanding.** All of them require **discipline in project organization** from the beginning of the research, rather than a retrospective cleanup at submission. The practical implication is that **reproducibility practices and research practices are not separable**. A project that is built to be reproducible is also a project where the researcher can trust their own results, because the chain from data to conclusion is transparent to the researcher themselves."
          }
        ],
        [
          "q",
          {
            "zh": "本章为什么把可复现性称为一种**模型纪律**，而不是一项**发表后的义务**？",
            "en": "Why does this chapter call reproducibility a form of **model discipline** rather than a **post-publication obligation**?"
          },
          [
            [
              "因为一个估计值本身就是一个含有五个可独立失败元素的结构性命题（$\\mathcal{D}$、$\\mathcal{M}$、$\\mathcal{A}$、最大化过程、协方差估计量），可复现性要求这五个元素各自**可核查**——这是结构估计实践内在的认识论标准",
              "Because an estimate is itself a structural claim with five independently failable elements ($\\mathcal{D}$, $\\mathcal{M}$, $\\mathcal{A}$, the maximization procedure, the covariance estimator), and reproducibility requires each of the five to be **checkable** — an epistemic standard internal to structural practice",
              true,
              "这正是本章开篇的定位。命题 $\\hat{\\theta}=\\arg\\max_{\\theta\\in\\Theta}\\mathcal{L}(\\theta\\mid\\mathcal{D},\\mathcal{M},\\mathcal{A})$ 的每一环都能独立失败：数据可能要不到、模型实现可能与公式不符、容差可能太松使报告的极优点不是极优点、种子可能变化。因此可复现性不是外部强加的手续，而是把命题本身变得可核查。",
              "This is exactly the chapter’s framing. Each link of $\\hat{\\theta}=\\arg\\max_{\\theta\\in\\Theta}\\mathcal{L}(\\theta\\mid\\mathcal{D},\\mathcal{M},\\mathcal{A})$ can fail independently: data may be unobtainable, the implementation may not match the formulas, tolerances may be so loose that the reported optimum is not an optimum, seeds may vary. Reproducibility is therefore not an externally imposed formality but the act of making the claim itself checkable."
            ],
            [
              "因为自 2019 年起 AEA 就强制要求提交复现包",
              "Because the AEA has required replication packages since 2019",
              false,
              "这项要求自 2019 年起就存在，但**外部要求不是本章的理由**。本章明确说可复现性不是“在项目末尾才需要满足的一项期刊要求”，把它还原为期刊规定恰好误解了它的认识论地位。",
              "The requirement dates to 2019, but **an external requirement is not the chapter’s reason**. The chapter explicitly says reproducibility is not “a journal requirement to be satisfied at the end of a project”; reducing it to a journal rule misreads its epistemic status."
            ],
            [
              "因为可复现的论文引用率更高",
              "Because reproducible papers are cited more",
              false,
              "源文从未作此因果主张。本章关于“可复现的项目也是研究者能信任自己结果的项目”的论断是**认识论**的（链条透明），不是文献计量学的。",
              "The source never makes this causal claim. The chapter’s statement that a reproducible project is one whose results the researcher can trust is **epistemic** (the chain is transparent), not bibliometric."
            ],
            [
              "因为结构模型的似然函数计算量大，需要额外的算力预算",
              "Because structural likelihoods are computationally expensive and need an extra compute budget",
              false,
              "计算量是另一个议题。本章恰恰强调这些要求**没有一项在技术上很难**，它们要求的是项目组织纪律，而不是更多算力。",
              "Computational cost is a separate matter. The chapter stresses that **none of these requirements is technically demanding**; they require organizational discipline, not more compute."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s2",
      "t": {
        "zh": "项目作为有向无环图",
        "en": "The project as a directed acyclic graph"
      },
      "bl": [
        [
          "p",
          {
            "zh": "一个研究项目可以被表示成一个**有向无环图**（DAG）：节点是文件——原始数据、处理后数据、代码脚本、中间输出与最终输出；边表示“被……消费”或“产生”的关系。**一个可复现的项目，就是这张图是显式的、且每一条边都可以被重新执行的项目。** 如果图是隐含的——研究者靠记忆而非代码知道操作顺序——那么无论所有文件是否都在，这个项目都**不是**可复现的。",
            "en": "A research project can be represented as a **directed acyclic graph** (DAG) in which nodes are files — raw data, processed data, code scripts, intermediate outputs, and final outputs — and edges represent the relation “is consumed by” or “produces.” **A reproducible project is one in which this graph is explicit and every edge can be re-executed.** A project in which the graph is implicit, where a researcher knows the order of operations from memory rather than from code, is **not** reproducible, regardless of whether all the files are present."
          }
        ],
        [
          "p",
          {
            "zh": "对结构估计项目而言，自然的节点类别有五类：",
            "en": "The natural node categories for a structural estimation project are:"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**原始数据。** 下载或收到时的文件，**永不修改**。原始文件带有来源记录：来源 URL 或数据申请标识符、访问日期，以及收到文件的 SHA-256 哈希。",
              "en": "**Raw data.** Files as downloaded or received, **never modified**. A raw file has a provenance record: its source URL or data application identifier, the access date, and the SHA-256 hash of the file as received."
            },
            {
              "zh": "**处理后数据。** 通过对原始数据运行代码而生成的清洗、合并或重塑后的数据文件。它们是**中间节点**：有父节点（原始数据与清洗脚本）也有子节点（消费它们的估计脚本）。",
              "en": "**Processed data.** Cleaned, merged, or reshaped data files produced by running code on raw data. These are intermediate nodes: they have parents (the raw data and the cleaning script) and children (the estimation scripts that consume them)."
            },
            {
              "zh": "**代码脚本。** DAG 中的函数。一个脚本有**被定义的输入与被定义的输出**；它不应读写这些定义之外的任何文件。",
              "en": "**Code scripts.** Functions in the DAG. A script has **defined inputs and defined outputs**; it should not read from or write to files outside those definitions."
            },
            {
              "zh": "**中间输出。** 估计出的参数向量、收敛日志、模拟抽样，以及任何被下游脚本消费、但不是最终交付物的计算输出。",
              "en": "**Intermediate outputs.** Estimated parameter vectors, convergence logs, simulation draws, and any other computational output that is consumed by downstream scripts but is not a final deliverable."
            },
            {
              "zh": "**最终输出。** 出现在论文中的表格与图形。它们是 DAG 的**终端节点**：有父节点，没有子节点。",
              "en": "**Final outputs.** Tables and figures that appear in the paper. These are **terminal nodes** of the DAG: they have parents but no children."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "**论文的最终 PDF 本身也应当是一个终端节点**，由一次 $\\LaTeX$ 编译步骤产生，该步骤的输入是源文件与最终输出文件。当 PDF 是 DAG 的终端节点时，整篇论文——包括正文、表格与图形——都可以由**单条命令**重建。",
            "en": "**The final PDF of the paper should itself be a terminal node**, produced by running a $\\LaTeX$ compilation step whose inputs are the source files and the final output files. A project in which the PDF is a terminal node of the DAG is one in which the entire paper — including text, tables, and figures — can be regenerated from a single command."
          }
        ],
        [
          "p",
          {
            "zh": "有若干工具可以把 DAG 在软件项目中显式化。对结构估计工作而言最相关的三个是 **Make、Snakemake 与 DVC**。",
            "en": "Several tools exist for making DAGs explicit in software projects. The three most relevant for structural estimation work are **Make, Snakemake, and DVC**."
          }
        ],
        [
          "p",
          {
            "zh": "**Make** 是最古老、最可移植的。一份 `Makefile` 定义形如下式的规则：",
            "en": "**Make** is the oldest and most portable. A `Makefile` defines rules of the form"
          }
        ],
        [
          "code",
          "output_file: input_file_1 input_file_2\n    command_to_produce_output"
        ],
        [
          "p",
          {
            "zh": "当调用 `make output_file` 时，Make 检查 `output_file` 是否存在、以及它是否比输入更新。若不是，则运行命令。**这种依赖追踪恰恰就是被显式化的 DAG。** 一份结构项目的 `Makefile` 可以为数据清洗、估计与图形生成定义规则，并以论文 PDF 作为最终目标。入口点就是 `make paper.pdf`，它只重跑那些输出已经过期的步骤。",
            "en": "When `make output_file` is invoked, Make checks whether `output_file` exists and whether it is newer than its inputs. If not, it runs the command. **This dependency tracking is exactly the DAG made explicit.** A `Makefile` for a structural project might define rules for data cleaning, estimation, and figure generation, with the paper PDF as the final target. The entry point is then `make paper.pdf`, which re-runs exactly those steps whose outputs are stale."
          }
        ],
        [
          "p",
          {
            "zh": "**Snakemake** 用 Python 语法扩展了 Make 范式，并支持模式匹配规则、通配符输入与集群作业提交。对于包含许多**相似**估计任务的项目——例如 bootstrap 标准误、跨产业定义的设定检验、或对样本期的稳健性——Snakemake 的模式匹配比 Make 表达力强得多。Snakemake 中的一条规则形如：",
            "en": "**Snakemake** extends the Make paradigm with Python syntax and support for pattern-matching rules, wildcard inputs, and cluster job submission. For projects with many **similar** estimation tasks — bootstrapped standard errors, specification checks across industry definitions, or robustness to sample period — Snakemake’s pattern matching is substantially more expressive than Make’s. A rule in Snakemake looks like:"
          }
        ],
        [
          "code",
          "rule estimate_model:\n    input:\n        data = \"data/processed/estimation_sample.csv\",\n        config = \"config/nfxp_settings.yaml\"\n    output:\n        params = \"output/estimates/theta_hat.csv\",\n        log = \"output/logs/convergence.txt\"\n    script:\n        \"code/estimation/run_nfxp.py\""
        ],
        [
          "p",
          {
            "zh": "这条规则**明确写出了估计步骤读哪些文件、写哪些文件**。如果输入不存在，Snakemake 会拒绝运行该规则；如果输入自上次产出以来发生了变化，它会重新运行该规则。",
            "en": "The rule makes explicit **exactly which files the estimation step reads and writes**. Snakemake will refuse to run the rule if the inputs do not exist, and will re-run it if the inputs have changed since the output was last produced."
          }
        ],
        [
          "p",
          {
            "zh": "**DVC**（Data Version Control）是为数据文件大到无法存进 Git 仓库的项目设计的。DVC 把数据文件与模型输出**与代码一起**追踪，用一个轻量的指针系统把实际文件保存在远端存储（S3、Google Drive、系里的服务器），在 Git 历史里只记录文件哈希。这实现了**数据版本化**：无需把二进制数据提交进 Git，就能复现当前输出或任何更早提交的输出。",
            "en": "**DVC** (Data Version Control) is designed for projects where the data files are too large to store in a Git repository. DVC tracks data files and model outputs alongside code, using a lightweight pointer system that stores the actual files in a remote storage location (S3, Google Drive, a department server) and records only the file hash in the Git history. This allows **data versioning**: the ability to reproduce the current outputs or those of any earlier commit without committing binary data to Git."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "根据真实平台支持、数据大小及并行作业需要选择工作流工具。Make 可能需安装，Snakemake 与 DVC 提供其他功能。无论哪种，都须声明全部依赖并验证干净重建。",
            "en": "Choose a workflow tool from actual platform support, data size and parallel job needs. Make may need installation; Snakemake and DVC offer other facilities. Declare all dependencies and verify a clean rebuild regardless of tool."
          }
        ],
        [
          "p",
          {
            "zh": "**最常见的 DAG 设计错误是允许脚本拥有隐藏依赖**：一个清洗脚本读了不在其输入清单里的文件，或一个图形脚本依赖了构建系统未追踪的中间输出。隐藏依赖意味着 DAG 不完整，而**不完整的 DAG 无法被可靠地重新执行**。",
            "en": "The most common DAG design error is allowing scripts to have **hidden dependencies**: a data cleaning script that reads a file not listed among its inputs, or a figure script that depends on an intermediate output not tracked by the build system. Hidden dependencies mean the DAG is incomplete, and **an incomplete DAG cannot be reliably re-executed**."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**一条实用规则**：每个脚本只应从**其配置中定义的、或作为命令行参数传入的**路径读取，也只应写到以同样方式定义的路径。引用**硬编码绝对路径**的脚本、**按约定从工作目录读取**的脚本，或**写到运行时才决定的位置**的脚本，都难以整合进构建系统，**应当被重构**。",
            "en": "**A practical rule:** every script should read only from paths defined in its configuration or passed as command-line arguments, and should write only to paths defined in the same way. Scripts that reference **hardcoded absolute paths**, that read from the working directory by convention, or that write to locations determined at runtime are difficult to integrate into a build system and **should be refactored**."
          }
        ],
        [
          "p",
          {
            "zh": "**第二条设计原则：中间输出应当廉价到可以重新生成。** 如果某个中间结果需要计算好几天，它就应该被存储下来（并在清单中记录其哈希，见第 7 节），当作一个**检查点**（checkpoint）。构建系统应当区分“可以快速重跑以作验证”的步骤与“需要大量计算、只应在输入变化时才重跑”的步骤。",
            "en": "**A second design principle: intermediate outputs should be cheap to regenerate.** If a particular intermediate result takes days to compute, it should be stored (with its hash recorded in the manifest, as described in Section 7) and treated as a **checkpoint**. The build system should distinguish between steps that can be rerun quickly for verification and steps that require substantial computation and should only be rerun when their inputs have changed."
          }
        ],
        [
          "q",
          {
            "zh": "关于 Make、Snakemake 与 DVC 的选择，本章给出的建议是什么？",
            "en": "What advice does the chapter give for choosing among Make, Snakemake, and DVC?"
          },
          [
            [
              "Make、Snakemake 与 DVC 的依赖组织功能不同，应依据实际平台、数据大小与并行作业选择。Make 可能需要安装，并非自动可用。无论用哪个工具，都须列出全部输入及命令，验证干净重建。",
              "Make, Snakemake and DVC organize dependencies with different facilities. Choose from the actual platform, data size and parallel job needs; Make may require installation and is not automatically available. Whichever tool is used, list all inputs and commands and verify a clean rebuild.",
              true,
              "Make、Snakemake 与 DVC 的依赖组织功能不同，应依据实际平台、数据大小与并行作业选择。Make 可能需要安装，并非自动可用。无论用哪个工具，都须列出全部输入及命令，验证干净重建。",
              "Make, Snakemake and DVC organize dependencies with different facilities. Choose from the actual platform, data size and parallel job needs; Make may require installation and is not automatically available. Whichever tool is used, list all inputs and commands and verify a clean rebuild."
            ],
            [
              "应当始终使用 DVC，因为它同时跟踪数据与代码",
              "Always use DVC, because it tracks data and code together",
              false,
              "DVC 是为**数据文件大到无法放入 Git 仓库**的项目设计的。对多数结构项目，本章明确说 Make 足够；把 DVC 当作默认会引入不必要的远端存储与配置负担。",
              "DVC is designed for projects whose **data files are too large to store in a Git repository**. For most structural projects the chapter explicitly says Make is sufficient; making DVC the default adds unnecessary remote storage and configuration overhead."
            ],
            [
              "只有 Snakemake 能做到依赖追踪，Make 做不到",
              "Only Snakemake performs dependency tracking; Make cannot",
              false,
              "恰恰相反：Make 依据输出是否比输入更新来决定重跑，本章称**这种依赖追踪正是被显式化的 DAG**。Snakemake 是在此基础上增加了模式匹配、通配符输入与集群提交。",
              "The opposite is true: Make decides to re-run based on whether outputs are newer than inputs, and the chapter calls **this dependency tracking exactly the DAG made explicit**. Snakemake adds pattern matching, wildcard inputs, and cluster submission on top of that."
            ],
            [
              "Make 无法表达结构估计项目的流水线，因为它不支持 Python 脚本",
              "Make cannot express a structural pipeline because it does not support Python scripts",
              false,
              "Make 只调用命令，脚本用什么语言写都行；本章的示例正是用 Make 规则去调数据清洗、估计与图形脚本，并以论文 PDF 为最终目标。",
              "Make merely invokes commands, and a script in any language can be called; the chapter’s example uses Make rules for data cleaning, estimation, and figure generation with the paper PDF as the final target."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s3",
      "t": {
        "zh": "数据来源与获取",
        "en": "Data provenance and access"
      },
      "bl": [
        [
          "p",
          {
            "zh": "结构估计中使用的每一个数据集都落入**三类**之一，每一类有不同的来源记录要求。**把这一点搞错，是复现包失败最常见的方式**：研究者提交了在自己机器上运行正确的代码，但复现者无法取得数据，也就无法在自己的机器上运行它。",
            "en": "Every dataset used in structural estimation falls into one of **three categories**, each with distinct provenance requirements. **Getting this wrong is the most common way that replication packages fail**: a researcher submits code that runs correctly on their machine, but a replicator cannot obtain the data to run it on theirs."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "缺失输入与来源阻碍实证复现，却不证明未运行代码正确。须报告实际执行的计算、采用哪些输入替代，以及哪些实证声明仍未验证。",
            "en": "Missing inputs and provenance block empirical reproduction. They do not prove the unexecuted code is correct. Report what computations actually ran, what input substitutions were used and which empirical claims remain unverified."
          }
        ],
        [
          "p",
          {
            "en": "Public downloadable data need both an acquisition script and, when redistribution rights allow, the exact archived input used in analysis. A revisable URL alone cannot reproduce the 2026-10-02 FRED/SCF snapshot. Record source, units, retrieval/vintage and matching hashes; if sharing is restricted, document the access and preservation route rather than silently substituting simulated inputs.",
            "zh": "公开可下载数据既需获取脚本，也应在再分发权利允许时保留分析所用精确快照。可修订 URL 本身不能复现 2026-10-02 FRED/SCF 快照。记录来源、单位、获取/版本和对应哈希；如分享受限，应说明访问与保留途径，不能悄悄替换为模拟输入。"
          }
        ],
        [
          "ol",
          [
            {
              "zh": "从**规范 URL**（canonical URL）取回数据。",
              "en": "Retrieve the data from its **canonical URL**."
            },
            {
              "zh": "把**访问日期**记入日志文件。",
              "en": "Record the **access date** in a log file."
            },
            {
              "zh": "计算下载文件的 **SHA-256 哈希**并与存储值比较。",
              "en": "Compute the **SHA-256 hash** of the downloaded file and compare it to a stored value."
            },
            {
              "zh": "**若哈希与存储值不符则报错中止**，因为不匹配意味着来源数据已改变、结果可能不可复现。",
              "en": "**Halt with an error if the hash does not match the stored value**, because a mismatch means the source data has changed and results may not be reproducible."
            }
          ]
        ],
        [
          "co",
          "intuition",
          {
            "zh": "**存储 SHA-256 哈希不是偏执。** 公开数据集会被修订：BLS 发布修订后的就业数字，Census 更新其统计表，FRED 序列在季节调整方法变化时被回溯修改。一位在原始分析一年后才下载 BLS 序列的复现者，可能得到不同的数字。哈希**精确地记录分析使用的是哪个 vintage 的数据**，因此遇到不匹配的复现者会知道应当去寻找归档版本，而不是假定代码有错。",
            "en": "**Storing the SHA-256 hash is not paranoia.** Public datasets are revised. BLS releases revised employment figures; Census updates its tabulations; FRED series are backdated when seasonal adjustment methodologies change. A replicator who downloads BLS series a year after the original analysis may obtain different numbers. The hash **documents exactly which vintage of the data was used**, so a replicator who encounters a mismatch knows to seek the archived version rather than assuming the code is wrong."
          }
        ],
        [
          "p",
          {
            "zh": "一份针对 FRED 序列的最小下载脚本形如：",
            "en": "A minimal download script for a FRED series looks like:"
          }
        ],
        [
          "code",
          "#!/usr/bin/env python3\nimport hashlib, urllib.request, datetime, sys\n\nURL = \"https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE\"\nEXPECTED_HASH = \"a3f2...\"   # SHA-256 of the file used in analysis\nACCESS_DATE = \"2023-11-14\"  # date of original download\n\nurllib.request.urlretrieve(URL, \"data/raw/UNRATE.csv\")\nwith open(\"data/raw/UNRATE.csv\", \"rb\") as f:\n    actual_hash = hashlib.sha256(f.read()).hexdigest()\n\nif actual_hash != EXPECTED_HASH:\n    print(f\"WARNING: hash mismatch. Expected {EXPECTED_HASH}, got {actual_hash}.\")\n    print(f\"Data may have been revised since {ACCESS_DATE}.\")\n    sys.exit(1)"
        ],
        [
          "p",
          {
            "zh": "对 IPUMS 这类需要用户账户的数据分发方，下载脚本应当记录**确切的摘取定义**，包括样本、变量与样本筛选（case selection），使复现者能重建该摘取样本。有些分发方提供摘取分享链接（extract sharing links）——**用它们**。",
            "en": "For IPUMS and similar data distributors that require a user account, the download script should document the **exact extract definition**, including sample, variables, and case selection, so a replicator can recreate the extract. Some distributors provide extract sharing links; **use them**."
          }
        ],
        [
          "p",
          {
            "zh": "访问条款针对精确文件，不是调查名称。NLS、PSID、SIPP 公共使用版与受限地理/链接版不同；受限 Census 文件有指定程序。应记录适用权利及验证安排。",
            "en": "Access terms apply to exact files, not survey names. Public-use NLS, PSID and SIPP releases differ from restricted geocoded/linked versions; restricted Census files have designated access procedures. Record applicable rights and verification arrangements."
          }
        ],
        [
          "p",
          {
            "zh": "复现包应当记录：",
            "en": "The package should document:"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "数据集的**名称与版本**，以及相关的**观测单位总体**（person-level、household-level、establishment-level）。",
              "en": "The **name and version** of the dataset and the relevant universe (person-level, household-level, establishment-level)."
            },
            {
              "zh": "**申请流程**：在哪里申请、需要什么资质、大致的处理时间，以及**对分析地点的任何限制**（对受限 Census 数据，分析必须在 Federal Statistical Research Data Center 进行）。",
              "en": "The **application process**: where to apply, what credentials are required, approximate processing time, and any **restrictions on where analysis can be conducted** (for restricted Census data, analysis must occur at a Federal Statistical Research Data Center)."
            },
            {
              "zh": "所申请的**变量**，以及它们在收到的数据集中的**确切名称**。",
              "en": "The **variables** requested and their **exact names** in the dataset as received."
            },
            {
              "zh": "任何规定复现者可以产出什么的**使用协议**。",
              "en": "Any **use agreements** that govern what the replicator is permitted to produce."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "同一结构的合成数据可在取得受限访问前检验执行，但不替代访问说明，也不复现实证估计。生成工作量取决于数据，不能保证只需数小时。",
            "en": "Synthetic data with the same schema can test execution before restricted access is obtained. They do not replace access documentation or reproduce an empirical estimate. Generation effort depends on the data and cannot be promised as a few hours."
          }
        ],
        [
          "p",
          {
            "zh": "**三、NDA 下的专有数据。** 对公司记录、扫描仪数据、信用卡交易数据等通过保密协议（nondisclosure agreement）获得的数据，复现者无法从原始来源取得数据。复现包必须提供两样东西：**一条验证路径**与一份**披露声明**。",
            "en": "**3. Proprietary data under NDA.** For firm records, scanner data, credit card transaction data, and other data obtained under a nondisclosure agreement, the replicator cannot obtain the data from the original source. The package must provide two things: **a verification path** and a **disclosure**."
          }
        ],
        [
          "p",
          {
            "zh": "**验证路径**说明结果如何能在没有数据的情况下被验证。可选做法包括：联系数据提供方，请求出于验证目的的访问（有些数据提供方有此类流程）；提供摘要统计量，使拥有独立类似数据访问权的复现者可以对照；或提供结果对**数据扰动**的稳健性讨论，以确认结果不是单个观测或某个编码选择的产物。",
            "en": "The **verification path** explains how the results can be verified without the data. Options include: contacting the data provider to request access for verification purposes (some data providers have a process for this); providing summary statistics that a replicator with independent access to similar data could match; or providing a discussion of robustness of results to perturbations of the data that establishes the results are not artifacts of a single observation or a coding choice."
          }
        ],
        [
          "p",
          {
            "zh": "**披露声明**必须清楚地说明数据不能被共享，并解释原因。它应当足够详细地描述数据来源，使编辑或审稿人能够判断这些数据是否可能可靠。**这份披露不是形式主义，它是研究者关于经验命题认识论地位的陈述。**",
            "en": "The **disclosure** must state clearly that the data cannot be shared and explain why. It should describe the data source in enough detail that an editor or referee can assess whether the data are likely to be reliable. **The disclosure is not a formality. It is the researcher’s representation about the epistemic status of the empirical claim.**"
          }
        ],
        [
          "p",
          {
            "zh": "**归档原始数据。** 对可以合法再分发的公开数据，首选做法是**直接把原始数据归档进复现包**，并在 `data/raw/README.txt` 中写入来源元数据：来源 URL、访问日期与 SHA-256 哈希。对可能更改 API、要求注册或下线的数据源，这比下载脚本更稳健。代价是复现包的体积；对大型数据集，带存储哈希的下载脚本是实用的替代方案。",
            "en": "**Archiving raw data.** For public data that can legally be redistributed, the preferred practice is to **archive the raw data directly in the replication package**, with provenance metadata in a `data/raw/README.txt` file that records source URL, access date, and SHA-256 hash. This is more robust than a download script for data from sources that may change their APIs, require registration, or go offline. The tradeoff is package size; for large datasets, a download script with a stored hash is the practical alternative."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**在任何情况下，都不应当让处理后数据成为复现包里唯一的数据。** 如果复现者因为清洗步骤没有文档、或原始数据缺失而只能运行估计步骤，那么这个复现包**没有证明处理后数据是正确的**。",
            "en": "**Under no circumstances should processed data be the only data in a replication package.** If a replicator can run only the estimation step, because the cleaning step is not documented or the raw data are absent, the replication package **does not demonstrate that the processed data are correct**."
          }
        ],
        [
          "q",
          {
            "zh": "复现者的下载脚本报告：下载文件的 SHA-256 与存储值不匹配。按本章，正确的解读是什么？",
            "en": "A replicator’s download script reports that the SHA-256 of the downloaded file does not match the stored value. According to this chapter, what is the correct reading?"
          },
          [
            [
              "hash 改变证明文件字节不同，不证明经济上使用的观测改变或结果无效。应比较内容、元数据或版本、变换及依赖使用，再查找声明的归档输入。记录精确字节，区分无害元数据改变与实质数据修订。",
              "A changed hash proves file bytes differ, not that economically used observations changed or that results are invalid. Compare content, metadata/vintage, transformation and dependency use, then seek the declared archived input. Record the exact bytes and distinguish benign metadata changes from substantive data revisions.",
              true,
              "hash 改变证明文件字节不同，不证明经济上使用的观测改变或结果无效。应比较内容、元数据或版本、变换及依赖使用，再查找声明的归档输入。记录精确字节，区分无害元数据改变与实质数据修订。",
              "A changed hash proves file bytes differ, not that economically used observations changed or that results are invalid. Compare content, metadata/vintage, transformation and dependency use, then seek the declared archived input. Record the exact bytes and distinguish benign metadata changes from substantive data revisions."
            ],
            [
              "代码一定有 bug",
              "The code must contain a bug",
              false,
              "本章明确说：遇到不匹配的复现者应当去**寻找归档版本**，“而不是假定代码有错”。把修订后的数据当成代码错误的证据，会浪费大量的调试时间。",
              "The chapter says plainly that a replicator who encounters a mismatch should **seek the archived version** “rather than assuming the code is wrong.” Treating revised data as evidence of a code error wastes substantial debugging effort."
            ],
            [
              "哈希不匹配可以忽略，因为公开数据总会被修订",
              "The mismatch can be ignored, since public data are always revised",
              false,
              "“公开数据会被修订”正是需要存储哈希的**理由**，不是忽略它的理由。忽略不匹配就丢失了关于所用 vintage 的唯一记录。",
              "“Public data are revised” is the very **reason** to store the hash, not a reason to ignore it. Ignoring the mismatch discards the only record of which vintage was used."
            ],
            [
              "应当直接改写存储的哈希，让它匹配新下载的文件",
              "One should simply overwrite the stored hash so that it matches the newly downloaded file",
              false,
              "这样做会销毁来源记录的意义：存储哈希的目的就是标记分析当时的数据版本。改写它等于让复现包声称使用了从未使用过的数据。",
              "That destroys the point of the provenance record: the stored hash marks the data version used in the analysis. Overwriting it makes the package claim to have used data it never used."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s4",
      "t": {
        "zh": "结构估计项目的代码结构",
        "en": "Code structure for structural estimation projects"
      },
      "bl": [
        [
          "p",
          {
            "zh": "一个结构估计项目可以自然地分解为若干不同的关切：获取与清洗数据、定义模型、求解模型、估计参数、检查估计结果、产出输出。**每一个关切都应当住在自己的模块里。** 如果数据清洗、模型定义与图形生成交织在单个脚本中，项目就会难以测试、难以修改、难以复现，因为改动任何一块都需要理解所有其他块。",
            "en": "A structural estimation project has a natural decomposition into distinct concerns: obtaining and cleaning data, defining the model, solving the model, estimating parameters, checking the estimates, and producing outputs. **Each concern should live in its own module.** A project in which data cleaning, model definition, and figure generation are interleaved in a single script is difficult to test, difficult to modify, and difficult to reproduce, because changing any one piece requires understanding all the others."
          }
        ],
        [
          "p",
          {
            "zh": "一套可行的模块组织**沿着数据流**展开：",
            "en": "A workable module organization follows the data flow:"
          }
        ],
        [
          "code",
          "code/\n    data/\n        download.py          # fetch raw data, record provenance\n        clean.py             # produce estimation sample from raw\n    model/\n        value_function.py    # Bellman equation and solution\n        likelihood.py        # likelihood or moment function\n        simulate.py          # simulation from estimated parameters\n    estimation/\n        nfxp.py              # NFXP outer loop\n        mpec.py              # MPEC formulation\n        standard_errors.py   # sandwich, bootstrap, delta method\n    diagnostics/\n        convergence.py       # Bellman residuals, gradient norms\n        specification.py     # model fit statistics\n    output/\n        tables.py            # format and write LaTeX tables\n        figures.py           # produce figures\nconfig/\n    model_settings.yaml      # state space, discount factor, grid\n    estimation_settings.yaml # tolerances, starting values, method"
        ],
        [
          "p",
          {
            "zh": "这种组织方式有几个使项目更易核查的后果。`model/value_function.py` 中的模型定义可以**独立于估计**被测试。一个单元测试可以检查 Bellman 算子是压缩映射、价值迭代从若干起始点都收敛、以及价值函数满足最优性条件。**这些测试不需要数据，只需要模型实现，而且可以在几秒内跑完。**",
            "en": "This organization has several consequences that make the project easier to verify. The model definition in `model/value_function.py` can be tested **independently of the estimation**. A unit test can check that the Bellman operator is a contraction mapping, that value iteration converges from several starting points, and that the value function satisfies the optimality condition. **These tests do not require data. They require only the model implementation, and they can be run in seconds.**"
          }
        ],
        [
          "p",
          {
            "zh": "**数值选择应当住在配置文件里，而不是代码里。** 硬编码在估计脚本里的容差**对检查论文的读者是不可见的**；出现在 `config/estimation_settings.yaml` 里的容差是被记录的、被版本控制的、可复现的。**配置文件是复现包的一部分。**",
            "en": "**Numerical choices should live in configuration files, not in code.** A tolerance that is hardcoded in an estimation script is **invisible to a reader examining the paper**. A tolerance that appears in `config/estimation_settings.yaml` is documented, version-controlled, and reproducible. **The configuration file is part of the replication package.**"
          }
        ],
        [
          "p",
          {
            "zh": "一份针对 NFXP 问题的最小 `estimation_settings.yaml` 形如：",
            "en": "A minimal `estimation_settings.yaml` for an NFXP problem looks like:"
          }
        ],
        [
          "code",
          "inner_solver:\n    method: successive_approximations\n    tolerance: 1.0e-10\n    max_iterations: 5000\n    initial_value: zeros   # alternative: \"random\" with seed\n\nouter_solver:\n    method: BFGS\n    gradient_tolerance: 1.0e-6\n    function_tolerance: 1.0e-8\n    max_iterations: 500\n    n_restarts: 5\n    restart_seed: 42\n\nconvergence_checks:\n    record_bellman_residual: true\n    record_gradient_norm: true\n    record_hessian_eigenvalues: true\n    convergence_log: \"output/logs/convergence.txt\""
        ],
        [
          "p",
          {
            "zh": "配置文件**记录了影响结果的每一个数值选择**。设置不同容差的复现者可能得到不同结果；与代码一起归档的配置文件则清楚地表明：发表的那些估计值**恰好是用什么容差产生的**。",
            "en": "The configuration file **documents every numerical choice that affects the result**. A replicator who sets different tolerances may get different results. A configuration file that is archived alongside the code makes clear **exactly what tolerances produced the published estimates**."
          }
        ],
        [
          "p",
          {
            "zh": "**模型的单元测试。** 单元测试验证模型实现的行为符合模型本身所蕴含的行为。对一个动态离散选择模型，自然的单元测试有五项。",
            "en": "**Unit tests for the model.** Unit tests verify that the model implementation behaves as the model implies it should. For a dynamic discrete choice model, the natural unit tests are the following five."
          }
        ],
        [
          "p",
          {
            "zh": "对不同输入，在规定范数下检查收缩界 $\\|TV-TV^\\prime\\|\\le\\beta\\|V-V^\\prime\\|$。相同输入距离为零，不应无条件要求严格不等式。",
            "en": "For distinct inputs check the stated contraction bound $\\|TV-TV^\\prime\\|\\le\\beta\\|V-V^\\prime\\|$ in the specified norm. Equal inputs have zero distance, so an unconditional strict inequality is inappropriate."
          }
        ],
        [
          "p",
          {
            "zh": "**(2) 收敛性。** 从零函数出发的价值迭代应当在**记录在案的迭代次数**内、收敛到**记录在案的容差**以内。测试：运行价值迭代，检查最后一次迭代后的 Bellman 残差低于配置的内层容差。",
            "en": "**(2) Convergence.** Value iteration from the zero function converges within the **documented iteration count** to within the **documented tolerance**. Test: run value iteration and check that the Bellman residual after the final iteration is below the configured inner tolerance."
          }
        ],
        [
          "p",
          {
            "zh": "**(3) 梯度一致性。** 在光滑点比较解析梯度与多个步长的中心有限差分，并固定模拟随机数、收紧内层求解容差。差异可能来自解析符号或下标错误，也可能来自截断误差、舍入、求解误差、随机噪声或非光滑点。结合步长与容差敏感性区分原因；单个任意小步长的失败不能定位错误。",
            "en": "**(3) Gradient consistency.** At smooth points compare the analytic gradient with central differences over several step sizes, holding simulation draws fixed and tightening inner-solve tolerances. Disagreement can arise from analytic sign/index errors, truncation, rounding, solver error, simulation noise or nonsmoothness. Use step-size and tolerance sensitivity to distinguish causes; failure at one arbitrarily small step does not locate the error."
          }
        ],
        [
          "eq",
          "\\left| \\frac{\\partial \\mathcal{L}(\\theta)}{\\partial \\theta_j} - \\frac{\\mathcal{L}(\\theta + h e_j) - \\mathcal{L}(\\theta - h e_j)}{2h} \\right| < \\varepsilon",
          "梯度一致性检验（逐分量）：解析梯度的第 $j$ 个分量与中心有限差分之差必须小于容差 $\\varepsilon$",
          "The gradient consistency check (componentwise): the $j$-th component of the analytical gradient must differ from the central finite difference by less than $\\varepsilon$"
        ],
        [
          "p",
          {
            "zh": "**(4) 方法一致性。** 作为**独立**估计例程实现的 NFXP 与 MPEC，应当在极优点处一致。测试：在已知参数下，从相同起始值出发把两种方法都跑在模拟数据上，估计值应当在数值精度以内相符。",
            "en": "**(4) Method agreement.** NFXP and MPEC, implemented as **separate** estimation routines, should agree at the optimum. Test: run both methods from the same starting values on simulated data with known parameters. The estimates should agree to within numerical precision."
          }
        ],
        [
          "p",
          {
            "zh": "跨重复模拟数据及初值检查偏差、离散度、目标值及可行性。单个有限样本估计不必等于生成参数。这些检查不证明实证设定正确，也不证明实际数据执行成功。",
            "en": "Assess bias, dispersion, objective values and feasibility across repeated simulated datasets and starts. One finite-sample estimate need not equal its generating parameter. Such checks do not establish empirical specification or successful execution on actual data."
          }
        ],
        [
          "p",
          {
            "zh": "**集成测试。** 集成测试检查整条流水线端到端地运行并产出**一致**的输出。结构项目的**最小**集成测试是：",
            "en": "**Integration tests.** An integration test checks that the entire pipeline runs from end to end and produces consistent outputs. The **minimal** integration test for a structural project:"
          }
        ],
        [
          "ol",
          [
            {
              "zh": "在**已知参数**的小型模拟数据集上运行完整流水线。",
              "en": "Run the full pipeline on a small simulated dataset with **known parameters**."
            },
            {
              "zh": "检查每一个输出文件**存在**。",
              "en": "Check that each output file exists."
            },
            {
              "zh": "检查估计值落在真实参数值的某个容差之内。",
              "en": "Check that the estimates are within a tolerance of the true parameter values."
            },
            {
              "zh": "检查输出文件的**哈希**与存储值相符（见第 7 节）。",
              "en": "Check that the output file hashes match stored values (see Section 7)."
            }
          ]
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "集成测试在其规定输入上共同检查各组件。实际数据可能有小模拟中不存在的缺失、支持、测量及数值问题。应记录测试范围与运行时间。",
            "en": "An integration test checks the components together on its declared inputs. Actual data can introduce missingness, support, measurement and numerical problems absent from a small simulation. Record the tested scope and run time."
          }
        ],
        [
          "q",
          {
            "zh": "为什么本章要求把容差这类数值选择放进配置文件，而不是硬编码在估计脚本里？",
            "en": "Why does the chapter require numerical choices such as tolerances to live in configuration files rather than being hardcoded in estimation scripts?"
          },
          [
            [
              "硬编码的容差**对检查论文的读者不可见**；出现在 `config/estimation_settings.yaml` 中的容差是**被记录、被版本控制、可复现**的，而且配置文件本身是复现包的一部分，因此能明确说明发表的估计是用什么容差产生的",
              "A hardcoded tolerance is **invisible to a reader examining the paper**; a tolerance in `config/estimation_settings.yaml` is **documented, version-controlled, and reproducible**, and the configuration file is itself part of the replication package, so it makes clear what tolerances produced the published estimates",
              true,
              "这正是本章的原话逻辑。它还给出一个可操作的判据：设置不同容差的复现者可能得到不同结果，所以“哪些容差产生了发表的估计”必须是**可查的**。配置文件同时让敏感性检验变便宜——改容差只需要改配置里的一行，再重跑估计步骤。",
              "This is the chapter’s own logic. It gives an operational criterion: a replicator who sets different tolerances may get different results, so “exactly what tolerances produced the published estimates” must be **inspectable**. The config file also makes sensitivity checks cheap — changing a tolerance means editing one line and re-running the estimation step."
            ],
            [
              "因为从配置文件读取比在脚本里写常量运行得更快",
              "Because reading from a config file runs faster than writing constants in the script",
              false,
              "速度不是理由。本章的理由是**可核查性**：硬编码的容差对读者不可见，配置文件使数值选择可被检查和复现。",
              "Speed is not the reason. The reason is **checkability**: a hardcoded tolerance is invisible to a reader, whereas a config file makes the numerical choices inspectable and reproducible."
            ],
            [
              "因为硬编码在语法上做不到",
              "Because hardcoding is syntactically impossible",
              false,
              "硬编码在语法上当然可行——这正是问题所在：它很常见，且在不读源码时看不见。",
              "Hardcoding is of course syntactically possible — that is exactly the problem: it is common and invisible without reading the source."
            ],
            [
              "因为配置文件能让 make 自动为新数据挑选最优容差",
              "Because a config file lets make pick the optimal tolerance for new data automatically",
              false,
              "构建系统做的是依赖追踪，不会替你选择容差；而且本章的立场是容差必须被**记录下来**，而不是被自动搜索掉。",
              "A build system does dependency tracking; it does not choose tolerances for you, and the chapter’s position is that tolerances must be **recorded**, not silently searched away."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s5",
      "t": {
        "zh": "记录数值选择",
        "en": "Documenting numerical choices"
      },
      "bl": [
        [
          "p",
          {
            "zh": "结构估计项目中的**每一个数值容差都是一个命题**。当研究者把价值迭代的内层容差设为 $10^{-8}$ 时，他是在断言：Bellman 方程被求解到了那个精度，且在那里停止所引入的误差相对于估计量的精度可以忽略。**这个断言可能是错的。** 该容差对手头的问题可能太松；迭代可能不是因为残差降到阈值以下，而是因为撞上了最大迭代次数而提前停止；所报告极优点处的梯度范数可能表明外层优化并没有收敛。**这三类问题，对只看到表格中点估计与标准误的读者来说，都是不可见的。**",
            "en": "Every numerical tolerance in a structural estimation project is a claim. When a researcher sets the inner tolerance for value iteration to $10^{-8}$, they are asserting that the Bellman equation is solved to that accuracy, and that the error introduced by stopping there is negligible relative to the precision of the estimates. **That assertion can be wrong.** The tolerance might be too loose for the problem at hand. The iteration might have stopped early because a maximum iteration count was hit rather than because the residual dropped below the threshold. The gradient norm at the reported optimum might indicate that the outer optimization did not converge. **None of these problems are visible to a reader who sees only the point estimates and standard errors in a table.**"
          }
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "数值文档使这些命题**可见、可验证**。**它不是补充材料，它是结果的一部分。**",
            "en": "Numerical documentation makes these claims **visible and verifiable**. **It is not supplementary material. It is part of the result.**"
          }
        ],
        [
          "p",
          {
            "zh": "一次 NFXP 估计的完整数值命题集合包括以下内容。",
            "en": "The complete set of numerical claims for an NFXP estimation includes the following."
          }
        ],
        [
          "p",
          {
            "zh": "**内层求解器（Bellman 方程）：**",
            "en": "**Inner solver (Bellman equation):**"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "方法：逐次逼近（successive approximations）、策略迭代（policy iteration）或 Newton-Kantorovich。",
              "en": "Method: successive approximations, policy iteration, or Newton-Kantorovich."
            },
            {
              "zh": "收敛准则：$\\sup_x |V_{k+1}(x) - V_k(x)| < \\varepsilon_{\\text{inner}}$，或所选范数下的等价准则。",
              "en": "Convergence criterion: $\\sup_x |V_{k+1}(x) - V_k(x)| < \\varepsilon_{\\text{inner}}$, or an equivalent criterion in the chosen norm."
            },
            {
              "zh": "容差 $\\varepsilon_{\\text{inner}}$，以及**选择它的依据**。",
              "en": "Tolerance $\\varepsilon_{\\text{inner}}$ and the **basis for choosing it**."
            },
            {
              "zh": "最大迭代次数，以及收敛是**由容差达成**还是**由撞上最大值达成**。",
              "en": "Maximum iteration count, and whether convergence was achieved **by tolerance** or **by hitting the maximum**."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "解处的 **Bellman 残差**：",
            "en": "The **Bellman residual** at the solution:"
          }
        ],
        [
          "eq",
          "r_{\\text{inner}} = \\sup_x |TV^*(x) - V^*(x)|",
          "其中 $V^*$ 是求解器返回的价值函数，$T$ 是 Bellman 算子",
          "where $V^*$ is the value function returned by the solver and $T$ is the Bellman operator"
        ],
        [
          "ul",
          [
            {
              "zh": "起始值与敏感性：内层求解器从不同的起始点是否产出同一个 $V^*$？如果不是，为什么不是？",
              "en": "Starting values and sensitivity: does the inner solver produce the same $V^*$ from different starting points? If not, why not?"
            }
          ]
        ],
        [
          "p",
          {
            "zh": "**外层求解器（似然最大化）：**",
            "en": "**Outer solver (likelihood maximization):**"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "方法：BFGS、Nelder-Mead、信赖域 Newton，或其他。",
              "en": "Method: BFGS, Nelder-Mead, trust-region Newton, or other."
            },
            {
              "zh": "梯度容差 $\\varepsilon_{\\text{grad}}$：外层求解器在 $\\|\\nabla_\\theta \\mathcal{L}(\\hat{\\theta})\\| < \\varepsilon_{\\text{grad}}$ 时停止。",
              "en": "Gradient tolerance $\\varepsilon_{\\text{grad}}$: the outer solver stops when $\\|\\nabla_\\theta \\mathcal{L}(\\hat{\\theta})\\| < \\varepsilon_{\\text{grad}}$."
            },
            {
              "zh": "函数容差 $\\varepsilon_{\\text{func}}$：当目标值在迭代之间的变化降到该阈值以下时，外层求解器停止。",
              "en": "Function tolerance $\\varepsilon_{\\text{func}}$: the outer solver stops when the change in objective value across iterations falls below this threshold."
            },
            {
              "zh": "**重启动次数**与每次重启的起始值。如果 BFGS 从五个不同点初始化且全部收敛到同一个值，**那是反对多重极优点的有力证据**；如果它们收敛到不同的值，那是**似然函数非凸的证据，值得讨论**。",
              "en": "**Number of restarts** and the starting values for each restart. If BFGS is initialized at five different points and all converge to the same value, **that is substantial evidence against multiple optima**. If they converge to different values, **that is evidence of a non-convex likelihood that deserves discussion**."
            },
            {
              "zh": "所报告极优点处的**梯度范数**：$\\|\\nabla_\\theta \\mathcal{L}(\\hat{\\theta})\\|$。",
              "en": "**Gradient norm** at the reported optimum: $\\|\\nabla_\\theta \\mathcal{L}(\\hat{\\theta})\\|$."
            },
            {
              "zh": "光滑内部似然局部极大点的 Hessian 特征值非正，不必严格为负。约束解需要可行切空间或 KKT 检查；近零曲率可能提示弱识别。",
              "en": "At a smooth interior local likelihood maximum Hessian eigenvalues are nonpositive, not necessarily strictly negative. A constrained solution needs a feasible-tangent or KKT check; near-zero curvature may signal weak identification."
            },
            {
              "zh": "迭代次数，以及求解器是**由容差收敛**还是**由最大迭代次数终止**。",
              "en": "Iteration count and whether the solver converged **by tolerance** or **by maximum iterations**."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "**模拟（对基于模拟的估计量）：**",
            "en": "**Simulation (for simulation-based estimators):**"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "模拟抽样次数 $S$。",
              "en": "Number of simulation draws $S$."
            },
            {
              "zh": "**随机种子**，记录下来以便同样的抽样可以被重新生成。",
              "en": "**Random seed**, recorded so that the same draws can be regenerated."
            },
            {
              "zh": "**MSM 或 SMLE 方差**：模拟误差对所报告标准误的贡献，占总方差的比例。如果这个比例**不可忽略**，那么 $S$ 的选择就应当被论证。",
              "en": "**MSM or SMLE variance**: the contribution of simulation error to the reported standard errors, as a fraction of total variance. If this fraction is **non-negligible**, the choice of $S$ should be justified."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "**记录收敛诊断。** 收敛诊断应当由估计代码**自动写入日志文件**，而不是在内存中算完就丢弃。一条最小的收敛日志记录形如：",
            "en": "**Recording convergence diagnostics.** Convergence diagnostics should be **written to a log file automatically** by the estimation code, not computed and discarded in memory. A minimal convergence log entry looks like:"
          }
        ],
        [
          "code",
          "=== Convergence Diagnostics ===\nTimestamp: 2023-11-14T14:32:01\nModel: Rust (1987) bus engine replacement\nData: Zurcher dataset, Group 4, N=37 buses, T_i varied\n\nInner solver:\n  Method: successive approximations\n  Tolerance: 1.000e-10\n  Iterations at convergence: 312\n  Bellman residual at solution: 4.23e-11\n  Status: CONVERGED (tolerance reached)\n\nOuter solver:\n  Method: BFGS with 5 random restarts\n  Gradient tolerance: 1.000e-06\n  Best log-likelihood: -2769.2314\n  Gradient norm at optimum: 3.14e-07\n  Hessian eigenvalues: [-18.23, -0.27]\n  Restarts converging to same point: 5 / 5\n  Status: CONVERGED (gradient tolerance reached)\n\nEstimates:\n  theta[0] (RC): 11.7274 (s.e. 2.3141)\n  theta[1] (c):   2.4569 (s.e. 0.4812)"
        ],
        [
          "co",
          "extra",
          {
            "zh": "这里的数值日志仅为格式示例，不是复现的 Rust 估计。实际日志应结构化记录参数、残差、优化状态及维度正确的 Hessian 特征值。",
            "en": "The numerical log here is an illustrative format, not a reproduced Rust estimate. Actual logs should report structured parameters, residuals, optimizer status and the appropriate number of Hessian eigenvalues."
          }
        ],
        [
          "p",
          {
            "zh": "这份日志是**机器可读的**，应当与估计值一起归档在复现包中。**得到不同估计值的复现者，可以把自己的收敛诊断与这些数字对照，从而诊断差异的来源。**",
            "en": "This log is **machine-readable** and should be archived in the replication package alongside the estimates. **A replicator who obtains different estimates can compare their convergence diagnostics to these numbers to diagnose the source of the discrepancy.**"
          }
        ],
        [
          "p",
          {
            "zh": "**对数值选择的敏感性。** 一份负责任的复现包包含一项敏感性检验：如果内层容差**收紧一个数量级**，估计会怎样变化？如果外层求解器用**不同的初始化**呢？如果**模拟抽样次数翻倍**呢？如果估计对这些选择敏感，这种敏感性应当被报告并讨论；如果它们不敏感，**把它说出来会增强论文的可信度**。",
            "en": "**Sensitivity to numerical choices.** A responsible replication package includes a sensitivity check: how do the estimates change if the inner tolerance is **tightened by an order of magnitude**? If the outer solver is **initialized differently**? If the number of simulation draws is **doubled**? If the estimates are sensitive to these choices, that sensitivity should be reported and discussed. If they are insensitive, **saying so strengthens the paper’s credibility**."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "**在一个组织良好的项目里，这些检验跑起来不贵**，因为改一个容差只需要编辑配置文件里的一行、再重跑估计步骤。**它们在一个把容差硬编码在多个脚本各处的项目里事后补做则很贵**——这正好把第 4 节的配置文件纪律与这里的数值文档连成一件事。",
            "en": "**These checks are not expensive to run in a well-organized project**, because changing a tolerance means editing a single line in the configuration file and re-running the estimation step. **They are expensive to add after the fact to a project where tolerances are hardcoded throughout multiple scripts** — which links the configuration-file discipline of Section 4 to the numerical documentation here."
          }
        ],
        [
          "q",
          {
            "zh": "光滑内部似然局部极大点适用哪种二阶条件？约束极值还需要什么检查？",
            "en": "Which second-order condition applies at a smooth interior local likelihood maximum, and what additional check is needed for a constrained optimum?"
          },
          [
            [
              "光滑内部局部极大点的 Hessian 非正；严格负定是严格局部极大点的充分条件，但并非必要。约束极值须检查可行方向上的曲率及 KKT 条件。",
              "A smooth interior local maximum has a nonpositive Hessian; strict negativity is sufficient for a strict local maximum but not necessary. At a constrained optimum inspect curvature on feasible directions and KKT conditions.",
              true,
              "光滑内部局部极大点的 Hessian 非正；严格负定是严格局部极大点的充分条件，但并非必要。约束极值须检查可行方向上的曲率及 KKT 条件。",
              "A smooth interior local maximum has a nonpositive Hessian; strict negativity is sufficient for a strict local maximum but not necessary. At a constrained optimum inspect curvature on feasible directions and KKT conditions."
            ],
            [
              "所有特征值都应为正，因为似然函数在极大值处是凸的",
              "All eigenvalues should be positive, because the likelihood is convex at a maximum",
              false,
              "方向反了：**最大化**问题的二阶条件是 Hessian **负定**（似然在极大值处局部凹），所以所有特征值应为负。正值是警告信号。",
              "The direction is reversed: the second-order condition for a **maximum** is that the Hessian is **negative definite** (the likelihood is locally concave at a maximum), so all eigenvalues should be negative. Positive values are a warning sign."
            ],
            [
              "特征值无关紧要，只要梯度范数达到容差",
              "Eigenvalues do not matter as long as the gradient norm meets tolerance",
              false,
              "梯度范数小只说明一阶条件近似满足，**不排除弱识别或鞍点/非收敛**。本章把梯度范数与 Hessian 特征值并列为必须记录的诊断量。",
              "A small gradient norm only says the first-order condition is approximately satisfied; it **does not exclude weak identification or a saddle/non-convergence**. The chapter lists the gradient norm and the Hessian eigenvalues side by side as required diagnostics."
            ],
            [
              "出现零特征值说明模型被**过度识别**",
              "A zero eigenvalue means the model is **over-identified**",
              false,
              "本章说的是**弱识别**（a weakly identified parameter combination），这属于秩/曲率不足的问题，与“矩条件个数多于参数个数”的过度识别是不同概念，源文也未提及过度识别。",
              "The chapter says **weakly identified** (a weakly identified parameter combination), a rank/curvature deficiency, which is a different concept from over-identification (more moments than parameters) and is not mentioned in the source."
            ]
          ]
        ],
        [
          "vis",
          "tolDrift",
          {
            "zh": "数值容差如何移动估计：求解器在梯度降到 $\\tau$ 以下时停止，$\\tau$ 越松，报告的 $\\hat\\theta$ 离真正的 $\\theta^*$ 越远——所以要写下容差，而不只是写下估计值。",
            "en": "How numerical tolerance moves an estimate: the solver stops once the gradient falls below $\\tau$, and a looser $\\tau$ leaves the reported $\\hat\\theta$ further from the true $\\theta^*$. That is why the tolerance belongs in the paper, not just the estimate."
          }
        ]
      ]
    },
    {
      "id": "s6",
      "t": {
        "zh": "区分模拟、示意与实证结果",
        "en": "Distinguishing simulated, illustrative, and empirical results"
      },
      "bl": [
        [
          "p",
          {
            "zh": "一本结构估计教科书必然使用**多种证据**。有些结果由真实数据与真实估计运行产生——那种会出现在已发表论文里的结果；有些由**已知参数**下的模拟数据产生，用来演示估计量的某个性质；还有些由**为教学目的而处理与压缩过的真实数据**产生，其计算环境是被控制的，数字被选得整齊。**这三类在认识论上相互区别，把它们混为一谈会误导读者。**",
            "en": "A textbook on structural estimation necessarily uses **multiple kinds of evidence**. Some results are produced from actual data and actual estimation runs, the kind of result that would appear in a published paper. Some are produced from simulated data with known parameters, to illustrate a property of an estimator. Some are produced from actual data that has been processed and condensed for teaching purposes, where the computational environment is controlled and the numbers are chosen to be clean. **These three categories are epistemically distinct, and conflating them misleads the reader.**"
          }
        ],
        [
          "p",
          {
            "zh": "本书**显式区分**三类证据，并且这个区分贯穿**从正文到代码、再到表格与图形标题**的全过程。",
            "en": "This book distinguishes three evidence categories explicitly, and the distinction carries through **from the text to the code to the table and figure captions**."
          }
        ],
        [
          "p",
          {
            "zh": "Rust 教学抽取保留观测记录，并记录子样本与离散化规则。任何舍入或变换都需要明确生成规则，不能为整齐而选择数值。",
            "en": "The Rust teaching extract retains observed records with documented subset and discretization rules. Any rounding/transformation needs an explicit generating rule; numbers must not be selected for neatness."
          }
        ],
        [
          "p",
          {
            "en": "Teaching processing still requires economic and measurement justification. The actual FRED application, for example, fixes a quarterly transformation and a conditional observation law. Alternative subsets or mappings can change estimates; a pedagogical label does not waive identification or validation.",
            "zh": "教学处理仍需经济与测量依据。实际 FRED 应用固定季度变换与条件观测方程；替代样本或映射可改变估计，教学标签不能免除识别或验证。"
          }
        ],
        [
          "p",
          {
            "en": "Use actual registered paths and manifests rather than assuming a teaching/ directory. The FRED and SCF companions import their exact chapter modules, and their archived input versions remain separate from an explicit refresh. Captions identify the observed snapshot and the conditional or descriptive scope.",
            "zh": "应使用实际注册路径与 manifest，不能假定存在 teaching/ 目录。FRED 与 SCF 配套文件导入各自精确章节模块，归档输入版本与显式刷新分开。图表说明标识观测快照，以及条件或描述性范围。"
          }
        ],
        [
          "p",
          {
            "zh": "**类别 2：示意性模拟例子。** 它使用在**已知参数值**下由模型生成的数据。**真值由构造已知。** 其目的是在正确答案可供对照的设定中，演示估计量的某个性质，例如收敛行为、有限样本偏误，或误设（misspecification）的影响。",
            "en": "**Category 2: Illustrative simulated example.** An illustrative simulated example uses data generated from the model at known parameter values. **The truth is known by construction.** The purpose is to demonstrate a property of the estimator — convergence behavior, finite-sample bias, or the effect of misspecification — in a setting where the correct answer is available for comparison."
          }
        ],
        [
          "p",
          {
            "zh": "这一类中的结果**不是实证命题**。它们不能被引作关于任何真实现象的证据。它们可以被引作关于**估计量行为**的证据，但仅在那条维护假设之下：**所模拟的数据生成过程与正在演示的性质相关**。",
            "en": "Results in this category are **not empirical claims**. They cannot be cited as evidence about any real phenomenon. They can be cited as evidence about the **behavior of the estimator**, but only under the maintained assumption that **the simulated data generating process is relevant to the property being illustrated**."
          }
        ],
        [
          "p",
          {
            "zh": "在代码中，模拟数据由 `simulations/` 子目录下的脚本生成，并在配置文件中记录**固定的随机种子**。**种子是结果的一部分**：使用不同种子的复现者会得到不同的数据、并可能得到不同的估计，因为示意性例子通常基于小样本。在标题中，这些结果被标注为：“[Illustrative simulated example: parameters set to $(RC, c) = (11.7, 2.4)$, $N = 50$, $T = 30$, seed = 42.]”",
            "en": "In the code, simulated data are generated by scripts in a `simulations/` subdirectory with a **fixed random seed** recorded in the configuration file. **The seed is part of the result**: a replicator who uses a different seed will obtain different data and potentially different estimates, because the illustrative example is typically based on a small sample. In captions, these results are labeled: “[Illustrative simulated example: parameters set to $(RC, c) = (11.7, 2.4)$, $N = 50$, $T = 30$, seed = 42.]”"
          }
        ],
        [
          "p",
          {
            "zh": "**类别 3：实证应用。** 它使用真实数据与生产性估计代码，其中的选择是出于**识别与估计理由**、而非教学理由。这类结果**对真实数据生成过程的参数作出论断**。它们应当可以用归档数据与有记录的数值设定，从复现包中复现出来。",
            "en": "**Category 3: Empirical application.** An empirical application uses real data and production estimation code, with choices made for **identification and estimation reasons** rather than pedagogical ones. These results **make claims about parameters of the actual data generating process**. They should be reproducible from the replication package using the archived data and the documented numerical settings."
          }
        ],
        [
          "p",
          {
            "zh": "在标题中，这些结果被标注为：“[Empirical application: Zurcher (1987) bus data, full sample, Groups 1--4.]”",
            "en": "In captions, these results are labeled: “[Empirical application: Zurcher (1987) bus data, full sample, Groups 1–4.]”"
          }
        ],
        [
          "p",
          {
            "en": "A simulated recovery failure can reflect sampling, weak identification, misspecification or numerical error. An observed fit can fail while reproducing perfectly: the conditional FRED fit reproduces its serially correlated residuals and weak GDP/inflation holdout performance. Trace input, model and computation separately before deciding which claim a discrepancy changes.",
            "zh": "模拟恢复失败可能来自抽样、弱识别、误设或数值误差。观测拟合可以失败而复现完全一致：条件 FRED 拟合也复现其序列相关残差和较差 GDP/通胀留出表现。应分别追踪输入、模型及计算，再判断差异影响哪项结论。"
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**混淆这些类别的研究者会误诊失败。** 更重要的是，**无法判断适用哪一类的读者无法正确解读结果**。类别标签**不是免责声明，它是关于所提命题认识论地位的信息**。",
            "en": "**A researcher who conflates these categories will misdiagnose failures.** More importantly, **a reader who cannot tell which category applies cannot correctly interpret the result**. The category label is **not a disclaimer. It is information about the epistemic status of the claim being made**."
          }
        ],
        [
          "p",
          {
            "zh": "经测试的估计器可以通过明确配置、路径及证据标签接受模拟和观测输入。不能悄悄用模拟替代缺失实证输入。示意目录名不描述本仓库，应以实际注册表及 manifest 为准。",
            "en": "A tested estimator may accept simulated and observed inputs through explicit configuration, paths and evidence labels. Never silently substitute simulations for missing empirical inputs. Schematic directory names do not describe this repository; use the actual registries and manifests."
          }
        ],
        [
          "q",
          {
            "zh": "一个结果被标注为“[Illustrative simulated example: parameters set to $(RC, c) = (11.7, 2.4)$, $N = 50$, $T = 30$, seed = 42.]”。按本章，它的认识论地位是什么？",
            "en": "A result is labeled “[Illustrative simulated example: parameters set to $(RC, c) = (11.7, 2.4)$, $N = 50$, $T = 30$, seed = 42.]” According to this chapter, what is its epistemic status?"
          },
          [
            [
              "它由**已知参数**下模型生成的数据产生，**真值由构造已知**；不能作为关于任何真实现象的证据，只能作为**估计量行为**的证据，且仅在“所模拟的数据生成过程与所说明的性质相关”这一维护假设之下",
              "It comes from data generated by the model at **known parameters**, so **the truth is known by construction**; it cannot serve as evidence about any real phenomenon, only as evidence about the **behavior of the estimator**, and only under the maintained assumption that the **simulated DGP is relevant to the property illustrated**",
              true,
              "这正是“类别 2”的定义。注意标注里的三个要素如何与代码和配置对应：参数 $(RC,c)=(11.7,2.4)$ 是被设定的真值，$N=50$、$T=30$ 说明这是小样本示意，seed = 42 是配置文件里记录的固定种子——本章强调**种子是结果的一部分**，因为小样本示意例子换种子就会换数据。",
              "This is the definition of Category 2. Note how the three elements of the label map onto code and configuration: the parameters $(RC,c)=(11.7,2.4)$ are the set truth, $N=50$ and $T=30$ flag a small-sample illustration, and seed = 42 is the fixed seed recorded in the config file — the chapter stresses that **the seed is part of the result**, because in a small-sample illustration a different seed gives different data."
            ],
            [
              "它是关于真实参数值的实证结论，因为它报告了点估计 $(RC,c)=(11.7,2.4)$",
              "It is an empirical claim about true parameter values, because it reports the point estimates $(RC,c)=(11.7,2.4)$",
              false,
              "恰恰相反：$(11.7, 2.4)$ 是**被设定**的真值参数而非估计出的参数，这正是“示意性”的含义。本章明确说这一类结果**不能**被引作关于任何真实现象的证据。",
              "On the contrary: $(11.7, 2.4)$ are the **set** true parameters, not estimated ones, which is exactly what “illustrative” means. The chapter says explicitly that such results **cannot** be cited as evidence about any real phenomenon."
            ],
            [
              "它是“观测到的处理后教学摘取样本”，因为它用了真实的 Zurcher 数据",
              "It is an “observed processed teaching extract,” because it uses the real Zurcher data",
              false,
              "该标注明确指出数据是**模拟**产生的（illustrative simulated example），不是真实数据的处理版本。类别 1 的标注形式是 “[Observed processed teaching extract: …]”，且其数据在 `data/teaching/` 而非由 `simulations/` 生成。",
              "The label states that the data are **simulated** (illustrative simulated example), not a processed version of real data. Category 1 is labeled “[Observed processed teaching extract: …]” and draws from `data/teaching/` rather than being generated by `simulations/`."
            ],
            [
              "只要 $N$ 和 $T$ 足够大，它就可以当作实证应用使用",
              "As long as $N$ and $T$ are large enough it can be used as an empirical application",
              false,
              "类别由**数据来源与代码路径**决定，而不是由样本量决定。即使样本变大，模拟数据产生的仍是关于估计量行为的证据，因为真值由构造已知、与任何真实现象无关。",
              "The category is determined by the **data source and code path**, not by sample size. Even with a larger sample, simulated data still yield evidence about estimator behavior, because the truth is known by construction and relates to no real phenomenon."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s7",
      "t": {
        "zh": "清单文件与版本控制",
        "en": "Manifest files and version control"
      },
      "bl": [
        [
          "p",
          {
            "zh": "一个复现包是研究项目在某个时点的**快照**。要让这个快照保持一致——使包中的输出对应包中的代码与数据，而不是对应某个更早或更晚的版本——需要两种实践：一份记录每个输出文件哈希的**清单**（manifest），以及追踪代码变更历史的**版本控制**。",
            "en": "A replication package is a **snapshot** of a research project at a particular point in time. Keeping that snapshot consistent, so that the outputs in the package correspond to the code and data in the package rather than to some earlier or later version, requires two practices: a **manifest** that records the hash of each output file, and **version control** that tracks the history of code changes."
          }
        ],
        [
          "p",
          {
            "zh": "哈希识别文件内容。不匹配可能来自代码、输入、设置、种子、元数据或平台差异，应记录检查的是字节一致性还是数值复现。匹配哈希不证明模型正确或依赖使用正确。",
            "en": "Hashes identify file content. A mismatch may reflect code, inputs, settings, seeds, metadata or platform differences; record whether byte identity or numerical reproducibility is being tested. A matching hash does not prove model correctness or dependency use."
          }
        ],
        [
          "p",
          {
            "zh": "一份最小的 `manifest.json` 形如：",
            "en": "A minimal `manifest.json` looks like:"
          }
        ],
        [
          "code",
          "{\n  \"generated_at\": \"2023-11-14T14:32:01Z\",\n  \"git_commit\": \"a3f2b7c\",\n  \"config_hash\": \"d4e1...\",\n  \"outputs\": {\n    \"output/tables/table1_estimates.tex\": {\n      \"sha256\": \"8f3a...\",\n      \"produced_by\": \"code/output/tables.py\",\n      \"config\": \"config/estimation_settings.yaml\"\n    },\n    \"output/figures/fig2_ccp.pdf\": {\n      \"sha256\": \"2e7b...\",\n      \"produced_by\": \"code/output/figures.py\",\n      \"config\": \"config/model_settings.yaml\"\n    }\n  }\n}"
        ],
        [
          "p",
          {
            "zh": "清单应当在**每次构建运行结束时自动生成**，与复现包一起归档，并在**投稿前的最后一步**与所提交的输出核对。一条**验证清单的构建系统规则**——若任何输出哈希与存储值不符就报错中止——可以防止一种常见失败：**提交了一个其输出是由与所提交代码不同版本的代码产生的复现包**。",
            "en": "The manifest should be **generated automatically at the end of each build run**, archived with the replication package, and **checked against the submitted outputs as the last step before submission**. A **build system rule that verifies the manifest**, halting with an error if any output hash does not match the stored value, prevents the common failure of **submitting a replication package whose outputs were produced by a different version of the code than the one submitted**."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "清单里同时挂着 **`git_commit`（代码版本）与 `config_hash`（配置版本）**：哈希不匹配的两种可能来源恰好对应这两个字段。这也是为什么“输出哈希 + 原始数据哈希”合起来才能闭合复现回路（见本节目最后一段）。",
            "en": "The manifest carries both a **`git_commit`** (code version) and a **`config_hash`** (configuration version): the two possible sources of a hash mismatch correspond exactly to these two fields. This is also why only “output hashes + raw-data hashes” together close the replication loop (see the last paragraph of this section)."
          }
        ],
        [
          "p",
          {
            "zh": "**版本控制。** 每一次代码变更都应当在 Git 仓库中被追踪，并配上有意义的提交信息。一条写着 `fix` 或 `update` 的提交信息**不是**有意义的；一条写着 “fix sign error in Bellman operator (was subtracting instead of adding EV)” 的提交信息**是**有意义的：读者能理解改了什么、为什么改，而**得到不同结果的复现者可以在提交历史中搜索可能解释这个差异的变更**。",
            "en": "**Version control.** Every code change should be tracked in a Git repository with a meaningful commit message. A commit message that says “fix” or “update” is **not** meaningful. A commit message that says “fix sign error in Bellman operator (was subtracting instead of adding EV)” **is** meaningful: a reader can understand what changed and why, and **a replicator who obtains different results can search the commit history for changes that might explain the discrepancy**."
          }
        ],
        [
          "co",
          "warn",
          {
            "zh": "**“fix”“update”这类提交信息是有害的**，不是因为它们不美观，而是因为它们**销毁了唯一的诊断线索**：当复现者拿到不同结果时，提交历史是定位差异来源的地方。写清楚“符号错误：Bellman 算子原本是减而不是加 EV”，差异就可能在几分钟内被解释。",
            "en": "**Commit messages like “fix” or “update” are harmful**, not because they are inelegant but because they **destroy the only diagnostic trail**: when a replicator obtains different results, the commit history is where the source of the discrepancy is located. Writing “sign error: the Bellman operator was subtracting instead of adding EV” can explain the difference within minutes."
          }
        ],
        [
          "p",
          {
            "zh": "对一个结构估计项目，一套有用的 Git 纪律包括：",
            "en": "For a structural estimation project, a useful Git discipline includes:"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**每次逻辑变更一次提交。** 一次同时改动数据清洗、模型实现与图形代码的提交**难以推理**。",
              "en": "**One commit per logical change.** A commit that changes the data cleaning, the model implementation, and the figure code simultaneously is **difficult to reason about**."
            },
            {
              "zh": "在**重要里程碑打标签**：论文投稿时、修改稿投稿时、复现包定稿时。标签使论文每个版本所对应的确切代码可以被取回。",
              "en": "**Tags at significant milestones**: when the paper is submitted, when a revision is submitted, when the replication package is finalized. The tag allows the exact code corresponding to each version of the paper to be recovered."
            },
            {
              "zh": "一份排除**原始数据文件、中间输出与缓存结果**的 `.gitignore`。这些应当可以从代码重新生成，因此**不应当被追踪**。作为**检查点**存储的输出应当被单独追踪，要么用 DVC，要么放在代码仓库之外的专用归档中。",
              "en": "A `.gitignore` that excludes **raw data files, intermediate outputs, and cached results**. These should be regenerable from the code and should **not** be tracked. Outputs that are stored as **checkpoints** should be tracked separately, either in DVC or in a dedicated archive outside the code repository."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "**环境可复现性。** 在一台机器上正确运行的代码，可能因为软件环境不同而在另一台机器上失败。**钉住环境（pinning the environment）是跨机器复现的技术要求。**",
            "en": "**Environment reproducibility.** Code that runs correctly on one machine may fail on another if the software environment differs. **Pinning the environment is a technical requirement for reproducibility across machines.**"
          }
        ],
        [
          "p",
          {
            "zh": "对 Python 项目，带**精确包版本**的 `conda environment.yml` 或 `pip requirements.txt` 是最低要求。精确版本意味着**不是** `numpy>=1.20`，**而是** `numpy==1.24.3`。**版本范围是一种复现风险**：六个月后安装该包的复现者可能得到行为不同的另一个版本。",
            "en": "For Python projects, a `conda environment.yml` or `pip requirements.txt` with **exact package versions** is the minimum. Exact versions means **not** `numpy>=1.20` but `numpy==1.24.3`. **A version range is a reproducibility risk**: a replicator who installs the package six months later may get a different version with different behavior."
          }
        ],
        [
          "p",
          {
            "zh": "对使用**编译代码**（Fortran、C、Julia）的项目，环境文件还应当写明**编译器版本**与相关库版本（LAPACK、BLAS、MKL）。**由于浮点优化上的差异，数值代码的结果可能随编译器版本而不同。**",
            "en": "For projects that use **compiled code** (Fortran, C, Julia), the environment file should also specify the **compiler version** and the relevant library versions (LAPACK, BLAS, MKL). **Results from numerical codes can differ across compiler versions due to differences in floating-point optimization.**"
          }
        ],
        [
          "p",
          {
            "zh": "带固定镜像摘要、依赖及架构的归档容器改善可移植性。可变标签或未固定下载可能改变构建；容器不保证跨硬件浮点结果一致。",
            "en": "An archived container with pinned image digest, dependencies and architecture improves portability. Mutable tags or unpinned downloads can change a build; containers do not ensure identical floating-point results across hardware."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "固定容器映像摘要、依赖及架构。容器改善环境可移植性，但不保证跨硬件或后端浮点结果相同。旧的 Heroux2021 书目标题未能核实，现撤回；应直接记录实现事实。",
            "en": "Pin the container image digest, dependencies and architecture. Containers improve environment portability but do not guarantee identical floating-point results across hardware/backends. The earlier Heroux2021 bibliographic title could not be verified and is withdrawn; record these implementation facts directly."
          }
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "**对多数项目的实用建议**：以带精确版本的 `conda environment.yml` 作为**基线**；如果项目使用编译型数值代码，或期刊/数据编辑要求，则**再提供一份 `Dockerfile`**。",
            "en": "**The practical recommendation for most projects:** provide a `conda environment.yml` with exact versions as the **baseline**, and provide a **`Dockerfile`** if the project uses compiled numerical code or if the journal or data editor requires it."
          }
        ],
        [
          "p",
          {
            "zh": "原始及输出哈希匹配认证的是这些文件的内容一致，不是模型有效性，也不证明输出使用了所记输入。输入哈希不同而输出相同，需要检查依赖、内容及元数据，不能据此认定稳健性。",
            "en": "Matching raw/output hashes verifies identity of those files, not model validity or that the outputs consumed the recorded inputs. Different input hashes with equal outputs need a dependency/content/metadata audit; this alone is not evidence of robustness."
          }
        ],
        [
          "q",
          {
            "zh": "关于软件环境的钉版（pinning），下列哪一项是本章的立场？",
            "en": "Which of the following states the chapter’s position on pinning the software environment?"
          },
          [
            [
              "最低要求是带**精确包版本**的 `conda environment.yml` 或 `pip requirements.txt`——是 `numpy==1.24.3` 而**不是** `numpy>=1.20`，因为版本范围是复现风险；使用编译代码（Fortran/C/Julia）的项目还要写明**编译器版本**与相关库版本（LAPACK、BLAS、MKL），因为数值结果可能因浮点优化而随编译器版本不同；**Docker 镜像**提供跨操作系统的可复现软件环境（但浮点结果仍可能随硬件/编译器不同）",
              "The minimum is a `conda environment.yml` or `pip requirements.txt` with **exact package versions** — `numpy==1.24.3`, **not** `numpy>=1.20`, because a version range is a reproducibility risk; projects with compiled code (Fortran/C/Julia) must also specify the **compiler version** and relevant library versions (LAPACK, BLAS, MKL), since numerical results can differ across compiler versions due to floating-point optimization; a **Docker image** provides a reproducible cross-OS software environment (though floating-point results can still vary with hardware and compiler)",
              true,
              "这三层正是本章逐段给出的：Python 精确版本是**最低**要求；编译代码额外钉编译器与数学库，理由是浮点优化差异；Docker 写明基础 OS、语言运行时与精确包版本，是“最稳健的复现保证”。实用建议则是以精确版本的 `conda environment.yml` 为基线，必要时再给 `Dockerfile`。",
              "These three layers are exactly what the chapter gives: exact Python versions are the **minimum**; compiled code additionally pins the compiler and math libraries, for the floating-point-optimization reason; and Docker specifies base OS, runtime, and exact packages as “the most robust reproducibility guarantee.” The practical recommendation is a baseline `conda environment.yml` with exact versions plus a `Dockerfile` when needed."
            ],
            [
              "版本范围（如 `numpy>=1.20`）就足够了，精确钉版没有必要",
              "A version range such as `numpy>=1.20` is sufficient; exact pinning is unnecessary",
              false,
              "本章明确把版本范围称作**一种复现风险**：六个月后安装的包可能是行为不同的另一个版本。因此是 `numpy==1.24.3`。",
              "The chapter explicitly calls a version range **a reproducibility risk**: a package installed six months later may be a different version with different behavior. Hence `numpy==1.24.3`."
            ],
            [
              "只需要记录操作系统，包版本无关紧要",
              "Recording the operating system is enough; package versions do not matter",
              false,
              "操作系统只是 `Dockerfile` 与 README“计算要求”一节的**一项**内容。本章要求精确包版本，且对编译代码还要求编译器与 LAPACK/BLAS/MKL 版本。",
              "The operating system is only **one** item, both in the `Dockerfile` and in the README’s computational-requirements section. The chapter requires exact package versions and, for compiled code, the compiler and LAPACK/BLAS/MKL versions as well."
            ],
            [
              "Docker 是唯一能实现复现的方案，其他做法都不算复现",
              "Docker is the only route to reproducibility; nothing else counts",
              false,
              "本章把 Docker 描述为**最稳健**的保证，并把它留给“使用编译型数值代码”或“期刊/数据编辑要求”的情形；基线仍然是带精确版本的 `conda environment.yml`。",
              "The chapter describes Docker as the **most robust** guarantee and reserves it for projects with compiled numerical code or a journal/data-editor requirement; the baseline remains a `conda environment.yml` with exact versions."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s8",
      "t": {
        "zh": "满足期刊复现要求",
        "en": "Meeting journal replication requirements"
      },
      "bl": [
        [
          "p",
          {
            "zh": "2026年10月1日检查的 AEA 政策标识为2026年2月版本，覆盖接受前的实证、模拟及实验研究，并有记录法律/访问限制的例外。README 模板为强烈建议，不是强制；也并非普遍要求合成替代数据。其他期刊应另行检查。",
            "en": "The AEA policy checked October 1, 2026 identifies a February 2026 version and covers empirical, simulation and experimental work before acceptance, with documented legal/access exceptions. Its README template is strongly encouraged, not compulsory; synthetic substitutes are not universally required. Check other journals separately."
          }
        ],
        [
          "co",
          "extra",
          {
            "zh": "2026年10月1日检查的 AEA 政策标识为2026年2月版本，覆盖接受前的实证、模拟及实验研究，并有记录法律/访问限制的例外。README 模板为强烈建议，不是强制；也并非普遍要求合成替代数据。其他期刊应另行检查。",
            "en": "The AEA policy checked October 1, 2026 identifies a February 2026 version and covers empirical, simulation and experimental work before acceptance, with documented legal/access exceptions. Its README template is strongly encouraged, not compulsory; synthetic substitutes are not universally required. Check other journals separately."
          }
        ],
        [
          "p",
          {
            "zh": "2026年10月1日检查的 AEA 政策标识为2026年2月版本，覆盖接受前的实证、模拟及实验研究，并有记录法律/访问限制的例外。README 模板为强烈建议，不是强制；也并非普遍要求合成替代数据。其他期刊应另行检查。",
            "en": "The AEA policy checked October 1, 2026 identifies a February 2026 version and covers empirical, simulation and experimental work before acceptance, with documented legal/access exceptions. Its README template is strongly encouraged, not compulsory; synthetic substitutes are not universally required. Check other journals separately."
          }
        ],
        [
          "p",
          {
            "zh": "**AEA 数据与代码可得性政策要求：**",
            "en": "**The AEA Data and Code Availability Policy requires:**"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**产生结果所需的全部代码**。",
              "en": "**All code** necessary to produce the results."
            },
            {
              "zh": "**全部数据**，受法律与伦理约束的限制。对不能共享的数据，复现包必须包含一份说明**为什么不能**、并记录研究者**如何可以获得访问权**的声明。",
              "en": "**All data**, subject to legal and ethical constraints. For data that cannot be shared, the package must include a statement explaining **why** and documenting how a researcher **could obtain access**."
            },
            {
              "zh": "README 记录来源、权利、环境、执行及脚本到图表的映射；建议模板帮助组织这些信息。",
              "en": "A README documenting provenance, rights, environment, execution and the mapping from scripts to exhibits; the recommended template helps organize this information."
            },
            {
              "zh": "对非公开输入，记录访问/例外及可行的验证安排。合成输入可检验逻辑，不是通用的政策替代。",
              "en": "For non-public inputs, documented access/exception and verification arrangements where feasible. Synthetic inputs can test logic but are not a universal policy substitute."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "**该政策覆盖论文中的每一个数字。** 正文里的一个摘要统计量、表格里的一个系数、图形上的一个点，**全部**被覆盖，代码必须把每一个都复现出来。**这项要求正是第 2 节 DAG 方法的动机**：一个每个输出都是显式 DAG 终端节点的项目，可以证明每一个数字都是由一个有文档的脚本产生的。",
            "en": "**The policy covers every number in the paper.** A summary statistic in the text, a coefficient in a table, and a point on a figure are **all** covered. The code must reproduce **each one**. **This requirement motivates the DAG approach of Section 2**: a project where every output is a terminal node of an explicit DAG can demonstrate that every number is produced by a documented script."
          }
        ],
        [
          "p",
          {
            "zh": "**标准 README 模板。** Social Science Data Editors 在 `https://social-science-data-editors.github.io/template_README/` 提供一份标准 README 模板。该模板**被版本控制且被广泛使用**；遵循它能确保数据编辑能够高效地浏览复现包。模板包含以下各节：",
            "en": "**The standard README template.** The Social Science Data Editors provide a standard README template at `https://social-science-data-editors.github.io/template_README/`. The template is **version-controlled and widely used**; following it ensures that data editors can navigate the package efficiently. The template has the following sections:"
          }
        ],
        [
          "ol",
          [
            {
              "zh": "**数据可得性与来源声明。** 对每个数据集，说明它是否被包含在内、若不包含如何取得、有哪些访问限制，以及它以什么许可提供。",
              "en": "**Data Availability and Provenance Statements.** For each dataset, state whether it is included, how to obtain it if not, any restrictions on access, and the license under which it is provided."
            },
            {
              "zh": "**权利声明。** 确认作者有权分发这些数据与代码。",
              "en": "**Statement about Rights.** Confirm that the authors have the right to distribute the data and code."
            },
            {
              "zh": "**计算要求。** 说明操作系统、编程语言与版本、所需的包与版本，以及一次完整复现的大致运行时间。",
              "en": "**Computational Requirements.** State the operating system, the programming language and version, the required packages and versions, and the approximate running time for a full replication."
            },
            {
              "zh": "**程序与代码说明。** 列出并简要描述复现包中的每一个脚本。",
              "en": "**Description of Programs and Code.** List and briefly describe each script in the package."
            },
            {
              "zh": "**复现者操作指引。** 复现全部结果所需的入口脚本或命令序列。",
              "en": "**Instructions to Replicators.** The entry-point script or sequence of commands to reproduce all results."
            },
            {
              "zh": "**表格与程序清单。** 从论文中每一张表与每一张图到产生它的脚本的映射。",
              "en": "**List of Tables and Programs.** A map from each table and figure in the paper to the script that produces it."
            }
          ]
        ],
        [
          "p",
          {
            "zh": "**写一份合规但无用的 README 很容易**：用最少的信息填满模板字段即可。**写一份能真正帮到复现者的 README，则要求留意那些最常被做得很差的章节。**",
            "en": "**Writing a README that is compliant but useless is easy**: fill in the template fields with minimal information. **Writing one that helps a replicator requires attention to the sections that are most commonly done poorly.**"
          }
        ],
        [
          "p",
          {
            "zh": "**写一份真正可用的 README。** 计算要求一节应当**具体到复现者无需联系作者就能搭好环境**。`Python 3` **不够具体**；`Python 3.10.12, with packages listed in requirements.txt; tested on macOS 13.5 and Ubuntu 22.04` **才够具体**。运行时间应当**诚实且具体**：`Full replication from raw data takes approximately 14 hours on a 2023 MacBook Pro (M2, 16 GB RAM); the estimation step alone takes 8 hours. A test run on the provided synthetic data takes 20 minutes.`",
            "en": "**Writing a README that works.** The computational requirements section should be **specific enough that a replicator can set up the environment without contacting the authors**. “Python 3” is **not specific enough**. “Python 3.10.12, with packages listed in `requirements.txt`; tested on macOS 13.5 and Ubuntu 22.04” **is specific enough**. The running time should be **honest and specific**: “Full replication from raw data takes approximately 14 hours on a 2023 MacBook Pro (M2, 16 GB RAM); the estimation step alone takes 8 hours. A test run on the provided synthetic data takes 20 minutes.”"
          }
        ],
        [
          "p",
          {
            "zh": "**表格与程序清单是对数据编辑最有用的章节，也是最常被跳过的章节。** 一条完整的条目形如：",
            "en": "**The list of tables and programs is the most useful section for a data editor and the most commonly skipped.** A complete entry looks like:"
          }
        ],
        [
          "code",
          "Table 2: Parameter Estimates (NFXP)\n  Generated by: code/estimation/run_nfxp.py\n  Input: data/processed/estimation_sample.csv,\n         config/estimation_settings.yaml\n  Output: output/tables/table2_estimates.tex\n  Notes: Convergence diagnostics in\n         output/logs/convergence.txt"
        ],
        [
          "p",
          {
            "zh": "**论文中的每一张表与每一张图都应当有这样一条条目。** 一位想专门核查表 2 的数据编辑，应当能够**正好**运行所列的脚本、在**正好**所列的输入上、得到**正好**所列的输出。",
            "en": "**Every table and figure in the paper should have an entry of this form.** A data editor who wants to check Table 2 specifically should be able to run **exactly** the script listed, on **exactly** the inputs listed, and obtain **exactly** the output listed."
          }
        ],
        [
          "p",
          {
            "zh": "**结构估计清单。** 专门针对结构估计论文，下面这份清单**超出了标准模板**，处理的是这类工作特有的复现关切：",
            "en": "**The Structural Estimation Checklist.** For structural estimation papers specifically, the following checklist **goes beyond the standard template** and addresses the reproducibility concerns specific to this type of work:"
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**模型实现。** 模型定义是否与估计代码分离？是否存在一个检验，核对模型实现与论文中的公式？",
              "en": "**Model implementation.** Is the model definition separate from the estimation code? Is there a test that verifies the model implementation against the formulas in the paper?"
            },
            {
              "zh": "**数值设定。** 所有容差是否都在配置文件中有文档？收敛日志是否归档在复现包中？",
              "en": "**Numerical settings.** Are all tolerances documented in a configuration file? Is the convergence log archived in the package?"
            },
            {
              "zh": "**起始值。** 起始值是否有文档？复现包是否包含一个多起始值检验以证明稳健性？",
              "en": "**Starting values.** Are starting values documented? Does the package include a test with multiple starting values to demonstrate robustness?"
            },
            {
              "zh": "**随机种子。** 所有随机种子是否都被显式设定并有文档？复现包是否包含用于已发表结果的种子？",
              "en": "**Random seeds.** Are all random seeds set explicitly and documented? Does the package include the seed used for the published results?"
            },
            {
              "zh": "**状态空间。** 状态空间离散化是否有文档？结果对网格大小的敏感性是否被检验并报告？",
              "en": "**State space.** Is the state space discretization documented? Is the sensitivity of results to the grid size tested and reported?"
            },
            {
              "zh": "**估计方法。** 如果 NFXP 与 MPEC 都被实现了，复现包是否同时包含两者并验证它们一致？",
              "en": "**Estimation method.** If both NFXP and MPEC were implemented, does the package include both and verify they agree?"
            },
            {
              "zh": "**标准误。** 标准误的计算是否有文档？如果使用三明治（sandwich）估计量，得分的外积是否与 Hessian 分开？如果使用 bootstrap 标准误，bootstrap 代码是否被包含、种子是否被设定？",
              "en": "**Standard errors.** Is the standard error calculation documented? If the sandwich estimator is used, is the outer product of scores separate from the Hessian? If bootstrap standard errors are used, is the bootstrap code included and the seed set?"
            }
          ]
        ],
        [
          "co",
          "takeaway",
          {
            "zh": "**满足这份清单的复现包，是一位称职的结构计量经济学家可以用来追溯从数据到结果的认识论链条的复现包。这就是 AEA 政策旨在执行的标准，也是本章所推荐的、作为结构估计工作恰当内在纪律的标准。**",
            "en": "**A package that satisfies this checklist is one that a competent structural econometrician could use to trace the epistemic chain from data to result. That is the standard the AEA policy is designed to enforce, and it is the standard this chapter recommends as the appropriate internal discipline for structural estimation work.**"
          }
        ],
        [
          "q",
          {
            "zh": "按本章，README 的“计算要求”一节写到什么程度才算**足够具体**？",
            "en": "According to this chapter, how specific must the README’s “Computational Requirements” section be?"
          },
          [
            [
              "具体到复现者**无需联系作者**即可搭好环境：不是 `Python 3`，而是 `Python 3.10.12, with packages listed in requirements.txt; tested on macOS 13.5 and Ubuntu 22.04`；运行时间要**诚实且具体**，例如从原始数据完整复现约需 **14 小时**（2023 款 MacBook Pro，M2，16 GB RAM）、**仅估计步骤 8 小时**、在提供的合成数据上做测试运行需 **20 分钟**",
              "Specific enough that a replicator can set up the environment **without contacting the authors**: not `Python 3` but `Python 3.10.12, with packages listed in requirements.txt; tested on macOS 13.5 and Ubuntu 22.04`; and the running time must be **honest and specific**, e.g. approximately **14 hours** for full replication from raw data (2023 MacBook Pro, M2, 16 GB RAM), **8 hours** for the estimation step alone, and **20 minutes** for a test run on the provided synthetic data",
              true,
              "本章用“不够具体 / 够具体”的对照给出标准：`Python 3` 不够，带精确版本与两个测试过的操作系统才够。运行时间同理——必须区分完整复现、仅估计步骤、以及合成数据测试运行这三种时长，而且要把机器配置写出来，因为运行时间离开了硬件就没有意义。",
              "The chapter sets the bar by contrast: “Python 3” is not enough; an exact version plus two tested operating systems is. The same holds for runtime — it must separate full replication, the estimation step alone, and a synthetic-data test run, and it must name the machine, because a runtime without hardware is meaningless."
            ],
            [
              "只写出编程语言的名称即可",
              "Naming the programming language is enough",
              false,
              "语言名称正是本章点名的“不够具体”的例子。模板要求**操作系统、语言与版本、所需的包与版本**，以及**大致运行时间**。",
              "The language name is precisely the chapter’s example of “not specific enough.” The template requires the **operating system, the language and version, the required packages and versions**, and the **approximate running time**."
            ],
            [
              "只需说明需要“一台性能足够强的机器”",
              "It suffices to say a “sufficiently powerful machine” is needed",
              false,
              "这既没有给出操作系统与包版本（复现者无法据此搭环境），也把运行时间变成了不可核查的说法。本章要求写具体的机型、内存与各阶段时长。",
              "That gives neither the OS nor package versions (so the replicator cannot set up the environment) and turns runtime into an unverifiable statement. The chapter requires the specific machine, memory, and per-stage durations."
            ],
            [
              "给出代码行数与脚本个数",
              "Give the line count and the number of scripts",
              false,
              "代码规模与“能否搭好环境、跑多久”无关。模板第 4 节要求的是**逐一列出并简要描述每个脚本**，而计算要求一节要求环境与时间信息。",
              "Code size says nothing about whether the environment can be set up or how long the run takes. Template section 4 asks to **list and briefly describe each script**, while the computational-requirements section asks for environment and timing information."
            ]
          ]
        ]
      ]
    },
    {
      "id": "s9",
      "t": {
        "zh": "练习与注释",
        "en": "Exercises and notes"
      },
      "bl": [
        [
          "p",
          {
            "zh": "以下四项练习把本章的组织原则落到具体项目上。每题都以**一道选择题**的形式给出，选项中的**正确项配有完整解答**，说明应当怎样做、为什么这样做：",
            "en": "The four exercises below put this chapter’s organizational principles onto concrete projects. Each is presented as **a multiple-choice question** whose **correct option carries a complete worked solution** explaining what to do and why:"
          }
        ],
        [
          "q",
          {
            "zh": "**练习 1（为 Rust 模型搭一条 Make 流水线）。** 从第 11 章的 Rust (1987) 复现代码出发，写一份 `Makefile`，定义从原始数据到论文可用输出的完整流水线。它至少应包含：一条从原始 Zurcher 数据产生估计样本的**数据清洗规则**；一条运行 NFXP 估计并把参数估计与收敛日志写入文件的**估计规则**；一条产生条件选择概率图的**图形规则**；一条把参数估计格式化为 $\\LaTeX$ 表格的**表格规则**。验证从干净状态（删除所有中间输出）运行 `make` 能正确重建图形与表格；然后修改配置文件中的一个容差值，验证 `make` 只重跑受影响的下游步骤。下面哪一套设计是正确的？",
            "en": "**Exercise 1 (build a Make pipeline for the Rust model).** Starting from the Rust (1987) replication code of Chapter 11, write a `Makefile` that defines the full pipeline from raw data to paper-ready outputs. At minimum it should include: a **data cleaning rule** producing the estimation sample from the raw Zurcher data; an **estimation rule** that runs the NFXP estimator and writes the parameter estimates and convergence log to file; a **figure rule** producing the conditional choice probability plot; and a **table rule** formatting the parameter estimates as a $\\LaTeX$ table. Verify that running `make` from a clean state (with all intermediate outputs deleted) reproduces the figures and tables correctly; then modify one tolerance value in the configuration file and verify that `make` re-runs only the affected downstream steps. Which design is correct?"
          },
          [
            [
              "为**每个输出**写一条以该输出文件为目标的规则，并在规则里**显式列出它的输入**（原始数据 $\\to$ 估计样本；样本 + `config/estimation_settings.yaml` $\\to$ 参数估计与收敛日志；样本/估计 $\\to$ CCP 图；估计 $\\to$ LaTeX 表），最终目标是论文 PDF；由 make 依据“输出是否比输入新”决定重跑哪些规则；改一个容差后，只有**直接或间接依赖该配置文件的规则**重跑",
              "Write **one rule per output**, targeting that output file and **explicitly listing its inputs** (raw data $\\to$ estimation sample; sample + `config/estimation_settings.yaml` $\\to$ estimates and convergence log; sample/estimates $\\to$ CCP figure; estimates $\\to$ LaTeX table), with the paper PDF as the final target; let make decide what to re-run from whether an output is newer than its inputs; after editing one tolerance only the rules that **depend on that config file, directly or indirectly**, re-run",
              true,
              "**完整解答。** 第一，DAG 必须显式：每条规则的形式是 `output: input1 input2`，正是本章给出的 Make 规则模板 `output_file: input_file_1 input_file_2` / `command_to_produce_output`。一个可用的骨架是：`data/processed/estimation_sample.csv: data/raw/zurcher.csv code/data/clean.py`（清洗）；`output/estimates/theta_hat.csv output/logs/convergence.txt: data/processed/estimation_sample.csv config/estimation_settings.yaml code/estimation/run_nfxp.py`（估计——注意**把配置文件列为输入**，这正是后面“改容差只重跑下游”能成立的原因）；`output/figures/fig2_ccp.pdf: output/estimates/theta_hat.csv code/output/figures.py`；`output/tables/table2_estimates.tex: output/estimates/theta_hat.csv code/output/tables.py`；最后 `paper.pdf: paper.tex output/tables/table2_estimates.tex output/figures/fig2_ccp.pdf`。第二，入口点是 `make paper.pdf`，它只重跑输出已过期的步骤。第三，干净状态验证：删除所有中间输出后运行 `make`，清洗 $\\to$ 估计 $\\to$ 图形 $\\to$ 表格 $\\to$ PDF 会按依赖顺序全部重建。第四，容差实验：把 `config/estimation_settings.yaml` 里的 `inner_solver.tolerance` 从 `1.0e-10` 改成另一个值，由于该文件是估计规则的输入，make 只重跑估计、以及**下游**的图形、表格与 PDF，而**不会**重跑数据清洗——这正是“只重跑受影响的下游步骤”的含义。",
              "**Worked solution.** First, the DAG must be explicit: each rule has the form `output: input1 input2`, exactly the chapter’s Make template `output_file: input_file_1 input_file_2` / `command_to_produce_output`. A workable skeleton: `data/processed/estimation_sample.csv: data/raw/zurcher.csv code/data/clean.py` (cleaning); `output/estimates/theta_hat.csv output/logs/convergence.txt: data/processed/estimation_sample.csv config/estimation_settings.yaml code/estimation/run_nfxp.py` (estimation — note that **the config file is listed as an input**, which is exactly what makes “edit a tolerance, re-run only downstream” work); `output/figures/fig2_ccp.pdf: output/estimates/theta_hat.csv code/output/figures.py`; `output/tables/table2_estimates.tex: output/estimates/theta_hat.csv code/output/tables.py`; and finally `paper.pdf: paper.tex output/tables/table2_estimates.tex output/figures/fig2_ccp.pdf`. Second, the entry point is `make paper.pdf`, which re-runs exactly those steps whose outputs are stale. Third, the clean-state check: after deleting every intermediate output, `make` rebuilds cleaning $\\to$ estimation $\\to$ figure $\\to$ table $\\to$ PDF in dependency order. Fourth, the tolerance experiment: change `inner_solver.tolerance` in `config/estimation_settings.yaml` from `1.0e-10` to another value; because that file is an input of the estimation rule, make re-runs estimation and its **downstream** figure, table, and PDF, but **not** the data cleaning — which is precisely what “re-run only the affected downstream steps” means."
            ],
            [
              "把所有步骤写进一个没有具体目标的 `all:` 配方，让 shell 按顺序执行所有脚本",
              "Put every step into one target-less `all:` recipe that runs all the scripts in order via the shell",
              false,
              "这正是本章警告的**隐藏依赖**形态：图是顺序执行的，而没有把输入输出写成可供 make 追踪的边。后果是改一个容差会重跑**全部**步骤，与题目要求的“只重跑受影响的下游步骤”直接冲突；而且一条命令读取了未列出的中间文件时，make 无法察觉。",
              "This is exactly the **hidden-dependency** pattern the chapter warns against: the steps run in sequence, but the inputs and outputs are never declared as edges make can track. The consequence is that editing one tolerance re-runs **everything**, directly contradicting the requirement to re-run only affected downstream steps; and if a command reads an undeclared intermediate file, make cannot notice."
            ],
            [
              "手写一个 `run_all.sh`，并让 `Makefile` 只有一条调用它的规则",
              "Hand-write a `run_all.sh` and give the `Makefile` a single rule that calls it",
              false,
              "这样做等价于**没有 DAG**：make 只看到一个黑箱目标，无法判断哪些步骤过期、哪些下游受影响。它满足了“一条命令复现”，但没有满足本章对**显式依赖图**的要求。",
              "This is equivalent to **having no DAG**: make sees a single opaque target and cannot tell which steps are stale or which downstream work is affected. It satisfies “one command reproduces everything” but not the chapter’s requirement of an **explicit dependency graph**."
            ],
            [
              "在 `Makefile` 中把每条规则都标成 `.PHONY`，使 make 每次都重跑全部步骤",
              "Mark every rule `.PHONY` in the `Makefile` so that make always re-runs everything",
              false,
              "`.PHONY` 恰恰**取消**了基于文件时间戳的依赖追踪，也就是取消了本章所说的“被显式化的 DAG”。它会破坏题目要求的容差实验：改一个容差后本该只重跑下游，现在会重跑全部。",
              "`.PHONY` **removes** the file-timestamp dependency tracking — i.e. it removes “the DAG made explicit.” It breaks the tolerance experiment: instead of re-running only downstream steps, everything re-runs."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**练习 2（写并验证一份清单）。** 对练习 1 产出的复现包，写一个 Python 脚本，它 (a) 在完整流水线结束后运行，(b) 计算每个输出文件的 SHA-256 哈希，(c) 把这些哈希连同代码版本与时间戳写入 `manifest.json`，(d) 在后续运行中把当前哈希与存储值比较并报告任何不匹配。验证方式：在构建完成后**故意修改一幅图**，确认验证步骤检出了这次修改；然后再重跑完整流水线，确认哈希恢复到存储值。下列哪一项是正确实现？",
            "en": "**Exercise 2 (write and verify a manifest).** For the replication package produced in Exercise 1, write a Python script that (a) runs after the full pipeline completes, (b) computes the SHA-256 hash of each output file, (c) writes those hashes to `manifest.json` alongside the code version and a timestamp, and (d) on subsequent runs, compares the current hashes to the stored values and reports any mismatches. Verify by **deliberately modifying a figure** after the build completes and confirming that the verification step detects the modification; then re-run the full pipeline and confirm that the hash is restored to the stored value. Which implementation is correct?"
          },
          [
            [
              "流水线结束后对每个输出文件计算 SHA-256，把哈希与**代码版本**（如 `git_commit`）、**配置哈希**与**时间戳**一起写入**机器可读的** `manifest.json`；后续运行读取已存哈希、比较并报告不匹配；把校验接入构建系统，使**任一输出哈希不符就报错中止**",
              "After the pipeline finishes, compute a SHA-256 for each output file and write the hashes into a **machine-readable** `manifest.json` together with the **code version** (e.g. `git_commit`), the **config hash**, and a **timestamp**; on later runs read the stored hashes, compare, and report mismatches; wire the check into the build system so that **any mismatch halts with an error**",
              true,
              "**完整解答。** 清单的字段结构应当是 `{\"generated_at\": ..., \"git_commit\": ..., \"config_hash\": ..., \"outputs\": { \"<输出路径>\": {\"sha256\": ..., \"produced_by\": ..., \"config\": ...}, ... }}`——本章示例中 `git_commit` 是 `a3f2b7c`、`config_hash` 是 `d4e1...`，表 1 的 `sha256` 是 `8f3a...`、由 `code/output/tables.py` 产生、配置为 `config/estimation_settings.yaml`，图 2 的 `sha256` 是 `2e7b...`、由 `code/output/figures.py` 产生、配置为 `config/model_settings.yaml`。**为什么两个版本字段都要有**：哈希不匹配恰好只可能有两个来源——输出由**另一个版本的代码**产生，或输出在构建之后被**修改过**；`git_commit` 与 `config_hash` 分别对应这两个来源。**验证步骤**：构建完成后手动改动 `output/figures/fig2_ccp.pdf`，重跑校验会报出该文件的哈希与 `2e7b...` 不符——这检出的是“构建后被修改”；再重跑完整流水线，输出被重新生成，哈希恢复为存储值。**接入构建系统**是关键：本章要求一条**验证清单的规则**，若任何输出哈希与存储值不符就报错中止，这防止了“提交的复现包的输出由另一个版本的代码产生”这一常见失败。",
              "**Worked solution.** The manifest’s field structure should be `{\"generated_at\": ..., \"git_commit\": ..., \"config_hash\": ..., \"outputs\": { \"<output path>\": {\"sha256\": ..., \"produced_by\": ..., \"config\": ...}, ... }}` — in the chapter’s example `git_commit` is `a3f2b7c`, `config_hash` is `d4e1...`, Table 1’s `sha256` is `8f3a...` produced by `code/output/tables.py` under `config/estimation_settings.yaml`, and Figure 2’s `sha256` is `2e7b...` produced by `code/output/figures.py` under `config/model_settings.yaml`. **Why both version fields**: a hash mismatch can have exactly two sources — the output was produced by a **different version of the code**, or the output was **modified after the build** — and `git_commit` and `config_hash` correspond to those two sources. **The verification step**: after the build completes, manually edit `output/figures/fig2_ccp.pdf`; re-running the check reports that its hash no longer matches `2e7b...`, which detects “modified after the build.” Re-run the full pipeline and the output is regenerated, restoring the stored hash. **Wiring it into the build system** is essential: the chapter requires a **rule that verifies the manifest**, halting with an error if any output hash does not match the stored value, which prevents the common failure of a submitted package whose outputs came from a different code version."
            ],
            [
              "只记录每个输出文件的**修改时间**（mtime）而不是哈希",
              "Record only each output file’s **modification time** (mtime) instead of a hash",
              false,
              "题目要求的是 SHA-256，本章的清单字段名也正是 `sha256`。mtime 很容易被一次复制、检出或触碰改变，而且**不反映内容**：内容被改回原样、或被另一份内容替换，mtime 都可能给出误导性的答案。",
              "The exercise asks for SHA-256, and the chapter’s manifest field is literally `sha256`. An mtime is trivially changed by a copy, checkout, or touch and **does not reflect content**: content reverted or replaced can both give misleading mtime answers."
            ],
            [
              "把哈希打印到日志里，而不写入机器可读的文件",
              "Print the hashes to a log instead of writing a machine-readable file",
              false,
              "本章明确说清单是**机器可读的**记录，构建系统要**读取它并比较**。只有人类可读的日志无法让“任一哈希不符就报错中止”的构建规则自动执行。",
              "The chapter says the manifest is a **machine-readable** record that the build system **reads and compares**. A human-readable log alone cannot make an automatic “halt on any mismatch” build rule possible."
            ],
            [
              "只在投稿前手动运行一次脚本，不把它接入构建系统",
              "Run the script once by hand before submission and do not integrate it into the build system",
              false,
              "本章要求清单**在每次构建运行结束时自动生成**，并在投稿前作为最后一步与提交输出核对。手动运行会漏掉“构建后又被改动”的情形，也无法自动检出代码版本不一致。",
              "The chapter requires the manifest to be **generated automatically at the end of each build run** and checked against the submitted outputs as the last step before submission. A manual run misses the “modified after the build” case and cannot automatically detect a code-version mismatch."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**练习 3（为第 11 章复现包写 README）。** 按 Social Science Data Editors 标准 README 模板，为 Rust 模型复现包写一份 README。它应当包含：**数据可得性声明**（Zurcher 数据是公开可得的；记录来源）；**计算要求声明**（操作系统、Python 版本、带精确版本号的所需包、预期运行时间）；**程序与代码说明**；以及**完整的表格与图形清单**，列出产生每一项的脚本。README 应当详细到一位从未见过代码的研究者能自行搭好环境、取得数据、复现全部结果，**无需联系作者**。哪一份 README 符合要求？",
            "en": "**Exercise 3 (write a README for the Chapter 11 replication package).** Following the Social Science Data Editors standard README template, write a README for the Rust model replication package. It should include: a **data availability statement** (the Zurcher data are publicly available; document the source); a **statement about the computational requirements** (operating system, Python version, required packages with exact version numbers, expected runtime); a **description of the programs and code**; and a **complete list of tables and figures** with the script that produces each one. The README should be detailed enough that a researcher who has never seen the code could set up the environment, obtain the data, and reproduce all results **without contacting the authors**. Which README meets the requirement?"
          },
          [
            [
              "使用当前版本的 README 模板并覆盖适用字段：概述、数据访问或来源与许可及权利、计算环境、可执行代码及说明、复现输出、参考及致谢。把每表或图映射到命令，记录例外及缺失输入。网站模板会演进，固定六节不是实质要求。",
              "Use the current versioned README template and cover its applicable fields: overview, data access/provenance/licensing and rights, computational environment, executable code and instructions, replication outputs, references and acknowledgments. Map every table/figure to its command and record exceptions/missing inputs. The website template evolves; a fixed six-section count is not a substantive requirement.",
              true,
              "使用当前版本的 README 模板并覆盖适用字段：概述、数据访问或来源与许可及权利、计算环境、可执行代码及说明、复现输出、参考及致谢。把每表或图映射到命令，记录例外及缺失输入。网站模板会演进，固定六节不是实质要求。",
              "Use the current versioned README template and cover its applicable fields: overview, data access/provenance/licensing and rights, computational environment, executable code and instructions, replication outputs, references and acknowledgments. Map every table/figure to its command and record exceptions/missing inputs. The website template evolves; a fixed six-section count is not a substantive requirement."
            ],
            [
              "只写一句“运行 `run_all.sh`”作为复现者指引，其余留空",
              "Write just “run `run_all.sh`” as the instructions and leave the rest blank",
              false,
              "这是本章所说的“**合规但无用**”的 README：模板字段填了最少信息。它既没有数据来源与许可，也没有操作系统与精确包版本，更没有表图到脚本的映射，复现者仍然必须联系作者。",
              "This is the chapter’s “**compliant but useless**” README: template fields filled with minimal information. It has no data provenance or license, no OS or exact package versions, and no table/figure-to-script map, so the replicator still has to contact the authors."
            ],
            [
              "写数据描述与针对结果的讨论，但不写计算环境",
              "Describe the data and discuss the results, but omit the computational environment",
              false,
              "计算要求是模板的第三节，本章还专门描述了它“**够具体**”的标准（精确版本、测试过的操作系统、分阶段运行时间）。省略它直接违反“无需联系作者即可搭好环境”的要求。",
              "Computational requirements are the template’s third section, and the chapter spells out what “**specific enough**” means there (exact versions, tested operating systems, stage-by-stage runtimes). Omitting it directly violates the “set up the environment without contacting the authors” requirement."
            ],
            [
              "用 `numpy>=1.20` 这样的版本范围代替精确版本，以便复现者更自由地安装",
              "Use version ranges such as `numpy>=1.20` instead of exact versions, to give the replicator more installation freedom",
              false,
              "本章把版本范围直接称作**一种复现风险**：六个月后安装的包可能是行为不同的另一个版本。练习要求也正是“带**精确版本号**的所需包”。",
              "The chapter calls a version range **a reproducibility risk**: a package installed six months later may be a different version with different behavior. The exercise itself asks for required packages **with exact version numbers**."
            ]
          ]
        ],
        [
          "q",
          {
            "zh": "**练习 4（识别一篇已发表结构论文中的复现缺口）。** 选一篇在经济学或金融学期刊上已发表、且有公开复现包的结构估计论文。下载该复现包，尝试复现一个主要表格或图形。记录：(a) README 是否足以在无额外协助下搭好环境；(b) 数据能否按文档取得；(c) 代码能否不加修改地运行；(d) 输出是否与已发表结果相符；(e) 提供了哪些数值文档（容差、收敛准则、起始值、迭代次数）。对你发现的每一个缺口，说明研究者**本应记录什么**才能补上它。如果无法完整复现，就记录到你能做到的哪一步，并说明在哪里停下以及为什么。下面哪种做法符合本章标准？",
            "en": "**Exercise 4 (identify reproducibility gaps in a published structural paper).** Choose a published structural estimation paper in an economics or finance journal that has a public replication package. Download the package and attempt to reproduce one main table or figure. Document: (a) whether the README is sufficient to set up the environment without additional assistance; (b) whether the data can be obtained as documented; (c) whether the code runs without modification; (d) whether the output matches the published result; and (e) what numerical documentation is provided (tolerances, convergence criteria, starting values, iteration counts). For each gap you find, state **what the researcher would have needed to document** to close it. If full replication is not feasible, document as far as you can and note where you stopped and why. Which approach meets the chapter’s standard?"
          },
          [
            [
              "**逐项**记录 (a)–(e) 五项，并为每个缺口写出“本应记录什么”：例如 (a) 若 README 只写 `Python 3`，缺口是精确版本与测试过的操作系统；(b) 若数据下载链接失效，缺口是归档的原始数据或带 SHA-256 存储哈希的下载脚本；(c) 若代码需要手改路径，缺口是让脚本只从配置或命令行读取路径；(d) 若输出不符，缺口是收敛日志、容差与种子；(e) 若没有任何数值文档，缺口是内层/外层容差、起始值与重启动设置、迭代次数、解处 Bellman 残差与梯度范数、Hessian 特征值、模拟次数与种子；**若无法完整复现，记录到停下的一步并说明原因**",
              "Document **all five** items (a)–(e) and, for each gap, state **what should have been documented**: e.g. (a) if the README says only `Python 3`, the gap is exact versions and tested operating systems; (b) if a data link is dead, the gap is archived raw data or a download script with a stored SHA-256 hash; (c) if the code needs hand-edited paths, the gap is reading paths only from configuration or command-line arguments; (d) if output does not match, the gap is the convergence log, tolerances, and seeds; (e) if there is no numerical documentation, the gap is inner/outer tolerances, starting values and restart settings, iteration counts, the Bellman residual and gradient norm at the solution, the Hessian eigenvalues, and the number of simulation draws with its seed; **if full replication is impossible, record how far you got and why you stopped**",
              true,
              "**完整解答。** 这项练习其实是把本章的诊断工具反过来用在一篇别人的论文上，因此每一项缺口都能对应到本章的一条要求。(a) 对应第 8 节“计算要求要具体到无需联系作者”：缺精确版本、测试过的操作系统或分阶段运行时间，都会让复现者在环境上卡住。(b) 对应第 3 节的三类数据：公开数据缺下载脚本与存储哈希、许可数据缺申请流程记录、NDA 数据缺验证路径与披露。(c) 对应第 2 节的设计规则：硬编码绝对路径、按约定从工作目录读取、写到运行时决定的位置，都会让脚本无法被整合进构建系统，应当被重构。(d) 对应第 7 节的清单与哈希：输出不符时，先比对自己的收敛诊断与论文/包中的日志，再查提交历史中可能解释差异的变更。(e) 对应第 5 节的完整数值命题清单：内层方法/收敛准则/容差/最大迭代与是否由容差收敛、解处 Bellman 残差 $r_{\\text{inner}}=\\sup_x|TV^*(x)-V^*(x)|$、外层方法/梯度容差/函数容差/重启动次数与起始值/解处梯度范数与 Hessian 特征值/迭代次数、以及模拟的 $S$ 与种子。**“本应记录什么”这一步不能省**：本章的立场是这些失败是文档的失败、不是诚实的失败，所以练习的产出应当是一份可操作的补全清单，而不是对原作者的评判。若因数据访问等原因无法完整复现，记录停在何处与原因，本身就是对 (b) 如实报告的一部分。",
              "**Worked solution.** This exercise uses the chapter’s diagnostic tools in reverse, on someone else’s paper, so every gap maps onto a requirement of this chapter. (a) corresponds to Section 8’s “computational requirements must be specific enough that no author contact is needed”: missing exact versions, tested operating systems, or stage-by-stage runtimes will stall a replicator at the environment step. (b) corresponds to the three data categories of Section 3: public data missing a download script and stored hash, licensed data missing the application-process record, NDA data missing a verification path and disclosure. (c) corresponds to the design rule of Section 2: hardcoded absolute paths, reading from the working directory by convention, or writing to runtime-determined locations make a script impossible to integrate into a build system and it should be refactored. (d) corresponds to the manifest and hashes of Section 7: when output does not match, first compare your own convergence diagnostics against the log in the paper/package, then search the commit history for changes that might explain the discrepancy. (e) corresponds to the full numerical-claim list of Section 5: inner method/convergence criterion/tolerance/max iterations and whether convergence was by tolerance, the Bellman residual at the solution $r_{\\text{inner}}=\\sup_x|TV^*(x)-V^*(x)|$, outer method/gradient tolerance/function tolerance/number of restarts and starting values/gradient norm and Hessian eigenvalues at the solution/iteration count, and the simulation draws $S$ with its seed. **The “what should have been documented” step is not optional**: the chapter’s position is that these are failures of documentation, not of honesty, so the exercise’s output should be an actionable completion list rather than a judgment of the original authors. If full replication is impossible because of data access or similar, recording where you stopped and why is itself part of reporting (b) honestly."
            ],
            [
              "只报告一句“我复现失败了”",
              "Report only that “my replication failed”",
              false,
              "这丢掉了练习要求的全部诊断信息。本章要求的正是把失败**定位到链上的某一环**：数据、模型实现、数值设定，还是环境与文档——并说明补上它需要记录什么。",
              "That discards all the diagnostic information the exercise asks for. What the chapter requires is to **locate the failure on the chain** — data, model implementation, numerical settings, or environment and documentation — and to say what record would close it."
            ],
            [
              "只检查代码能否运行，不把输出与已发表结果比对",
              "Check only that the code runs, without comparing output to the published result",
              false,
              "这样会漏掉练习的第 (d) 项，而这一项恰恰是清单里输出哈希校验要回答的问题：代码跑通不等于输出了**正确**的表格或图形。本章的“输出可复现”包含输出与已发表结果相符。",
              "That skips item (d), which is exactly the question the manifest’s output-hash check answers: code that runs is not code that produced the **correct** table or figure. The chapter’s “output is regenerable” includes matching the published result."
            ],
            [
              "写邮件询问原作者，收到回复后就认为该复现包合格",
              "Email the original authors and, once they reply, treat the package as adequate",
              false,
              "本章的标准是复现者**无需联系作者**即可搭好环境、取得数据并复现结果（这正是练习 3 与 README“计算要求”一节的要求）。作者协助下的运行恰恰说明文档存在缺口，应当作为一项缺口被记录下来。",
              "The chapter’s standard is that a replicator can set up the environment, obtain the data, and reproduce the results **without contacting the authors** (exactly the requirement of Exercise 3 and the README’s computational-requirements section). A run that needed author help is itself a documentation gap and should be recorded as one."
            ]
          ]
        ],
        [
          "p",
          {
            "zh": "**注释。** 本章末尾的参考文献与资源，按主题排列如下。",
            "en": "**Notes.** The references and resources closing this chapter, arranged by topic."
          }
        ],
        [
          "ul",
          [
            {
              "zh": "**AEA 数据与代码可得性政策**于 **2019 年**通过并定期修订，是经济学中复现要求的主要制度性参照。现行政策与配套的作者指引维护在 `https://www.aeaweb.org/journals/data/data-code-policy`。**Social Science Data Editors**——一个为多家期刊提供数据可得性要求建议的团体——维护标准 README 模板与配套指引，位于 `https://social-science-data-editors.github.io/template_README/`。",
              "en": "The **AEA Data and Code Availability Policy**, adopted in **2019** and revised periodically, is the primary institutional reference for replication requirements in economics. The current policy and the associated guidance for authors are maintained at `https://www.aeaweb.org/journals/data/data-code-policy`. The **Social Science Data Editors**, a group that advises multiple journals on data availability requirements, maintain the standard README template and associated guidance at `https://social-science-data-editors.github.io/template_README/`."
            },
            {
              "zh": "**Gentzkow 与 Shapiro，`Code and Data for the Social Sciences: A Practitioner's Guide`（2014）**，仍然是实证经济学项目组织最实用的参考。它写于当前这一波期刊复现要求之前，但与之**完全一致**；它在研究者实际工作的语境中覆盖了文件组织、版本控制、自动化与文档。该指南见 `https://web.stanford.edu/~gentzkow/research/CodeAndData.pdf`。",
              "en": "**Gentzkow and Shapiro’s `Code and Data for the Social Sciences: A Practitioner's Guide` (2014)** remains the most practical reference for project organization in empirical economics. Written before the current wave of journal replication requirements but **entirely consistent** with them, it covers file organization, version control, automation, and documentation in the context researchers work in. The guide is available at `https://web.stanford.edu/~gentzkow/research/CodeAndData.pdf`."
            },
            {
              "zh": "**Wilson 等（2017），`Good Enough Practices in Scientific Computing`**，发表于 *PLOS Computational Biology*，从科学计算的角度对同样的实践给出了**不依赖具体研究领域**的处理。它比面向非专业软件开发者的 Gentzkow–Shapiro 指南**更为保守**，是理解底层原理的有用参考。",
              "en": "**Wilson et al. (2017), `Good Enough Practices in Scientific Computing`**, published in *PLOS Computational Biology*, provides a **research-domain-agnostic** treatment of the same practices from a scientific computing perspective. It is **more conservative** than the Gentzkow–Shapiro guide, which aims at researchers who are not professional software developers, and is a useful reference for the underlying principles."
            },
            {
              "zh": "**Sandve 等（2013），`Ten Simple Rules for Reproducible Computational Research`**，发表于 *PLOS Computational Biology*，是对基本原则的一份简短且被广泛引用的陈述。其中**第 1 条**（追踪每个结果是怎样产生的）、**第 4 条**（对所有自制脚本做版本控制）与**第 6 条**（记录随机种子）直接关系到结构估计实践。",
              "en": "**Sandve et al. (2013), `Ten Simple Rules for Reproducible Computational Research`**, published in *PLOS Computational Biology*, is a brief and widely cited statement of the basic principles. **Rule 1** (track how every result was produced), **Rule 4** (version control all custom scripts), and **Rule 6** (record random seeds) are directly relevant to structural estimation practice."
            },
            {
              "zh": "数值复现需要软件、后端或编译器版本、相关硬件及声明比较容差。旧的 Heroux 等（2021）标题未能核实，现撤回，不提供虚构替代来源。",
              "en": "Numerical reproducibility requires software/backend/compiler versions, relevant hardware and declared comparison tolerances. The previously named Heroux et al. (2021) title could not be verified and is withdrawn; no invented replacement source is supplied."
            },
            {
              "zh": "**构建系统方面**：GNU Make 文档（`https://www.gnu.org/software/make/`）全面但艰深；Askren 与 Gentzkow 面向经济学家的 Make 指南提供了实用的入门。Snakemake 文档（`https://snakemake.readthedocs.io`）组织良好，并包含面向科学工作流用例的教程。DVC 文档（`https://dvc.org/doc`）覆盖数据版本化与代码版本化。",
              "en": "**For build systems:** the GNU Make documentation (`https://www.gnu.org/software/make/`) is comprehensive but dense; Askren and Gentzkow’s guide to Make for economists provides a practical introduction. The Snakemake documentation (`https://snakemake.readthedocs.io`) is well-organized and includes tutorials for scientific workflow use cases. The DVC documentation (`https://dvc.org/doc`) covers data versioning alongside code versioning."
            }
          ]
        ],
        [
          "co",
          "extra",
          {
            "zh": "已检查的 Sandve 论文支持追踪输出、定制脚本版本控制及记录随机种子。本项目还记录版本、后端、硬件与实际耗时。须区分这些操作记录与未验证书目归属，并使用当前期刊及模板指引了解提交要求。",
            "en": "The checked Sandve paper supports tracing outputs, versioning custom scripts and recording random seeds. The project also records versions, backends, hardware and actual runtime. Distinguish those operational records from unverified bibliographic attributions, and use the live journal/template guidance for submission requirements."
          }
        ],
        [
          "q",
          {
            "en": "**Textbook Exercise 24.5: achieved residual versus the iteration cap.** Consider $TV=r+\\beta PV$, with $P=\\begin{pmatrix}0.80&0.20\\\\0.10&0.90\\end{pmatrix}$, $r=\\begin{pmatrix}1.00\\\\2.00\\end{pmatrix}$ and $\\beta=0.95$. (a) Compute $V^\\dagger=(I-\\beta P)^{-1}r$. (b) Starting from $V_0=0$, request tolerance $10^{-10}$ with cap $100$ and report iterations, termination reason, achieved residual, error against $V^\\dagger$ and bound $\\frac{r_{\\mathrm{inner}}}{1-\\beta}$. (c) Tighten the request to $10^{-12}$ with the same cap: explain whether the returned value changes. (d) Request $10^{-8}$ with cap $5000$ and report the achieved diagnostics. (e) Compare zero and a random start drawn with seed $20262701$: after $20$ steps, compare $\\frac{\\|V_k-V_k'\\|_\\infty}{\\|V_0-V_0'\\|_\\infty}$ with $\\beta^{20}$. Which statement describes the retained calculation?",
            "zh": "**教材习题 27.5：实际残差与迭代上限。** 考虑 $TV=r+\\beta PV$，其中 $P=\\begin{pmatrix}0.80&0.20\\\\0.10&0.90\\end{pmatrix}$、$r=\\begin{pmatrix}1.00\\\\2.00\\end{pmatrix}$、$\\beta=0.95$。(a) 计算 $V^\\dagger=(I-\\beta P)^{-1}r$。(b) 从 $V_0=0$ 出发，请求容差 $10^{-10}$、迭代上限 $100$，报告迭代次数、停止原因、实际残差、相对 $V^\\dagger$ 的误差与界 $\\frac{r_{\\mathrm{inner}}}{1-\\beta}$。(c) 在相同上限下将请求收紧至 $10^{-12}$，解释返回值是否改变。(d) 以容差 $10^{-8}$、上限 $5000$ 运行并报告实际诊断。(e) 比较零初值与种子 $20262701$ 抽取的随机初值，在 $20$ 步后将 $\\frac{\\|V_k-V_k'\\|_\\infty}{\\|V_0-V_0'\\|_\\infty}$ 与 $\\beta^{20}$ 比较。下列哪项符合保留的计算结果？"
          },
          [
            [
              "应报告实际残差和停止原因；请求容差更小不保证达到更高精度。",
              "Report the achieved residual and termination reason; a tighter request need not achieve greater accuracy.",
              true,
              "(a) 精确线性求解给出 $V^\\dagger=(31.3433,34.3284)$。\n\n(b) 请求 $10^{-10}$ 的运行在第 $100$ 次迭代达到上限而停止。实际残差为 $0.0098675$，实际误差为 $0.197351$，界 $\\frac{r_{\\mathrm{inner}}}{1-\\beta}$ 为 $0.197351$；本例中界与实际误差几乎相同。\n\n(c) 相同上限下请求 $10^{-12}$，运行仍在 $100$ 次后返回完全相同的价值、残差与误差。记录应报告实际残差和停止原因。若求解因达到上限而结束，更小的请求容差不会改善结果。\n\n(d) 容差为 $10^{-8}$、上限为 $5000$ 时，迭代在第 $371$ 次因达到容差而停止。残差为 $9.0637\\times10^{-9}$，误差为 $1.81274\\times10^{-7}$，界为 $1.81274\\times10^{-7}$。\n\n(e) 种子 $20262701$ 对应的两个初值，上确界范数距离为 $1.4064$。第 $20$ 步距离比率为 $0.09744$，低于 $\\beta^{20}=0.35849$。这二十步中，相对于各步贴现界的最大比率为 $0.7163$。这是保留的精确模型计算：随机种子选择初始函数，价值迭代本身是确定性的。程序与完整精度记录为 `code/textbook/fallbacks/exercise_27_5.py` 和 `results/exercises/exercise_27_5.json`。",
              "(a) The exact linear solve gives $V^\\dagger=(31.3433,34.3284)$.\n\n(b) The requested $10^{-10}$ run ends at the cap of $100$ iterations. Its achieved residual is $0.0098675$, the actual error is $0.197351$, and the bound $\\frac{r_{\\mathrm{inner}}}{1-\\beta}$ is $0.197351$; the bound is essentially the actual error here.\n\n(c) Requesting $10^{-12}$ with the same cap returns the identical value, residual and error after $100$ iterations. The record should report achieved residual and termination reason. A smaller requested tolerance cannot improve a solve that ends at the iteration cap.\n\n(d) With tolerance $10^{-8}$ and cap $5000$, iteration stops on tolerance after $371$ updates. Residual is $9.0637\\times10^{-9}$, error is $1.81274\\times10^{-7}$, and the bound is $1.81274\\times10^{-7}$.\n\n(e) The seed-$20262701$ starts have initial sup-norm distance $1.4064$. At step $20$, their distance ratio is $0.09744$, below $\\beta^{20}=0.35849$. The maximum ratio relative to the step-specific discount bound is $0.7163$ over those twenty steps. This is a retained exact-model calculation: the random seed selects the starting function, while value iteration is deterministic. The script and full-precision record are `code/textbook/fallbacks/exercise_27_5.py` and `results/exercises/exercise_27_5.json`."
            ],
            [
              "请求容差由十的负十次方降到负十二次方，已证明价值误差相应下降。",
              "Reducing the requested tolerance from ten to the minus ten to minus twelve proves a corresponding fall in value error.",
              false,
              "(a) 精确线性求解给出 $V^\\dagger=(31.3433,34.3284)$。\n\n(b) 请求 $10^{-10}$ 的运行在第 $100$ 次迭代达到上限而停止。实际残差为 $0.0098675$，实际误差为 $0.197351$，界 $\\frac{r_{\\mathrm{inner}}}{1-\\beta}$ 为 $0.197351$；本例中界与实际误差几乎相同。\n\n(c) 相同上限下请求 $10^{-12}$，运行仍在 $100$ 次后返回完全相同的价值、残差与误差。记录应报告实际残差和停止原因。若求解因达到上限而结束，更小的请求容差不会改善结果。\n\n(d) 容差为 $10^{-8}$、上限为 $5000$ 时，迭代在第 $371$ 次因达到容差而停止。残差为 $9.0637\\times10^{-9}$，误差为 $1.81274\\times10^{-7}$，界为 $1.81274\\times10^{-7}$。\n\n(e) 种子 $20262701$ 对应的两个初值，上确界范数距离为 $1.4064$。第 $20$ 步距离比率为 $0.09744$，低于 $\\beta^{20}=0.35849$。这二十步中，相对于各步贴现界的最大比率为 $0.7163$。这是保留的精确模型计算：随机种子选择初始函数，价值迭代本身是确定性的。程序与完整精度记录为 `code/textbook/fallbacks/exercise_27_5.py` 和 `results/exercises/exercise_27_5.json`。",
              "(a) The exact linear solve gives $V^\\dagger=(31.3433,34.3284)$.\n\n(b) The requested $10^{-10}$ run ends at the cap of $100$ iterations. Its achieved residual is $0.0098675$, the actual error is $0.197351$, and the bound $\\frac{r_{\\mathrm{inner}}}{1-\\beta}$ is $0.197351$; the bound is essentially the actual error here.\n\n(c) Requesting $10^{-12}$ with the same cap returns the identical value, residual and error after $100$ iterations. The record should report achieved residual and termination reason. A smaller requested tolerance cannot improve a solve that ends at the iteration cap.\n\n(d) With tolerance $10^{-8}$ and cap $5000$, iteration stops on tolerance after $371$ updates. Residual is $9.0637\\times10^{-9}$, error is $1.81274\\times10^{-7}$, and the bound is $1.81274\\times10^{-7}$.\n\n(e) The seed-$20262701$ starts have initial sup-norm distance $1.4064$. At step $20$, their distance ratio is $0.09744$, below $\\beta^{20}=0.35849$. The maximum ratio relative to the step-specific discount bound is $0.7163$ over those twenty steps. This is a retained exact-model calculation: the random seed selects the starting function, while value iteration is deterministic. The script and full-precision record are `code/textbook/fallbacks/exercise_27_5.py` and `results/exercises/exercise_27_5.json`."
            ]
          ]
        ]
      ]
    }
  ],
  "tail": [
    [
      "co",
      "takeaway",
      {
        "zh": "复现要求可检查的数据访问、模型方程、算法、数值设置及输出。合成测试、收敛标识、容器固定及哈希各有有限作用，任何一个都不能单独认证实证估计。实际路径及状态应查看例子/图注册表与来源台账；缺失数据的应用仍待完成。2026年10月1日检查的 AEA 政策标识为2026年2月版本，覆盖接受前的实证、模拟及实验研究，并有记录法律/访问限制的例外。README 模板为强烈建议，不是强制；也并非普遍要求合成替代数据。其他期刊应另行检查。",
        "en": "Reproducibility requires checkable data access, model equations, algorithms, numerical settings and outputs. Synthetic tests, convergence flags, container pinning and hashes each have a bounded role; none alone certifies an empirical estimate. Use the example/figure registries and source ledger for actual paths and statuses. Missing-data applications remain pending. The AEA policy checked October 1, 2026 identifies a February 2026 version and covers empirical, simulation and experimental work before acceptance, with documented legal/access exceptions. Its README template is strongly encouraged, not compulsory; synthetic substitutes are not universally required. Check other journals separately."
      }
    ],
    [
      "q",
      {
        "zh": "复现者完成两项校验：原始数据文件的 SHA-256 与存储值**一致**，且产出输出的哈希与 `manifest.json` **一致**。按本章，这意味着什么？",
        "en": "A replicator completes two checks: the raw data file’s SHA-256 **matches** the stored value, and the produced outputs’ hashes **match** the manifest. According to this chapter, what does this mean?"
      },
      [
        [
          "原始及输出哈希匹配认证的是这些文件的内容一致，不是模型有效性，也不证明输出使用了所记输入。输入哈希不同而输出相同，需要检查依赖、内容及元数据，不能据此认定稳健性。",
          "Matching raw/output hashes verifies identity of those files, not model validity or that the outputs consumed the recorded inputs. Different input hashes with equal outputs need a dependency/content/metadata audit; this alone is not evidence of robustness.",
          true,
          "原始及输出哈希匹配认证的是这些文件的内容一致，不是模型有效性，也不证明输出使用了所记输入。输入哈希不同而输出相同，需要检查依赖、内容及元数据，不能据此认定稳健性。",
          "Matching raw/output hashes verifies identity of those files, not model validity or that the outputs consumed the recorded inputs. Different input hashes with equal outputs need a dependency/content/metadata audit; this alone is not evidence of robustness."
        ],
        [
          "数据源一定没有被修订过",
          "The data source certainly was not revised",
          false,
          "原始数据哈希一致**确实**说明取得的数据与存储版本相同，但那是因为原始数据这一环通过了；而“输出哈希一致”本身**不能**排除数据源被修订——本章正是把这种情况单独讨论。此外“一定”是过强的断言。",
          "A matching raw-data hash **does** show that the retrieved data equals the stored version — that is the raw-data link passing. But matching output hashes alone **cannot** rule out a revised source; the chapter treats exactly that case separately. And “certainly” is too strong."
        ],
        [
          "只要输出哈希一致，就足以证明使用了正确的数据",
          "Matching output hashes alone suffice to prove the correct data were used",
          false,
          "输出哈希只证明**产出**相同，不证明**输入**相同。这正是需要两项校验而不是一项的原因：本章明确构造了“输出一致但原始数据不一致”的情形，并说那意味着复现是在使用不同数据的情况下成功的。",
          "Output hashes prove only that the **outputs** agree, not the **inputs**. That is why two checks are needed rather than one: the chapter explicitly constructs the “outputs match but raw data do not” case and says it means the replication succeeded while using different data."
        ],
        [
          "只要 README 写得完整，哈希校验就可以省略",
          "Hashes are dispensable as long as the README is complete",
          false,
          "README 与哈希回答的是不同问题：README 说明**如何**复现（环境、数据、入口点、表图到脚本的映射），哈希证明**这次**复现产出的是同一批文件。本章把清单校验列为投稿前**最后一步**，并称哈希不匹配是复现性警告。",
          "The README and the hashes answer different questions: the README says **how** to reproduce (environment, data, entry point, table/figure-to-script map), while hashes prove that **this** run produced the same files. The chapter puts the manifest check as the **last step** before submission and calls a hash mismatch a reproducibility warning."
        ]
      ]
    ]
  ]
};
