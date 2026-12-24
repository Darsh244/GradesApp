export interface assessment {
  cid: Number; // course id
  aid: Number; // assessment id
  weight: Number;
  mark: Number;
}

let nextId = 1;
let assessments: assessment[] = [];

export function updateWeight(a: assessment, w: number) {
  a.weight = w;
}

export function updateMark(a: assessment, m: number) {
  a.mark = m;
}

export function getAssessmentsWithCID(id: number): assessment[] {
  return assessments.filter((a) => a.cid == id);
}

export function findAssessmentWithAID(id: number): assessment | undefined {
  return assessments.find((a) => a.aid === id);
}

export function addAssessment(
  cid: Number,
  weight: Number,
  mark: Number = 0,
): assessment {
  const assessment = { cid: cid, aid: nextId++, weight: weight, mark: mark };
  assessments.push(assessment);
  return assessment;
}

export function deleteAssessmentWithAID(id: number): boolean {
  const index = assessments.findIndex((a) => a.aid === id);
  if (index === -1) return false;
  assessments.splice(index, 1);
  return true;
}

export function deleteAssessmentsForCourse(id: number) {
  assessments = assessments.filter((a) => a.cid != id);
}
