#!/usr/bin/env python3
"""Audit of the retained Chapter 14 replacement-probability and cost tables.

The script reads the retained teaching outputs under results/ch14 and
re-derives the quantities used in Exercise 14.8.  It performs no new
simulation and needs no random seed.
"""
import csv
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DATA = ROOT / "results" / "ch14"
RECORDED_RC = 9.755719  # recorded nested-fixed-point checkpoint in Chapter 14


def read_rows(name):
    with (DATA / name).open() as handle:
        return list(csv.DictReader(handle))


probability_rows = read_rows("rust_replacement_probability.csv")
fitted = [float(row["fitted"]) for row in probability_rows]
observations = [float(row["observations"]) for row in probability_rows]
empirical = [float(row["empirical"]) if row["empirical"] else None
             for row in probability_rows]

total_observations = int(sum(observations))
empirical_weighted = (sum(o * e for o, e in zip(observations, empirical) if e is not None)
                      / total_observations)
fitted_weighted = sum(o * f for o, f in zip(observations, fitted)) / total_observations
zero_frequency = sum(1 for e in empirical if e == 0.0)
unvisited = sum(1 for e in empirical if e is None)
sparse_states = sum(1 for o in observations if o < 5.0)
sparse_observations = int(sum(o for o in observations if o < 5.0))

p0 = fitted[0]
rc_from_log_odds = -math.log(p0 / (1.0 - p0))

cost_rows = read_rows("rust_counterfactual_rc.csv")
multiplier = [float(row["cost_multiplier"]) for row in cost_rows]
replacement_rate = [float(row["replacement_rate"]) for row in cost_rows]
mean_mileage = [float(row["mean_mileage"]) for row in cost_rows]
base = min(range(len(multiplier)), key=lambda i: abs(multiplier[i] - 1.0))

scenarios = {}
for target in (0.75, 0.90):
    i = min(range(len(multiplier)), key=lambda j: abs(multiplier[j] - target))
    scenarios[f"{multiplier[i]:.2f}"] = dict(
        replacement_rate=replacement_rate[i],
        replacement_rate_ratio=replacement_rate[i] / replacement_rate[base],
        log_replacement_rate_change=math.log(replacement_rate[i] / replacement_rate[base]),
        mean_mileage=mean_mileage[i],
        mileage_change=mean_mileage[i] - mean_mileage[base],
    )
i90 = min(range(len(multiplier)), key=lambda j: abs(multiplier[j] - 0.90))
elasticity = ((math.log(replacement_rate[base]) - math.log(replacement_rate[i90]))
              / (math.log(multiplier[base]) - math.log(multiplier[i90])))

result = dict(
    exercise="14.8",
    source="retained results/ch14 tables; no simulation",
    state0=dict(fitted_probability=p0,
                empirical_frequency=empirical[0],
                observations=int(observations[0]),
                replacement_cost_from_log_odds=rc_from_log_odds,
                recorded_replacement_cost=RECORDED_RC,
                absolute_difference=abs(rc_from_log_odds - RECORDED_RC)),
    support=dict(total_observations=total_observations,
                 empirical_replacement_rate=empirical_weighted,
                 fitted_replacement_rate=fitted_weighted,
                 zero_frequency_states=zero_frequency,
                 unvisited_states=unvisited,
                 states_with_fewer_than_five_observations=sparse_states,
                 observations_in_those_states=sparse_observations),
    scenarios=scenarios,
    baseline_multiplier=multiplier[base],
    replacement_rate_elasticity=elasticity,
)
print(json.dumps(result, indent=2, sort_keys=True, allow_nan=False))
