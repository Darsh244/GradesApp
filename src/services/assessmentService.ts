export interface Assessment {
  cid: number; // course id
  aid: number; // assessment id
  weight: number;
  mark: number | null;
}

let nextId = 1;
let assessments: Assessment[] = [];

export function updateWeight(a: Assessment, w: number) {
  a.weight = w;
}

export function updateMark(a: Assessment, m: number) {
  a.mark = m;
}

export function getAssessmentsWithCID(id: number): Assessment[] {
  return assessments.filter((a) => a.cid === id);
}

export function findAssessmentWithAID(id: number): Assessment | undefined {
  return assessments.find((a) => a.aid === id);
}

export function addAssessment(
  cid: number,
  weight: number,
  mark: number | null,
): Assessment {
  const assessment = { cid: cid, aid: nextId++, weight: weight, mark: mark };
  assessments.push(assessment);
  return assessment;
}

export function deleteAssessmentWithAID(id: number) {
  const index = assessments.findIndex((a) => a.aid === id);
  assessments.splice(index, 1);
}

export function deleteAssessmentsForCourse(id: number) {
  assessments = assessments.filter((a) => a.cid !== id);
}
