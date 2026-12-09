import { createContext, useContext, useState } from 'react';
import { login as loginUser, register as registerUser } from '../services/auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const login = async (credentials) => {
  
    const data = await loginUser(credentials);

    setUser(data.user);
    setToken(data.token);

    return data;

   
  }

  const register = async (credentials) => {
    const data = await registerUser(credentials);

    return data;
  };

  const logout = () => {
    setUser(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};  