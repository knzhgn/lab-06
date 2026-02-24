import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from './Layout';
import Home from './Home';
import Courses from './Courses';
import About from './About';
import NotFound from './NotFound';

// Конфигурация маршрутов по стандарту v6 (Ch. 7, p. 106)
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Главный макет с навигацией
    children: [
      { index: true, element: <Home /> }, // Страница по умолчанию (/)
      { path: "courses", element: <Courses /> },
      { path: "about", element: <About /> },
      { path: "*", element: <NotFound /> }, // Обработка 404
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);