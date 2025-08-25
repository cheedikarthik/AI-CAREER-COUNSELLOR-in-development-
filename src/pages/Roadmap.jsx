import "../components/ui.css";

const modules = [
  { title:"DSA Basics", items:["Arrays","Strings","Recursion"], eta:"1 week" },
  { title:"React Essentials", items:["Hooks","Routing","State Mgmt"], eta:"10 days" },
  { title:"SQL for Devs", items:["Joins","Indexes","Queries"], eta:"5 days" },
];

export default function Roadmap(){
  return (
    <>
      <h2>Learning Roadmap</h2>
      <div className="grid">
        {modules.map((m,i)=>(
          <div className="card" key={i}>
            <h3>{m.title}</h3>
            <p><b>ETA:</b> {m.eta}</p>
            <div>{m.items.map(x=><span key={x} className="badge">{x}</span>)}</div>
            <div style={{height:10}} />
            <button className="btn">Mark Complete</button>
          </div>
        ))}
      </div>
    </>
  );
}
