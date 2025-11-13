import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

// Pages
import Login from './components/Auth/Login';
import BulletinConducteur from './components/Conducteur/BulletinConducteur';
import ListeConducteurs from './components/PCC/ListeConducteurs';
import CreationBulletin from './components/Ingenieur/CreationBulletin';
import GestionPermutations from './components/Superviseur/GestionPermutations';
import Statistiques from './components/Chef/Statistiques';

// Thème personnalisé
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

// Composant de protection des routes
const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

// Composant Dashboard (redirection selon le rôle)
const Dashboard = () => {
  const { user } = useAuth();

  switch (user?.role) {
    case 'conducteur':
      return <Navigate to="/conducteur/bulletin" replace />;
    case 'pcc':
      return <Navigate to="/pcc/conducteurs" replace />;
    case 'ingenieur':
      return <Navigate to="/ingenieur/planning" replace />;
    case 'superviseur':
      return <Navigate to="/superviseur/permutations" replace />;
    case 'chef':
      return <Navigate to="/chef/statistiques" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Routes>
            {/* Route publique */}
            <Route path="/login" element={<Login />} />

            {/* Dashboard (redirection automatique) */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />

            {/* Routes Conducteur */}
            <Route
              path="/conducteur/bulletin"
              element={
                <PrivateRoute allowedRoles={['conducteur']}>
                  <BulletinConducteur />
                </PrivateRoute>
              }
            />

            {/* Routes PCC */}
            <Route
              path="/pcc/conducteurs"
              element={
                <PrivateRoute allowedRoles={['pcc']}>
                  <ListeConducteurs />
                </PrivateRoute>
              }
            />

            {/* Routes Ingénieur */}
            <Route
              path="/ingenieur/planning"
              element={
                <PrivateRoute allowedRoles={['ingenieur']}>
                  <CreationBulletin />
                </PrivateRoute>
              }
            />

            {/* Routes Superviseur */}
            <Route
              path="/superviseur/permutations"
              element={
                <PrivateRoute allowedRoles={['superviseur']}>
                  <GestionPermutations />
                </PrivateRoute>
              }
            />

            {/* Page par défaut */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            
            {/* Page 404 */}
            <Route path="*" element={<div>Page non trouvée</div>} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;