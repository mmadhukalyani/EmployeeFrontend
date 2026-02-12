import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { CandidateContext } from "../context/CandidateContext";

function ProtectedRoute({ children, allowedRole }) {
  const { role } = useContext(CandidateContext);

  if (!role) {
    return <Navigate to="/" />;
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;
