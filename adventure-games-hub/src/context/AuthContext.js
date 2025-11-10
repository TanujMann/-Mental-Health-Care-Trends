import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('gameUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    if (username && password) {
      const userData = {
        username,
        loginTime: new Date().toISOString(),
        scores: {}
      };
      localStorage.setItem('gameUser', JSON.stringify(userData));
      setUser(userData);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('gameUser');
    setUser(null);
  };

  const updateScore = (gameId, score) => {
    if (user) {
      const updatedUser = {
        ...user,
        scores: {
          ...user.scores,
          [gameId]: Math.max(user.scores[gameId] || 0, score)
        }
      };
      localStorage.setItem('gameUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  const value = {
    user,
    login,
    logout,
    updateScore,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
