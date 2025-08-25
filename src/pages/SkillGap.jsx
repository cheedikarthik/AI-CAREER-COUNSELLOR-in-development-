import "../components/ui.css";

const data = [
  { skill:"React", you:"Intermediate", required:"Advanced" },
  { skill:"DSA", you:"Beginner", required:"Intermediate" },
  { skill:"SQL", you:"Intermediate", required:"Intermediate" },
  { skill:"System Design", you:"Beginner", required:"Intermediate" },
];

export default function SkillGap(){
  return (
    <>
      <h2>Skill Gap Analysis</h2>
      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Skill</th><th>Your Level</th><th>Target Level</th><th>Action</th></tr>
          </thead>
          <tbody>
            {data.map((r,i)=>(
              <tr key={i}>
                <td>{r.skill}</td>
                <td>{r.you}</td>
                <td>{r.required}</td>
                <td><button className="btn ghost">Add to Roadmap</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
