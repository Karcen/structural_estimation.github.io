/* Authored resource descriptions; chapter links come from SE_REPRO. */
window.SE_RESOURCES = {
  title: {en: 'Python, proofs, and learning resources', zh: 'Python、证明与学习资源'},
  intro: {
    en: 'Open a chapter notebook to rerun its worked example. Follow the accompanying Python source, inputs, and outputs to inspect the calculation.',
    zh: '打开章节笔记本即可重新运行例题。配套链接列出 Python 源码、输入与输出，便于核对计算过程。'
  },
  chapters: {en: 'Python by chapter', zh: '逐章 Python 与笔记本'},
  proofs: {en: 'Formal proofs', zh: '形式化证明'},
  proofIntro: {
    en: 'The Lean project proves finite-state dynamic-logit Bellman contraction, fixed-point existence and uniqueness, value-iteration convergence, and residual error bounds. The theorem map states the assumptions and corresponding textbook results.',
    zh: 'Lean 项目证明有限状态动态 Logit 模型的 Bellman 压缩性、固定点的存在与唯一性、值迭代收敛性及残差误差界。定理对应表列出所用假设与教材中的相应结果。'
  },
  reproduce: {en: 'Run and rebuild the project', zh: '运行与重建项目'},
  runIntro: {
    en: 'Run these commands from the project root. The README gives the environment requirements and the separate commands for rebuilding the book and checking Lean proofs.',
    zh: '以下命令在项目根目录运行。README 说明环境要求，并列出重建教材与检查 Lean 证明的独立命令。'
  },
  runCommands: 'PYTHON=python3.12 sh scripts/setup_env.sh\n.venv/bin/python scripts/reproduce.py',
  proofCommands: 'sh scripts/setup_lean.sh\nsh scripts/check_lean.sh',
  proofLinks: [
    {href: '../formal/StructuralEstimation/LogSumExp.lean', label: {en: 'Log-sum-exp identities and bounds', zh: 'Log-sum-exp 恒等式与界'}},
    {href: '../formal/StructuralEstimation/Bellman.lean', label: {en: 'Finite-state Bellman operator', zh: '有限状态 Bellman 算子'}},
    {href: '../formal/StructuralEstimation/Certificates.lean', label: {en: 'Fixed-point error certificates', zh: '固定点误差证书'}},
    {href: '../formal/StructuralEstimation/BellmanCertificates.lean', label: {en: 'Bellman convergence and stopping bounds', zh: 'Bellman 收敛与停止界'}},
    {href: '../formal/theorems.json', label: {en: 'Assumptions and textbook theorem map', zh: '假设与教材定理对应表'}}
  ],
  projectLinks: [
    {href: {en: '../README.md', zh: '../README_ZH.md'}, label: {en: 'Setup and reproduction instructions', zh: '环境配置与复现说明'}},
    {href: '../companion/repository_index.json', label: {en: 'Chapter-to-code repository index', zh: '章节与代码索引'}},
    {href: '#/appendix/workflow-tools', label: {en: 'Make, Snakemake, and DVC examples (Appendix C)', zh: 'Make、Snakemake 与 DVC 示例（附录 C）'}},
    {href: '../environment/requirements-validated.txt', label: {en: 'Validated Python dependencies', zh: '已验证的 Python 依赖版本'}}
  ]
};
