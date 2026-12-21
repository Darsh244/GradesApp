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

export function addCourse(cname: string): Course {
  const course = { id: nextId++, name: cname };
  courses.push(course);
  return course;
}

export function deleteCourse(id: number): boolean {
  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return false;
  courses.splice(index, 1);
  return true;
}
