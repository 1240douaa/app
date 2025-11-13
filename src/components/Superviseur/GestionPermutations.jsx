import React from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

const GestionPermutations = () => {
  const { user } = useAuth();

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Gestion des Permutations
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Typography variant="h6">
            Superviseur : {user?.nom} {user?.prenom}
          </Typography>
          <Typography color="text.secondary">
            Rôle : {user?.role}
          </Typography>
        </Box>
        <Box sx={{ mt: 3, p: 2, bgcolor: 'secondary.light', borderRadius: 1 }}>
          <Typography>
            🔄 Validation des demandes de permutation
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default GestionPermutations;