import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ 
        display: 'flex', 
        gap: '20px', 
        padding: '15px', 
        background: '#2c3e50', 
        color: 'white' 
      }}>
        {/* Client-side navigation (Ch. 7, p. 116) */}
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/courses" style={{ color: 'white', textDecoration: 'none' }}>Courses</Link>
        <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>About</Link>
      </nav>

      <main style={{ padding: '20px', minHeight: '60vh' }}>
        <Outlet /> {/* Место для отрисовки дочерних маршрутов */}
      </main>

      <footer style={{ padding: '10px', borderTop: '1px solid #ccc', textAlign: 'center' }}>
        <p>© 2026 Student Portal - Lab 6.1</p>
      </footer>
    </div>
  );
}

export default Layout;