import { Navigate, Outlet } from 'react-router-dom';


export const ProtectedRoute = ({ token }) => {
 if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;  
}