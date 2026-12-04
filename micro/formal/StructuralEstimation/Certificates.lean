/-
Formal numerical certificates accompanying Structural Estimation in Microeconomics.
Project attribution and redistribution conditions are recorded in the repository README.
-/
module

public import Mathlib.Analysis.Normed.Group.Constructions
public import Mathlib.Topology.MetricSpace.Contracting

import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-!
# Residual and iteration certificates for contractions

These results formalize the rearrangement used in Chapter 10's residual bound and Appendix B.
A fixed point is an explicit hypothesis here. Its existence for the finite-state Bellman map is
proved in the companion Bellman module, rather than assumed as an economic conclusion.

The ambient normed additive group need not be complete for these conditional estimates.
-/

public section

namespace StructuralEstimation

variable {E : Type*} [NormedAddCommGroup E]
variable {T : E → E} {β : ℝ}

/-- The triangle inequality and the contraction yield the residual bound before division. -/
theorem contraction_residual_scaled
    (hcontract : ∀ x y, ‖T x - T y‖ ≤ β * ‖x - y‖)
    {xStar : E} (hfixed : T xStar = xStar) (x : E) :
    (1 - β) * ‖x - xStar‖ ≤ ‖x - T x‖ := by
  have hstep : ‖x - xStar‖ ≤ ‖x - T x‖ + β * ‖x - xStar‖ := by
    calc
      ‖x - xStar‖ ≤ ‖x - T x‖ + ‖T x - xStar‖ := by
        simpa only [dist_eq_norm] using dist_triangle x (T x) xStar
      _ = ‖x - T x‖ + ‖T x - T xStar‖ := by rw [hfixed]
      _ ≤ ‖x - T x‖ + β * ‖x - xStar‖ :=
        add_le_add le_rfl (hcontract x xStar)
  nlinarith

/-- A residual divided by one minus the contraction modulus bounds fixed-point error. -/
theorem contraction_residual_bound (hβ : 0 ≤ β ∧ β < 1)
    (hcontract : ∀ x y, ‖T x - T y‖ ≤ β * ‖x - y‖)
    {xStar : E} (hfixed : T xStar = xStar) (x : E) :
    ‖x - xStar‖ ≤ ‖x - T x‖ / (1 - β) := by
  have hpositive : 0 < 1 - β := sub_pos.mpr hβ.2
  apply (le_div_iff₀ hpositive).mpr
  have hscaled := contraction_residual_scaled hcontract hfixed x
  nlinarith

/-- A solver tolerance scaled by one minus beta guarantees the requested solution accuracy. -/
theorem contraction_stopping_certificate (hβ : 0 ≤ β ∧ β < 1)
    (hcontract : ∀ x y, ‖T x - T y‖ ≤ β * ‖x - y‖)
    {xStar : E} (hfixed : T xStar = xStar) (x : E) (ε : ℝ)
    (hresidual : ‖x - T x‖ ≤ (1 - β) * ε) : ‖x - xStar‖ ≤ ε := by
  have hpositive : 0 < 1 - β := sub_pos.mpr hβ.2
  have hscaled := contraction_residual_scaled hcontract hfixed x
  exact (mul_le_mul_iff_of_pos_left hpositive).mp (hscaled.trans hresidual)

/-- Two fixed points of the same contraction coincide. -/
theorem contraction_fixedPoint_unique (hβ : 0 ≤ β ∧ β < 1)
    (hcontract : ∀ x y, ‖T x - T y‖ ≤ β * ‖x - y‖)
    {x y : E} (hx : T x = x) (hy : T y = y) : x = y := by
  have hnorm : ‖x - y‖ ≤ 0 := by
    simpa only [hx, sub_self, norm_zero, zero_div] using
      contraction_residual_bound hβ hcontract hy x
  exact sub_eq_zero.mp (norm_eq_zero.mp (le_antisymm hnorm (norm_nonneg _)))

/-- Each executed contraction step reduces the fixed-point error by at most beta. -/
theorem contraction_iterate_error (hβ : 0 ≤ β ∧ β < 1)
    (hcontract : ∀ x y, ‖T x - T y‖ ≤ β * ‖x - y‖)
    {xStar : E} (hfixed : T xStar = xStar) (x : E) (n : ℕ) :
    ‖T^[n] x - xStar‖ ≤ β ^ n * ‖x - xStar‖ := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [Function.iterate_succ_apply']
    calc
      ‖T (T^[n] x) - xStar‖ = ‖T (T^[n] x) - T xStar‖ := by rw [hfixed]
      _ ≤ β * ‖T^[n] x - xStar‖ := hcontract _ _
      _ ≤ β * (β ^ n * ‖x - xStar‖) := mul_le_mul_of_nonneg_left ih hβ.1
      _ = β ^ (n + 1) * ‖x - xStar‖ := by rw [pow_succ]; ring

end StructuralEstimation
