import { useState } from "react";
import "../components/ui.css";

export default function ResumeAnalysis(){
  const [file, setFile] = useState(null);

  return (
    <>
      <h2>Resume Upload & Analysis</h2>
      <div className="card">
        <input type="file" className="input" accept=".pdf,.doc,.docx" onChange={(e)=>setFile(e.target.files?.[0])}/>
        <div style={{height:12}} />
        <button className="btn" onClick={()=>alert("Pretend upload → analyze")}>
          Analyze Resume
        </button>
        {file && <p style={{opacity:.8,marginTop:10}}>Selected: {file.name}</p>}
      </div>

      <div className="grid">
        <div className="card">
          <h3>Highlights</h3>
          <ul>
            <li>based on analysis highlights will be displayed</li>
          </ul>
        </div>
        <div className="card">
          <h3>Improvements</h3>
          <ul>
            <li>suggests the improvements in the resume</li>
          </ul>
        </div>
        <div className="card">
          <h3>Score</h3>
          <p style={{fontSize:28,margin:0}}> resume score(like 72/100)</p>
          <small className="badge">ATS Friendly</small>
          <small className="badge">Readable</small>
        </div>
      </div>
    </>
  );
}
