import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ResumeAnalysis from "./pages/ResumeAnalysis";
import SkillGap from "./pages/SkillGap";
import Roadmap from "./pages/Roadmap";
import MockInterview from "./pages/MockInterview";
import JobSuggestions from "./pages/JobSuggestions";
import ProfileSettings from "./pages/ProfileSettings";
import NotFound from "./pages/NotFound";

export default function App() {
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("isAuthed") === "true") {
      setIsAuthed(true);
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
    
        <Route
          path="/"
          element={isAuthed ? <Layout setIsAuthed={setIsAuthed}/> : <Navigate to="/login" />}
        >
          <Route index element={<Dashboard />} />
          <Route path="resume" element={<ResumeAnalysis />} />
          <Route path="skills" element={<SkillGap />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="interview" element={<MockInterview />} />
          <Route path="jobs" element={<JobSuggestions />} />
          <Route path="profile" element={<ProfileSettings />} />
        </Route>

        <Route path="/login" element={<Login setIsAuthed={setIsAuthed} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
