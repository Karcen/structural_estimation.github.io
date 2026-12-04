# 微观经济学中的结构估计

*识别、计算与反事实分析*

主编：Ning Zhang  
副主编：Jiacheng Zheng、Xiangcai Meng

[English guide](README.md)

本项目包括研究生教材及配套学习资源，从经济问题出发，连接识别、估计、数值计算与政策反事实分析。全书 24 章，配有数学推导、例题、习题与参考答案，以及 Python 程序和 Notebook。读者需具备微观经济学、基础计量经济学、概率论、微积分、线性代数和初步 Python 编程基础。

## 阅读与学习

- [英文教材 PDF](book/Structural_Estimation_in_Microeconomics.pdf)
- [英文书稿全文阅读器](companion/index.html)，支持中英文导航
- [中英文交互学习课程](interactive_html/index.html)

PDF 和全文阅读器的教材正文为英文，交互课程提供中英文教学内容。两个网站都可在本地离线打开；使用时请保留完整项目目录，以便加载图片、下载 Notebook 并访问程序链接。

第 1—17 章构成微观经济学主线，从出行选择、市场模型延伸到动态决策、企业动态与动态博弈。第 18—21 章是可选的总量方法衔接部分，第 22—24 章介绍微分、替代模型与可复现研究。习题后的答案链接同时标有印刷页码，便于电子阅读和纸质查阅。

## 项目目录

| 目录 | 内容 |
| --- | --- |
| `book/` | 编译后的教材与封面导出文件 |
| `latex/` | 书稿主文件、按章整理的正文、参考文献和可编辑图源 |
| `results/` | 保留的数值结果、表格、导出的图片及运行来源记录 |
| `code/`、`notebooks/` | 模型实现、数值示例和按章整理的 Notebook |
| `data/` | 原始输入、处理后的教学摘录和来源记录 |
| `companion/`、`interactive_html/` | 全文阅读器、双语课程和资源索引 |
| `formal/` | Lean 证明及其与教材结论的对应关系 |
| `environment/` | Python 与浏览器依赖、版本记录及锁定文件 |
| `scripts/`、`tests/`、`editorial/` | 构建工具、测试和内容登记表 |
| `build/` | 生成的日志、验证记录和已执行的 Notebook 副本 |

可编辑资源索引为 `companion/repository_index.yaml`。出版用图登记在 `editorial/figure_registry.csv` 中，每幅图均提供 PDF、PNG 和 SVG 三种格式。

## 编译教材与阅读器

在项目根目录运行以下命令。记录的 Python 环境使用 Python 3.12，经过测试的版本见 `environment/requirements-validated.txt`。编译教材需要 LuaLaTeX、BibTeX、`lettrine` 宏包和 TeX Gyre 字体。

```sh
PYTHON=python3.12 sh scripts/setup_env.sh
.venv/bin/python scripts/sync_companion.py
.venv/bin/python scripts/generate_repository_index.py
sh scripts/build_book.sh
.venv/bin/python scripts/build_revision_companion.py --aux build/book/main.aux
.venv/bin/python scripts/build_course_exercises.py
```

文献使用 natbib、BibTeX 与仓库自带的 `latex/structest-authoryear.bst` 样式：首位作者姓氏在前，年份随后放在括号中，条目按字母排序并采用悬挂缩进。`\citet{Rust1987}` 显示为“Rust (1987)”，`\citep{Rust1987}` 显示为“(Rust, 1987)”。书目记录仍保存在 `latex/backmatter/` 和 `latex/shared/` 中的两份 `.bib` 文件。

PDF 输出到 `book/Structural_Estimation_in_Microeconomics.pdf`。阅读器构建命令从编译后的书稿更新引用编号。课程正文位于 `interactive_html/data/`；同步习题以英文 LaTeX 为源文件，中文译文位于 `interactive_html/content/exercises/`。

重新运行项目所附数值示例和 Notebook，并生成图片、书稿与网页资源：

```sh
.venv/bin/python scripts/reproduce.py
```

完整复现还需要 Poppler 及下述浏览器依赖。书中的证据标签区分历史记录、观测教学摘录、模拟数据和分析示意图。

内文构建后，可按印厂参数重新生成封面：

```sh
.venv/bin/python scripts/build_cover.py --paper-thickness-um 100 --binding-allowance-mm 0 --bleed-mm 3
```

以上参数为暂用值。脚本从当前 PDF 读取页数，按纸张张数计算书脊，输出到 `book/cover/`；若内页不是 155 × 235 mm，会拒绝生成正式尺寸的封面。

