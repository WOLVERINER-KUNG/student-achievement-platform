import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";
import Login from "./Login";

const Index = () => {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Login />;
};

export default Index;
