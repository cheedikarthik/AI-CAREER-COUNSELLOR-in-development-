import "../components/ui.css";

const roles = [
  { title:"Frontend Developer", match:86, skills:["React","JS","CSS","HTML"], link:"#"},
  { title:"Full-Stack Developer", match:74, skills:["React","Node","SQL","Express","Mongo DB"], link:"#"},
  { title:"Data Analyst", match:62, skills:["SQL","Excel","Python"], link:"#"},
];

export default function JobSuggestions(){
  return (
    <>
      <h2>Career Guidance</h2>
      <div className="grid">
        {roles.map((r)=>(
          <a className="card" key={r.title} href={r.link}>
            <h3>{r.title}</h3>
            <p>Match Score: <b>{r.match}%</b></p>
            <div>{r.skills.map(s=><span key={s} className="badge">{s}</span>)}</div>
          </a>
        ))}
      </div>
    </>
  );
}
