import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./ui.css";
import logo from "../assets/logo.png";   // ✅ import logo

export default function Layout({ setIsAuthed }) {
  const nav = useNavigate();
  const name = localStorage.getItem("name") || "Student";

  const handleLogout = () => {
    localStorage.clear();
    setIsAuthed(false);
    nav("/login");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        
        <div style={{textAlign:"center", marginBottom:"20px"}}>
          <img src={logo} alt="Logo" style={{height:"60px", marginBottom:"10px"}} />
          <div className="brand">AI Career Counselor</div>
        </div>

        <nav className="nav">
          <NavLink to="/" end className="navlink">Dashboard</NavLink>
          <NavLink to="/resume" className="navlink">Resume Analysis</NavLink>
          <NavLink to="/skills" className="navlink">Skill Gap</NavLink>
          <NavLink to="/roadmap" className="navlink">Learning Roadmap</NavLink>
          <NavLink to="/interview" className="navlink">Mock Interview</NavLink>
          <NavLink to="/jobs" className="navlink">Career Guidance</NavLink>
          <NavLink to="/profile" className="navlink">Profile & Settings</NavLink>
        </nav>

       
        <button className="btn ghost" style={{marginTop:"20px"}} onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="main">
        <header className="topbar">
          <input className="search" placeholder="Search…" />
          <div className="user-tag">Welcome, {name}</div>
        </header>
        <div className="content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
