import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../components/ui.css";
import logo from "../assets/logo.png";
import loginIllustration from "../assets/login-illustration.png";

export default function Login({ setIsAuthed }) {
  const nav = useNavigate();
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [forgot, setForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    localStorage.setItem("isAuthed", "true");
    localStorage.setItem("email", form.email);

    if (form.firstName) {
      localStorage.setItem("name", form.firstName);
    }

    setIsAuthed(true);
    nav("/");
  };

  const handleForgot = () => {
    if (!resetEmail) {
      alert("Please enter your email to reset password");
      return;
    }
    alert(`Password reset link sent to: ${resetEmail}`);
    setForgot(false);
    setResetEmail("");
  };

  return (
    <div style={{display:"grid",placeItems:"center",minHeight:"100vh",background:"#0f172a"}}>
      <div style={{
        display:"flex",
        background:"#111827",
        borderRadius:"20px",
        overflow:"hidden",
        boxShadow:"0 4px 12px rgba(0,0,0,0.4)"
      }}>
        {/* Left side */}
        <div style={{padding:"40px",width:"420px"}}>
          
          <div style={{textAlign:"center",marginBottom:"20px"}}>
            <img src={logo} alt="App Logo" style={{height:"60px"}} />
            <h2 style={{margin:"10px 0 0",color:"white"}}>AI Career Counselor</h2>
          </div>

          {/* Tabs only when not in Forgot Password */}
          {!forgot && (
            <div style={{display:"flex",gap:8,marginBottom:14,justifyContent:"center"}}>
              <button className={`btn ${tab==="login"?"":"ghost"}`} onClick={()=>setTab("login")}>Login</button>
              <button className={`btn ${tab==="signup"?"":"ghost"}`} onClick={()=>setTab("signup")}>Sign Up</button>
            </div>
          )}

          {/* Forgot Password Form */}
          {forgot ? (
            <>
              <input
                type="email"
                className="input"
                placeholder="Enter your email"
                value={resetEmail}
                onChange={(e)=>setResetEmail(e.target.value)}
              />
              <div style={{height:14}} />
              <button className="btn" style={{width:"100%"}} onClick={handleForgot}>Send</button>
              <div style={{marginTop:"10px",textAlign:"center"}}>
                <button className="btn ghost" onClick={()=>setForgot(false)}>Back to Login</button>
              </div>
            </>
          ) : (
            <>
              {tab==="login" ? (
                <>
                  <input name="email" className="input" placeholder="Email" onChange={handleChange}/>
                  <div style={{height:10}} />
                  <input name="password" type="password" className="input" placeholder="Password" onChange={handleChange}/>
                  <div style={{height:14}} />
                  <button className="btn" style={{width:"100%"}} onClick={handleLogin}>Continue</button>
                  <div style={{marginTop:"10px",textAlign:"center"}}>
                    <button className="btn ghost" onClick={()=>setForgot(true)}>Forgot Password?</button>
                  </div>
                </>
              ) : (
                <>
                  <div className="row">
                    <input name="firstName" className="input" placeholder="First name" onChange={handleChange}/>
                    <input name="lastName" className="input" placeholder="Last name" onChange={handleChange}/>
                  </div>
                  <div style={{height:10}} />
                  <input name="email" className="input" placeholder="Email" onChange={handleChange}/>
                  <div style={{height:10}} />
                  <input name="password" type="password" className="input" placeholder="Create password" onChange={handleChange}/>
                  <div style={{height:14}} />
                  <button className="btn" style={{width:"100%"}} onClick={handleLogin}>Create account</button>
                </>
              )}
            </>
          )}
        </div>

        {/* Right side illustration */}
        <div style={{background:"#0b1220",padding:"40px",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <img src={loginIllustration} alt="Career illustration" style={{maxHeight:"320px"}} />
        </div>
      </div>
    </div>
  );
}
