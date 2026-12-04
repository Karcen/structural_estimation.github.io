/- Formal verification companion to Structural Estimation in Microeconomics. -/
module

public import StructuralEstimation.Bellman
public import StructuralEstimation.Certificates

/-!
# Solver certificates for the finite Bellman operator

These statements connect the actual stochastic-row Bellman map to the generic norm estimates.
The residual is evaluated at the returned value vector, as in Chapter 10, rather than at the
preceding iterate. The contraction and the fixed point used below are proved in `Bellman`.
-/

@[expose] public section

namespace StructuralEstimation.FiniteLogitModel

variable {State Action : Type*} [Fintype State] [Fintype Action] [Nonempty Action]

/-- The Bellman residual at the vector actually returned by a numerical solver. -/
noncomputable def residual (M : FiniteLogitModel State Action) (V : State → ℝ) : ℝ :=
  ‖M.bellman V - V‖

/-- The concrete finite-state version of `prop:ch10-residual-bound`. -/
theorem value_error_le_residual (M : FiniteLogitModel State Action) (V : State → ℝ) :
    ‖V - M.value‖ ≤ M.residual V / (1 - M.discount) := by
  calc
    ‖V - M.value‖ ≤ ‖V - M.bellman V‖ / (1 - M.discount) :=
      StructuralEstimation.contraction_residual_bound
        ⟨M.discount_nonneg, M.discount_lt_one⟩ M.bellman_contraction M.value_is_fixedPoint V
    _ = M.residual V / (1 - M.discount) := by
      rw [residual, norm_sub_rev V (M.bellman V)]

/-- Chapter 10's value-error tolerance follows from the returned vector's residual. -/
theorem stopping_certificate (M : FiniteLogitModel State Action) (V : State → ℝ) (ε : ℝ)
    (hresidual : M.residual V ≤ (1 - M.discount) * ε) : ‖V - M.value‖ ≤ ε := by
  apply StructuralEstimation.contraction_stopping_certificate
    ⟨M.discount_nonneg, M.discount_lt_one⟩ M.bellman_contraction M.value_is_fixedPoint V ε
  simpa only [residual, norm_sub_rev (M.bellman V) V] using hresidual

/-- Value iteration's error decays geometrically from the actual initial error. -/
theorem iterate_error_bound (M : FiniteLogitModel State Action) (V : State → ℝ) (n : ℕ) :
    ‖M.bellman^[n] V - M.value‖ ≤ M.discount ^ n * ‖V - M.value‖ :=
  StructuralEstimation.contraction_iterate_error
    ⟨M.discount_nonneg, M.discount_lt_one⟩ M.bellman_contraction M.value_is_fixedPoint V n

/-- A computable initial residual also provides an a priori iteration-error bound. -/
theorem iterate_error_le_initial_residual (M : FiniteLogitModel State Action)
    (V : State → ℝ) (n : ℕ) :
    ‖M.bellman^[n] V - M.value‖ ≤
      M.residual V * M.discount ^ n / (1 - M.discount) := by
  have hbound := M.bellman_contracting.apriori_dist_iterate_fixedPoint_le V n
  change ‖M.bellman^[n] V - M.value‖ ≤
    ‖V - M.bellman V‖ * M.discount ^ n / (1 - M.discount) at hbound
  calc
    ‖M.bellman^[n] V - M.value‖ ≤
        ‖V - M.bellman V‖ * M.discount ^ n / (1 - M.discount) := hbound
    _ = M.residual V * M.discount ^ n / (1 - M.discount) := by
      rw [residual, norm_sub_rev V (M.bellman V)]

/-- At zero discount, continuation disappears and the value is the current payoff log-sum. -/
theorem value_at_zero_discount (M : FiniteLogitModel State Action)
    (hzero : M.discount = 0) (x : State) :
    M.value x = StructuralEstimation.logSumExp (fun a ↦ M.payoff x a) := by
  have hfixed := congrFun M.value_is_fixedPoint x
  have hchoice : M.choiceValue M.value x = fun a ↦ M.payoff x a := by
    funext a
    simp only [choiceValue, hzero, zero_mul, add_zero]
  calc
    M.value x = M.bellman M.value x := hfixed.symm
    _ = logSumExp (M.choiceValue M.value x) := rfl
    _ = logSumExp (fun a ↦ M.payoff x a) := congrArg logSumExp hchoice

end StructuralEstimation.FiniteLogitModel
