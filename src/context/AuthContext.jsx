import React, { createContext, useState, useContext, useEffect } from 'react';
import { login as apiLogin, logout as apiLogout } from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Charger l'utilisateur depuis localStorage au démarrage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (matricule, password) => {
    // ===== SIMULATION TEMPORAIRE - SUPPRIMER APRÈS AVOIR CRÉÉ LE BACKEND =====
    
    await new Promise(resolve => setTimeout(resolve, 800)); // Simule un délai réseau
    
    // Simulation : différents rôles selon le matricule
    let role = 'conducteur';
    if (matricule.toLowerCase() === 'pcc') role = 'pcc';
    if (matricule.toLowerCase() === 'ingenieur') role = 'ingenieur';
    if (matricule.toLowerCase() === 'superviseur') role = 'superviseur';
    if (matricule.toLowerCase() === 'chef') role = 'chef';
    
    const fakeUser = {
      id: 1,
      matricule: matricule,
      nom: "Test",
      prenom: "User",
      role: role
    };
    
    localStorage.setItem('token', 'fake-token-123');
    localStorage.setItem('user', JSON.stringify(fakeUser));
    setUser(fakeUser);
    
    return { success: true };
    
    // ===== FIN SIMULATION =====
    
    /* VERSION FINALE (décommenter après avoir créé le backend)
    try {
      const response = await apiLogin({ matricule, password });
      const { token, user: userData } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Erreur de connexion' 
      };
    }
    */
  };

  const logout = () => {
    apiLogout();
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isLoading: loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};