import { useState, useEffect } from "react";
import "../components/ui.css";

export default function ProfileSettings(){
  const [profile, setProfile] = useState({
    name: "",
    role: "",
    email: "",
    exp: ""
  });

  useEffect(() => {
    // Load saved email from login
    const savedEmail = localStorage.getItem("email") || "";
    setProfile(p => ({ ...p, email: savedEmail }));
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <>
      <h2>Profile & Settings</h2>
      <div className="card">
        <div className="row">
          <input 
            name="name"
            className="input" 
            placeholder="Full name" 
            value={profile.name}
            onChange={handleChange}
          />
          <input 
            name="role"
            className="input" 
            placeholder="Target Role" 
            value={profile.role}
            onChange={handleChange}
          />
        </div>
        <div style={{height:10}} />
        <div className="row">
          <input 
            name="email"
            className="input" 
            placeholder="Email" 
            value={profile.email}
            onChange={handleChange}
          />
          <select 
            name="exp"
            className="select" 
            value={profile.exp}
            onChange={handleChange}
          >
            <option value="" disabled>Select experience</option>
            <option>Fresher</option>
            <option>2nd year</option>
            <option>3rd year</option>
            <option>Final year</option>
          </select>
        </div>
        <div style={{height:14}} />
        <button className="btn" onClick={()=>{
          localStorage.setItem("profile", JSON.stringify(profile));
          alert("Profile saved!");
        }}>Save Changes</button>
      </div>
    </>
  );
}
