#!/usr/bin/env python3
"""Read the retained Chapter 15 synthetic NPL trajectory and replications.

The script summarizes the ten-update trace of the five-player teaching
adaptation and the twenty paired replications of the ten-update and initial
two-step estimates of the first firm's fixed cost.  It performs no new
simulation and needs no random seed.
"""
import csv
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DATA = ROOT / "results" / "ch15"


def read_rows(name):
    with (DATA / name).open() as handle:
        return list(csv.DictReader(handle))


trace = read_rows("npl_trajectory.csv")
iteration = [int(row["iteration"]) for row in trace]
fc1 = [float(row["fc1"]) for row in trace]
rs = [float(row["rs"]) for row in trace]
true_fc1 = float(trace[0]["true_fc1"])
true_rs = float(trace[0]["true_rs"])

updates = []
for k in range(1, len(trace)):
    d_fc = fc1[k] - fc1[k - 1]
    d_rs = rs[k] - rs[k - 1]
    updates.append(dict(iteration=iteration[k],
                        fc1_change=d_fc,
                        rs_change=d_rs,
                        maximum_absolute_change=max(abs(d_fc), abs(d_rs))))
ratios = [updates[k]["maximum_absolute_change"] / updates[k - 1]["maximum_absolute_change"]
          for k in range(1, len(updates))]
contraction = sum(updates[k]["maximum_absolute_change"] / updates[k - 1]["maximum_absolute_change"]
                  for k in range(1, 6)) / 5.0

replications = read_rows("npl_replications.csv")
npl = [float(row["npl_fc1"]) for row in replications]
two_step = [float(row["two_step_fc1"]) for row in replications]
paired = [i - j for i, j in zip(npl, two_step)]
n = len(paired)
mean_paired = sum(paired) / n
sd_paired = math.sqrt(sum((d - mean_paired) ** 2 for d in paired) / (n - 1))
paired_t = mean_paired / (sd_paired / math.sqrt(n))


def mean(values):
    return sum(values) / len(values)


def sd(values):
    m = mean(values)
    return math.sqrt(sum((v - m) ** 2 for v in values) / (len(values) - 1))


mae_npl = mean([abs(v - true_fc1) for v in npl])
mae_two = mean([abs(v - true_fc1) for v in two_step])

result = dict(
    exercise="15.8",
    source="retained results/ch15 trace and replication outputs; no simulation",
    truth=dict(fc1=true_fc1, rs=true_rs),
    update_trace=updates,
    successive_change_ratios=ratios,
    early_contraction_ratio=contraction,
    final_distance_to_truth=dict(fc1=fc1[-1] - true_fc1, rs=rs[-1] - true_rs),
    final_step_change=updates[-1],
    replications=dict(
        count=n,
        paired_mean=mean_paired,
        paired_sd=sd_paired,
        paired_median=sorted(paired)[n // 2],
        paired_t=paired_t,
        npl_mean=mean(npl), npl_sd=sd(npl),
        two_step_mean=mean(two_step), two_step_sd=sd(two_step),
        mae_npl=mae_npl, mae_two_step=mae_two,
        mae_difference=mae_npl - mae_two,
    ),
)
print(json.dumps(result, indent=2, sort_keys=True, allow_nan=False))
