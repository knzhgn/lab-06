import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// Внутри createBrowserRouter, в массиве children:
{
  path: "courses/:id", // [cite: 156]
  element: <CourseDetail />,
  loader: async ({ params }) => { // [cite: 159]
    const course = courses.find(c => c.id === Number(params.id));
    if (!course) throw new Error("Course not found"); // [cite: 165]
    return { course };
  },
}