## 检查与形式化证明

浏览器检查需要 Node.js 20 或更新版本、[Playwright](https://playwright.dev/docs/library)，以及已安装的 Chrome 或 Chromium。依赖版本锁定在 `environment/package-lock.json`：

```sh
npm ci --prefix environment --ignore-scripts --include=dev
.venv/bin/python scripts/validate_repo.py
```

浏览器不在默认 macOS Chrome 路径时，通过 `CHROME` 指定其可执行文件。验证内容包括 Python 测试、网页内容与数学渲染、习题答案、交互控件、链接及离线加载，结果写入 `build/validation/`。

第 11 章的旗舰 Notebook 核对保留的 999 次重抽样记录、重建汇总结果，并重新估计基准样本和第一次重抽样。其批量运行入口会完整执行 999 次拟合。原始运行的源码快照与哈希记录保存在 `results/provenance/`。

Lean 项目检查了 22 个定理与辅助引理，对应第 10 章有限状态 logit Bellman 算子及附录 B 的相关误差界，覆盖精确实数上的收缩性、固定点存在唯一性、价值迭代收敛、残差界与停止证书。

```sh
sh scripts/setup_lean.sh
sh scripts/check_lean.sh
```

Lean 与 mathlib 均锁定为 4.35.0。工具链自动安装支持 Apple Silicon macOS；其他平台需先安装同版本 Lean，并通过 `STRUCTEST_LEAN_BIN` 指定其 `bin` 目录。`formal/theorems.json` 记录了假设及教材映射。检查命令重建证明库，排除占位证明与自定义公理，并生成 `build/lean/verification.json`。

<a id="whats-new"></a>

## What's New

完整更新说明见 [What's New](WHATS_NEW.md)。

- **结构重组与修订摘要：** 本书已重组为七个部分共 24 章（合并原第 10+13、11+14、12+15 章，并理顺企业动态、动态博弈、一般均衡、状态空间与 DSGE 章节顺序）。全部 24 个章首下沉字母、习题、参考答案、引文和代码链接均已同步。
- **必须修改，已完成：** 习题反馈、交互控件、读数与正文公式全部通过 KaTeX 进行 TeX 渲染。侧栏新增双语入口，可访问逐章 Python、Notebook、Lean 源码、教材阅读器、PDF 与致谢说明。
- **必须修改，已完成：** 第 17 章删除“选择规则误设必然导致估计不一致”的无条件概括，改为按可观测概率和推断目标说明其影响。
- **建议修改，已完成：** 第 19、22、23 章明确 PMMH 所示接受率的对称提议条件、L-BFGS 更新、求导成本、HMC 预算、期望改进及代理误差界的前提。
- 全文阅读器与中英文交互课程已按 24 章结构同步更新，封面 PDF/PNG/SVG 按当前内文重新导出。第 18—21 章继续保留可选桥接定位。

## 验证状态

修订后的 24 章教材由 LuaLaTeX 与 BibTeX 以 155 × 235 mm 排版编译，无未定义引用、无未定义文献引文，也无越界排版（overfull boxes）。全部 Python 测试（`pytest tests/python/`）、网站内容与浏览器自动化检查（`interactive_html/tools/` 与 `companion/check.mjs`）以及 Lean 4 形式化证明（`formal/`）均已针对当前文件完成验证。

## 待处理问题

- **公开分发前必须解决：**确认 Rust 摘录、原始讲义与引文权限、书稿和代码许可、编辑同意及目标出版社的披露要求。当前无出版社标识的封面已不涉及标识授权。
- **印刷前建议解决：**由印厂确认纸厚、装订余量和出血。40.7 mm 书脊暂按 407 张纸、100 μm 单张纸厚、零余量及 3 mm 出血计算；ISBN 与条码仍待提供。

## 来源与许可

Rust 教学资料保留了 Fedor Iskhakov、Bertel Schjerning 和 John Rust 的署名，来源为 2021 年 8 月的 [MATLAB Zurcher 课程代码](https://github.com/bschjerning/dp_ucph/tree/main/2_dynamic_discrete_choice/zurcher_matlab)。数据记录与书末署名及许可说明记载各项材料的具体来源。

本版本为课程草稿。书稿与代码的再分发条款、原始讲义、Partridge 引文及 Rust 摘录的使用许可仍待确认。[美联储理事会自身资料](https://www.federalreserve.gov/disclaimer.htm)默认属于公有领域，另有说明的除外；发行时仍须保留 SCF 来源并核对具体例外。随原材料附带的许可保留其规定的适用范围与条件。
