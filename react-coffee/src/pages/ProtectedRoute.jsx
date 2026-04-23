import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  /* not login */
  if (!token) return <Navigate to="/user/login" />; //if not token must go to login
  
  /* role check */
  if (role && user?.role !== 'admin' && user?.role !== role) return <Navigate to="/user" />;
  
  return children;
}

export default ProtectedRoute;