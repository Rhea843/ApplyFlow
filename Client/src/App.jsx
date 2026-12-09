import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./components/pages/LoginPage";
import Register from "./components/pages/Register";
import { ProtectedRoute } from "./components/protectedRoute";
import Dashboard from './components/pages/Dashboard';
import DashboardLayout from './components/layout/DashboardLayout';


const App = () => {

  return (
    
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
     <Route path="*" element={<h1>Page not found</h1>} />
    </Routes>
  )
}

export default App
