/- Formal verification companion to Structural Estimation in Microeconomics. -/
module

public import Mathlib.Analysis.SpecialFunctions.Log.Basic

import Mathlib.Tactic.Linarith

/-!
# Finite log-sum-exp bounds

These lemmas formalize the monotonicity and common-shift argument used in the proof of
`prop:ch10-contraction`. The nonempty action set makes the exponential sum strictly positive.
The extreme-value expectation identity is not assumed or formalized here.
-/

public section

namespace StructuralEstimation

open scoped BigOperators

variable {Action : Type*} [Fintype Action]

/-- The deterministic, unit-scale finite log-sum-exp map. -/
@[expose] noncomputable def logSumExp (v : Action → ℝ) : ℝ :=
  Real.log (∑ a, Real.exp (v a))

variable [Nonempty Action]

/-- A nonempty finite sum of positive exponential terms is positive. -/
theorem exp_sum_pos (v : Action → ℝ) : 0 < ∑ a, Real.exp (v a) := by
  classical
  let a₀ : Action := Classical.arbitrary Action
  have hle : Real.exp (v a₀) ≤ ∑ a, Real.exp (v a) :=
    Finset.single_le_sum (fun a _ ↦ (Real.exp_pos (v a)).le) (Finset.mem_univ a₀)
  exact lt_of_lt_of_le (Real.exp_pos (v a₀)) hle

/-- Increasing every component cannot decrease finite log-sum-exp. -/
theorem logSumExp_mono (v w : Action → ℝ) (h : ∀ a, v a ≤ w a) :
    logSumExp v ≤ logSumExp w := by
  apply Real.log_le_log (exp_sum_pos v)
  apply Finset.sum_le_sum
  intro a _
  exact Real.exp_le_exp.mpr (h a)

/-- Adding a common constant translates log-sum-exp by exactly that constant. -/
theorem logSumExp_add_const (v : Action → ℝ) (c : ℝ) :
    logSumExp (fun a ↦ v a + c) = logSumExp v + c := by
  classical
  have hsum : (∑ a, Real.exp (v a + c)) = (∑ a, Real.exp (v a)) * Real.exp c := by
    simp_rw [Real.exp_add]
    exact (Finset.sum_mul Finset.univ (fun a ↦ Real.exp (v a)) (Real.exp c)).symm
  unfold logSumExp
  rw [hsum, Real.log_mul (exp_sum_pos v).ne' (Real.exp_ne_zero c), Real.log_exp]

/-- A componentwise error bound also bounds the error in log-sum-exp. -/
theorem abs_logSumExp_sub_le (v w : Action → ℝ) (c : ℝ)
    (h : ∀ a, |v a - w a| ≤ c) : |logSumExp v - logSumExp w| ≤ c := by
  have hvw : logSumExp v ≤ logSumExp w + c := by
    calc
      logSumExp v ≤ logSumExp (fun a ↦ w a + c) := by
        apply logSumExp_mono
        intro a
        have ha := abs_le.mp (h a)
        linarith
      _ = logSumExp w + c := logSumExp_add_const w c
  have hwv : logSumExp w ≤ logSumExp v + c := by
    calc
      logSumExp w ≤ logSumExp (fun a ↦ v a + c) := by
        apply logSumExp_mono
        intro a
        have ha := abs_le.mp (h a)
        linarith
      _ = logSumExp v + c := logSumExp_add_const v c
  exact abs_le.mpr ⟨by linarith, by linarith⟩

end StructuralEstimation
