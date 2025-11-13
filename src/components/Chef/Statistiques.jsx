import React from 'react';
import { Container, Typography, Paper, Box, Grid } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

const Statistiques = () => {
  const { user } = useAuth();

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Tableau de Bord - Chef de Service
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Typography variant="h6">
            Chef de service : {user?.nom} {user?.prenom}
          </Typography>
          <Typography color="text.secondary">
            Matricule : {user?.matricule}
          </Typography>
          <Typography color="text.secondary">
            Rôle : {user?.role}
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ mt: 3 }}>
          <Grid item xs={12} md={4}>
            <Paper elevation={2} sx={{ p: 2, bgcolor: 'primary.light' }}>
              <Typography variant="h6" color="white">
                📊 Statistiques globales
              </Typography>
              <Typography color="white" sx={{ mt: 1 }}>
                Vue d'ensemble des services
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={2} sx={{ p: 2, bgcolor: 'success.light' }}>
              <Typography variant="h6" color="white">
                📅 Plannings
              </Typography>
              <Typography color="white" sx={{ mt: 1 }}>
                Consultation en lecture seule
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={2} sx={{ p: 2, bgcolor: 'warning.light' }}>
              <Typography variant="h6" color="white">
                📈 Historique
              </Typography>
              <Typography color="white" sx={{ mt: 1 }}>
                Suivi des modifications
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ mt: 3, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
          <Typography>
            👁️ Accès en lecture seule - Pas de modification possible
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Statistiques;