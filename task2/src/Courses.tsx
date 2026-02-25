import { useSearchParams, Link } from "react-router-dom";
import { courses } from "./data";

function Courses() {
  const [searchParams, setSearchParams] = useSearchParams(); // [cite: 15]
  const sortOrder = searchParams.get("sort") || "asc"; // [cite: 219]

  const sorted = [...courses].sort((a, b) => {
    return sortOrder === "asc" 
      ? a.title.localeCompare(b.title) 
      : b.title.localeCompare(a.title);
  });

  const toggleSort = () => {
    setSearchParams({ sort: sortOrder === "asc" ? "desc" : "asc" }); // [cite: 227]
  };

  return (
    <div>
      <h2>Student Portal: Courses</h2>
      <button onClick={toggleSort}>Sort: {sortOrder.toUpperCase()}</button>
      <ul>
        {sorted.map(c => (
          <li key={c.id}>
            {/* Используем template literals для динамических ссылок [cite: 205] */}
            <Link to={`/courses/${c.id}`}>{c.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Courses;