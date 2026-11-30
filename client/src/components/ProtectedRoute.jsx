import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth();

  // 1. Wait for localStorage check to finish
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue"></div>
      </div>
    );
  }

  // 2. If not logged in after checking, redirect to login
  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  // 3. If logged in, render the page
  return children;
}
