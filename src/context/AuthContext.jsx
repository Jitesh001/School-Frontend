import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem('token');
    const userType = localStorage.getItem('user_type');
    const userId = localStorage.getItem('user_id');
    return token ? { token, userType, userId } : null;
  });

  const login = useCallback((token, userType, userId) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user_type', userType);
    localStorage.setItem('user_id', userId);
    setAuth({ token, userType, userId });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_type');
    localStorage.removeItem('user_id');
    setAuth(null);
  }, []);

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
