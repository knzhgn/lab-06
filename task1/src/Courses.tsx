// Интерфейс для данных (подготовка к Lab 6.2)
interface Course {
  id: number;
  title: string;
}

const Courses = () => {
  const courses: Course[] = [
    { id: 1, title: "React Basics" },
    { id: 2, title: "Advanced TypeScript" },
    { id: 3, title: "React Router Navigation" }
  ];

  return (
    <div>
      <h2>Available Courses</h2>
      <ul>
        {courses.map(course => (
          <li key={course.id}>{course.title}</li>
        ))}
      </ul>
    </div>
  );
};
export default Courses;