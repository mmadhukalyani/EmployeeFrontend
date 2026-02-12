import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import Status from "./pages/Status";
import OnlineTest from "./pages/OnlineTest";
import Interviews from "./pages/Interviews";
import OfferLetter from "./pages/OfferLetter";
import Onboarding from "./pages/Onboarding";

import { AuthProvider } from "./context/AuthContext";
import { CandidateProvider } from "./context/CandidateContext";

function App() {
  return (
    <AuthProvider>
      <CandidateProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
          <Route path="/status" element={<Status />} />
          <Route path="/online-test" element={<OnlineTest />} />
          <Route path="/interviews" element={<Interviews />} />
          <Route path="/offer-letter" element={<OfferLetter />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </CandidateProvider>
    </AuthProvider>
  );
}

export default App;
