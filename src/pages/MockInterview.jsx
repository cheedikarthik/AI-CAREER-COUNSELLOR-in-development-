import { useState } from "react";
import "../components/ui.css";

const sampleQuestions = [
  "Explain the difference between let, const, and var.",
  "What is a closure in JavaScript?",
  "How does virtual DOM work in React?",
];

export default function MockInterview(){
  const [qIndex, setQIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");

  const next = () => {
    setFeedback(answer.trim() ? "Good structure. Add an example + contrast." : "Try to give a concise definition first.");
    setAnswer("");
    setQIndex(i => (i+1) % sampleQuestions.length);
  };

  return (
    <>
      <h2>Mock Interview</h2>
      <div className="card">
        <p><b>Question:</b> {sampleQuestions[qIndex]}</p>
        <textarea className="textarea" rows={5} placeholder="type your answer…" value={answer} onChange={e=>setAnswer(e.target.value)} />
        {feedback && <p style={{opacity:.85,marginTop:10}}>Feedback: {feedback}</p>}
        <div style={{display:"flex",gap:10,marginTop:12}}>
          <button className="btn">Start</button>
          <button className="btn ghost" onClick={next}>Submit & Next</button>
        </div>
      </div>
    </>
  );
}
