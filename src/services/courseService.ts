export interface Course {
  id: number;
  name: string;
}

let nextId = 1;
const courses: Course[] = [];

export function getCourses(): Course[] {
  return courses;
}

export function findCourse(id: number): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function isValidCourse(id: number): boolean {
  return courses.find((c) => c.id === id) ? true : false;
}

export function addCourse(cname: string): Course {
  const course = { id: nextId++, name: cname };
  courses.push(course);
  return course;
}

export function deleteCourse(id: number) {
  const index = courses.findIndex((c) => c.id === id);
  courses.splice(index, 1);
}
