/- Formal verification companion to Structural Estimation in Microeconomics. -/
module

public import Mathlib.Analysis.Normed.Group.Constructions
public import Mathlib.Topology.MetricSpace.Contracting
public import StructuralEstimation.LogSumExp

import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-!
# Finite-state dynamic-logit Bellman equations

The operator is the deterministic log-sum-exp Bellman map in Chapter 10. Transitions are
nonnegative and each state/action row sums to one. The ordinary norm on `State → ℝ` is the
finite-product sup norm, not a Euclidean norm. Flow payoffs are real-valued on finite sets.
The shock-integration identity and empirical validity of the maintained primitives are outside
these statements. The discount range includes zero; the textbook uses the strict subset `(0, 1)`.
-/

@[expose] public section

namespace StructuralEstimation

open scoped BigOperators Topology

/-- Fixed primitives of the finite dynamic-logit model in `prop:ch10-contraction`. -/
structure FiniteLogitModel (State Action : Type*) [Fintype State] [Fintype Action] where
  discount : ℝ
  discount_nonneg : 0 ≤ discount
  discount_lt_one : discount < 1
  payoff : State → Action → ℝ
  transition : State → Action → State → ℝ
  transition_nonneg : ∀ x a y, 0 ≤ transition x a y
  transition_sum : ∀ x a, ∑ y, transition x a y = 1

namespace FiniteLogitModel

variable {State Action : Type*} [Fintype State] [Fintype Action]

/-- The Chapter 10 deterministic action value, with the parameter vector held fixed. -/
noncomputable def choiceValue (M : FiniteLogitModel State Action) (V : State → ℝ)
    (x : State) (a : Action) : ℝ :=
  M.payoff x a + M.discount * ∑ y, M.transition x a y * V y

/-- The finite-state, unit-scale, mean-zero-shock dynamic-logit Bellman map. -/
noncomputable def bellman (M : FiniteLogitModel State Action) (V : State → ℝ) : State → ℝ :=
  fun x ↦ logSumExp (M.choiceValue V x)

/-- A stochastic transition row cannot amplify sup-norm value errors. -/
theorem abs_transition_sum_sub_le (M : FiniteLogitModel State Action)
    (V W : State → ℝ) (x : State) (a : Action) :
    |(∑ y, M.transition x a y * V y) - (∑ y, M.transition x a y * W y)| ≤ ‖V - W‖ := by
  classical
  calc
    |(∑ y, M.transition x a y * V y) - (∑ y, M.transition x a y * W y)|
        = |∑ y, M.transition x a y * (V y - W y)| := by
          simp_rw [mul_sub]
          rw [Finset.sum_sub_distrib]
    _ ≤ ∑ y, |M.transition x a y * (V y - W y)| :=
      Finset.abs_sum_le_sum_abs _ _
    _ = ∑ y, M.transition x a y * |V y - W y| := by
      apply Finset.sum_congr rfl
      intro y _
      rw [abs_mul, abs_of_nonneg (M.transition_nonneg x a y)]
    _ ≤ ∑ y, M.transition x a y * ‖V - W‖ := by
      apply Finset.sum_le_sum
      intro y _
      apply mul_le_mul_of_nonneg_left _ (M.transition_nonneg x a y)
      simpa only [Pi.sub_apply, Real.norm_eq_abs] using norm_le_pi_norm (V - W) y
    _ = ‖V - W‖ := by rw [← Finset.sum_mul, M.transition_sum, one_mul]

/-- Current payoffs cancel; only discounted expected continuation errors remain. -/
theorem abs_choiceValue_sub_le (M : FiniteLogitModel State Action)
    (V W : State → ℝ) (x : State) (a : Action) :
    |M.choiceValue V x a - M.choiceValue W x a| ≤ M.discount * ‖V - W‖ := by
  have hdiff : M.choiceValue V x a - M.choiceValue W x a =
      M.discount * ((∑ y, M.transition x a y * V y) -
        (∑ y, M.transition x a y * W y)) := by
    unfold choiceValue
    ring
  rw [hdiff, abs_mul, abs_of_nonneg M.discount_nonneg]
  exact mul_le_mul_of_nonneg_left (M.abs_transition_sum_sub_le V W x a) M.discount_nonneg

variable [Nonempty Action]

/-- Chapter 10's Bellman contraction, derived from the actual stochastic-row logit operator. -/
theorem bellman_contraction (M : FiniteLogitModel State Action) (V W : State → ℝ) :
    ‖M.bellman V - M.bellman W‖ ≤ M.discount * ‖V - W‖ := by
  apply (pi_norm_le_iff_of_nonneg (mul_nonneg M.discount_nonneg (norm_nonneg _))).2
  intro x
  simpa only [Pi.sub_apply, Real.norm_eq_abs, bellman] using
    abs_logSumExp_sub_le (M.choiceValue V x) (M.choiceValue W x)
      (M.discount * ‖V - W‖) (M.abs_choiceValue_sub_le V W x)

/-- The proved norm inequality gives mathlib's metric contraction hypothesis. -/
theorem bellman_contracting (M : FiniteLogitModel State Action) :
    ContractingWith ⟨M.discount, M.discount_nonneg⟩ M.bellman := by
  refine ⟨?_, LipschitzWith.of_dist_le_mul ?_⟩
  · exact M.discount_lt_one
  · intro V W
    change ‖M.bellman V - M.bellman W‖ ≤ M.discount * ‖V - W‖
    exact M.bellman_contraction V W

/-- The Banach fixed point of the proved Bellman contraction. -/
noncomputable def value (M : FiniteLogitModel State Action) : State → ℝ :=
  M.bellman_contracting.fixedPoint M.bellman

/-- Existence part of `prop:ch10-contraction`: the value vector solves its Bellman equation. -/
theorem value_is_fixedPoint (M : FiniteLogitModel State Action) : M.bellman M.value = M.value :=
  M.bellman_contracting.fixedPoint_isFixedPt

/-- Uniqueness concerns the value vector for fixed primitives, not parameter identification. -/
theorem value_unique (M : FiniteLogitModel State Action) (V : State → ℝ)
    (hV : M.bellman V = V) : V = M.value :=
  M.bellman_contracting.fixedPoint_unique hV

/-- The complete finite-state dynamic-logit Bellman system has exactly one value vector. -/
theorem exists_unique_value (M : FiniteLogitModel State Action) :
    ∃! V : State → ℝ, M.bellman V = V :=
  ⟨M.value, M.value_is_fixedPoint, fun V hV ↦ M.value_unique V hV⟩

/-- Value iteration converges from every initial finite real vector. -/
theorem iterate_tendsto_value (M : FiniteLogitModel State Action) (V : State → ℝ) :
    Filter.Tendsto (fun n : ℕ ↦ M.bellman^[n] V) Filter.atTop (𝓝 M.value) :=
  M.bellman_contracting.tendsto_iterate_fixedPoint V

end FiniteLogitModel

end StructuralEstimation
