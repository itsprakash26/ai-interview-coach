import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateInterview from "./pages/CreateInterview";
import Interview from "./pages/Interview";
import InterviewResult from "./pages/InterviewResult";
import InterviewDetails from "./pages/InterviewDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/create-interview" element={<CreateInterview />} />

        <Route path="/interview" element={<Interview />} />

        <Route path="/interview-result" element={<InterviewResult />} />
        <Route path="/interview/:id" element={<InterviewDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
