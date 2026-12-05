import { useState } from "react";
import { Navigate, Route, Routes, useNavigate} from "react-router-dom";
import Login from "./components/pages/LoginPage";
import Register from "./components/pages/Register";
import { login, register } from "./services/auth";
import { ProtectedRoute } from "./components/protectedRoute";
import Dashboard from './components/pages/Dashboard';


const App = () => {

  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [auth, setAuth] = useState({
    token: null,
    user: null,
  });

  const handleLogin = async (credentials) => {

    setError(null);

    setLoading(true);
    try{
     
      const data = await login(credentials);

      setAuth({
        token: data.token,
        user: data.user,
      });

      navigate("/dashboard");

    }catch(error){
      setError(error.message);
    } finally {
      setLoading(false);
    }
    
  };

  const handleRegister = async (credentials) => {

    setError(null);

    setLoading(true);
    try{

      await register(credentials);

      navigate("/login");

    }catch(error){
      setError(error.message);
    } finally {
      setLoading(false);
    }
    
  };


  return (
    
    <Routes>
      <Route path="/login" element={<Login onLogin={handleLogin} error={error} loading={loading} />} />
      <Route path="/register" element={<Register onRegister={handleRegister} error={error} loading={loading} />} />

      <Route
        element={<ProtectedRoute token={auth.token} />}
      >
        <Route
          path="/dashboard"
          element={<Dashboard />} 
        />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
     <Route path="*" element={<h1>Page not found</h1>} />
    </Routes>
  )
}

export default App
