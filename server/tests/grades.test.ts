import { describe, test, expect } from "vitest";
import * as grades from "../src/lib/grades";

describe("gradedWeight", () => {
  test("sums only the weights of assessments that have a mark", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: 75 },
      { cid: 1, aid: 2, weight: 20, mark: 100 },
      { cid: 1, aid: 3, weight: 20, mark: null },
      { cid: 1, aid: 4, weight: 20, mark: 0 },
      { cid: 1, aid: 5, weight: 20, mark: null },
    ];
    expect(grades.gradedWeight(assessments)).toBe(60);
  });

  test("returns 0 when nothing is graded", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: null },
      { cid: 1, aid: 2, weight: 20, mark: null },
      { cid: 1, aid: 3, weight: 20, mark: null },
      { cid: 1, aid: 4, weight: 20, mark: null },
      { cid: 1, aid: 5, weight: 20, mark: null },
    ];
    expect(grades.gradedWeight(assessments)).toBe(0);
  });
});

describe("currentAverage", () => {
  test("ignores ungraded assessments", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: 75 },
      { cid: 1, aid: 2, weight: 20, mark: 100 },
      { cid: 1, aid: 3, weight: 20, mark: null },
      { cid: 1, aid: 4, weight: 20, mark: 70.5 },
      { cid: 1, aid: 5, weight: 20, mark: null },
    ];
    expect(grades.currentAverage(assessments)).toBeCloseTo(81.8333, 3);
  });

  test("returns null when nothing is graded", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: null },
      { cid: 1, aid: 2, weight: 20, mark: null },
      { cid: 1, aid: 3, weight: 20, mark: null },
      { cid: 1, aid: 4, weight: 20, mark: null },
      { cid: 1, aid: 5, weight: 20, mark: null },
    ];
    expect(grades.currentAverage(assessments)).toBe(null);
  });

  test("weights each mark by its assessment weight", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: 75 },
      { cid: 1, aid: 2, weight: 30, mark: 100 },
      { cid: 1, aid: 3, weight: 20, mark: null },
      { cid: 1, aid: 4, weight: 10, mark: 61.32 },
      { cid: 1, aid: 5, weight: 20, mark: 51 },
    ];
    expect(grades.currentAverage(assessments)).toBeCloseTo(76.665, 3);
  });

  test("counts a mark of 0 as graded, not missing", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: 0 },
      { cid: 1, aid: 2, weight: 30, mark: 86 },
      { cid: 1, aid: 3, weight: 20, mark: 0 },
      { cid: 1, aid: 4, weight: 10, mark: 81.4 },
      { cid: 1, aid: 5, weight: 20, mark: 98 },
    ];
    expect(grades.currentAverage(assessments)).toBeCloseTo(53.54, 3);
  });
});

describe("pointsEarned", () => {
  test("ignores ungraded assessments", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: 75 },
      { cid: 1, aid: 2, weight: 20, mark: 100 },
      { cid: 1, aid: 3, weight: 20, mark: null },
      { cid: 1, aid: 4, weight: 20, mark: 70.5 },
      { cid: 1, aid: 5, weight: 20, mark: null },
    ];
    expect(grades.pointsEarned(assessments)).toBeCloseTo(49.1, 3);
  });

  test("returns 0 when nothing is graded", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: null },
      { cid: 1, aid: 2, weight: 20, mark: null },
      { cid: 1, aid: 3, weight: 20, mark: null },
      { cid: 1, aid: 4, weight: 20, mark: null },
      { cid: 1, aid: 5, weight: 20, mark: null },
    ];
    expect(grades.pointsEarned(assessments)).toBe(0);
  });

  test("weights each mark by its assessment weight", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: 75 },
      { cid: 1, aid: 2, weight: 30, mark: 100 },
      { cid: 1, aid: 3, weight: 20, mark: null },
      { cid: 1, aid: 4, weight: 10, mark: 61.32 },
      { cid: 1, aid: 5, weight: 20, mark: 51 },
    ];
    expect(grades.pointsEarned(assessments)).toBeCloseTo(61.332, 3);
  });
});

describe("requiredAverage", () => {
  test("returns the average needed on the remaining weight to hit the target", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: 75 },
      { cid: 1, aid: 2, weight: 20, mark: 100 },
      { cid: 1, aid: 3, weight: 20, mark: null },
      { cid: 1, aid: 4, weight: 20, mark: 70.5 },
      { cid: 1, aid: 5, weight: 20, mark: null },
    ];
    expect(grades.requiredAverage(assessments, 80)).toBeCloseTo(77.25, 3);
  });

  test("returns null when the whole course is already graded", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: 75 },
      { cid: 1, aid: 2, weight: 20, mark: 100 },
      { cid: 1, aid: 3, weight: 20, mark: 60 },
      { cid: 1, aid: 4, weight: 20, mark: 70.5 },
      { cid: 1, aid: 5, weight: 20, mark: 90 },
    ];
    expect(grades.requiredAverage(assessments, 80)).toBe(null);
  });

  test("returns a value above 100 when the target is out of reach", () => {
    const assessments = [
      { cid: 1, aid: 1, weight: 20, mark: 40 },
      { cid: 1, aid: 2, weight: 20, mark: 50 },
      { cid: 1, aid: 3, weight: 20, mark: null },
      { cid: 1, aid: 4, weight: 20, mark: null },
      { cid: 1, aid: 5, weight: 20, mark: null },
    ];
    expect(grades.requiredAverage(assessments, 90)).toBeCloseTo(120, 3);
  });
});
