import type { Assessment } from "../services/assessmentService";

export function gradedWeight(assessments: Assessment[]): number {
  let totalWeight = 0;
  for (const a of assessments) {
    if (a.mark !== null) {
      totalWeight += a.weight;
    }
  }
  return totalWeight;
}

export function currentAverage(assessments: Assessment[]): number | null {
  let totalWeight = 0;
  let weightedSum = 0;

  for (const a of assessments) {
    if (a.mark !== null) {
      totalWeight += a.weight;
      weightedSum += a.mark * a.weight;
    }
  }
  if (totalWeight === 0) return null;
  return weightedSum / totalWeight;
}

export function pointsEarned(assessments: Assessment[]): number {
  let weightedSum = 0;

  for (const a of assessments) {
    if (a.mark !== null) {
      weightedSum += a.mark * a.weight;
    }
  }
  return weightedSum / 100;
}

export function requiredAverage(
  assessments: Assessment[],
  target: number,
): number | null {
  const remainingWeight = 100 - gradedWeight(assessments);
  if (remainingWeight <= 0) return null;
  const pointsNeeded = target - pointsEarned(assessments);
  const required = (pointsNeeded / remainingWeight) * 100;
  return required;
}
