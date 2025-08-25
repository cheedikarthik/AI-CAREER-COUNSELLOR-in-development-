import "../components/ui.css";
import { Link } from "react-router-dom";

export default function Dashboard(){
  return (
    <>
      <h2 style={{margin:0}}>Dashboard</h2>
      <div className="grid">
        <div className="card">
          <h3>Resume</h3>
          <p>Upload your resume and get instant analysis.</p>
          <Link to="/resume" className="btn">Open</Link>
        </div>
        <div className="card">
          <h3>Skill Gap</h3>
          <p>See required vs current skills for your target role.</p>
          <Link to="/skills" className="btn">Analyze</Link>
        </div>
        <div className="card">
          <h3>Learning Roadmap</h3>
          <p>Personalized step-by-step plan with resources.</p>
          <Link to="/roadmap" className="btn">View Plan</Link>
        </div>
        <div className="card">
          <h3>Mock Interview</h3>
          <p>Practice with AI questions and feedback.</p>
          <Link to="/interview" className="btn">Start</Link>
        </div>
        <div className="card">
          <h3>Career Guidance</h3>
          <p>Role suggestions & job matches.</p>
          <Link to="/jobs" className="btn">Explore</Link>
        </div>
      </div>

      <div className="card">
        <h3>Quick Status</h3>
        <div className="row">
          <div>
            <div className="kv"><span>Resume score</span><b>72/100</b></div>
            <div className="kv"><span>Matched roles</span><b>6</b></div>
          </div>
          <div>
            <div className="kv"><span>Open tasks</span><b>3 modules</b></div>
            <div className="kv"><span>Next interview</span><b>DSA Basics</b></div>
          </div>
        </div>
      </div>
    </>
  );
}
