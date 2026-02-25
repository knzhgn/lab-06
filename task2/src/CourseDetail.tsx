import { useParams, useLoaderData, Link } from "react-router-dom";
import { Course } from "./data";

function CourseDetail() {
  const { id } = useParams(); // [cite: 13]
  const { course } = useLoaderData() as { course: Course }; // [cite: 177]

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd' }}>
      <h2>{course.title}</h2>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      <p>{course.description}</p>
      <hr />
      <p>URL Parameter ID: {id}</p>
      <Link to="/courses">Back to List</Link>
    </div>
  );
}
export default CourseDetail;