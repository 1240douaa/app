import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Button,
  Chip,
  Alert,
  Grid,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import {
  DirectionsBus,
  CheckCircle,
  Warning,
  Edit,
  Logout,
  Refresh,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ListeConducteurs = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [conducteurs, setConducteurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedConducteur, setSelectedConducteur] = useState(null);
  const [selectedRame, setSelectedRame] = useState('');

  // Liste des rames disponibles (numéros des tramways)
  const ramesDisponibles = [
    '01', '02', '03', '04', '05', '06', '07', '08', '09', '10',
    '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
    '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'
  ];

  useEffect(() => {
    loadConducteurs();
  }, []);

  const loadConducteurs = () => {
    // Simulation de chargement depuis API
    // À remplacer par : getListeConducteursJour(new Date())
    setTimeout(() => {
      const fakeConducteurs = [
        {
          id: 1,
          matricule: 'C001',
          nom: 'BENALI',
          prenom: 'Ahmed',
          service: 'S04',
          heureDepart: '07:14:00',
          destination: 'UAM',
          rameAffectee: 'ZOU1',
          confirme: true,
        },
        {
          id: 2,
          matricule: 'C002',
          nom: 'MANSOURI',
          prenom: 'Fatima',
          service: 'S22',
          heureDepart: '07:46:00',
          destination: 'BAM',
          rameAffectee: null,
          confirme: true,
        },
        {
          id: 3,
          matricule: 'C003',
          nom: 'KHELIFI',
          prenom: 'Rachid',
          service: 'S33',
          heureDepart: '08:48:00',
          destination: 'ZOU2',
          rameAffectee: 'UAM',
          confirme: false,
        },
        {
          id: 4,
          matricule: 'C004',
          nom: 'BOUTELDJA',
          prenom: 'Samia',
          service: 'S04',
          heureDepart: '09:37:00',
          destination: 'BAM',
          rameAffectee: null,
          confirme: true,
        },
      ];
      setConducteurs(fakeConducteurs);
      setLoading(false);
    }, 800);
  };

  const handleOpenDialog = (conducteur) => {
    setSelectedConducteur(conducteur);
    setSelectedRame(conducteur.rameAffectee || '');
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedConducteur(null);
    setSelectedRame('');
  };

  const handleAffecterRame = () => {
    // TODO: Appel API affecterRame({ conducteurId, rame, date })
    const updatedConducteurs = conducteurs.map((c) =>
      c.id === selectedConducteur.id ? { ...c, rameAffectee: selectedRame } : c
    );
    setConducteurs(updatedConducteurs);
    console.log(`Rame ${selectedRame} affectée à ${selectedConducteur.nom}`);
    handleCloseDialog();
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const conducteursSansRame = conducteurs.filter((c) => !c.rameAffectee).length;
  const conducteursNonConfirmes = conducteurs.filter((c) => !c.confirme).length;

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography>Chargement de la liste...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 2, mb: 4 }}>
      {/* Header PCC */}
      <Paper elevation={3} sx={{ p: 2, mb: 2, bgcolor: 'warning.main', color: 'white' }}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Box display="flex" alignItems="center" gap={1}>
              <DirectionsBus fontSize="large" />
              <Box>
                <Typography variant="h5">PCC - Affectation des Rames</Typography>
                <Typography variant="body2">
                  {user.nom} {user.prenom} - Date: {new Date().toLocaleDateString('fr-FR')}
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item>
            <Box display="flex" gap={1}>
              <IconButton color="inherit" onClick={loadConducteurs}>
                <Refresh />
              </IconButton>
              <IconButton color="inherit" onClick={handleLogout}>
                <Logout />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Alertes */}
      {conducteursNonConfirmes > 0 && (
        <Alert severity="error" icon={<Warning />} sx={{ mb: 2 }}>
          <strong>⚠️ {conducteursNonConfirmes} conducteur(s) n'ont pas confirmé leur présence !</strong>
        </Alert>
      )}

      {conducteursSansRame > 0 && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          <strong>🚊 {conducteursSansRame} conducteur(s) en attente d'affectation de rame</strong>
        </Alert>
      )}

      {conducteursSansRame === 0 && (
        <Alert severity="success" icon={<CheckCircle />} sx={{ mb: 2 }}>
          Toutes les rames ont été affectées ! ✅
        </Alert>
      )}

      {/* Statistiques rapides */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'primary.light', color: 'white' }}>
            <Typography variant="h4">{conducteurs.length}</Typography>
            <Typography variant="body2">Conducteurs en service</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'success.light', color: 'white' }}>
            <Typography variant="h4">{conducteurs.filter((c) => c.confirme).length}</Typography>
            <Typography variant="body2">Présences confirmées</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'warning.light', color: 'white' }}>
            <Typography variant="h4">{conducteursSansRame}</Typography>
            <Typography variant="body2">Sans rame affectée</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'error.light', color: 'white' }}>
            <Typography variant="h4">{conducteursNonConfirmes}</Typography>
            <Typography variant="body2">Non confirmés</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Tableau des conducteurs */}
      <Paper>
        <Box sx={{ p: 2, bgcolor: 'grey.100' }}>
          <Typography variant="h6">📋 Liste des conducteurs du jour</Typography>
        </Box>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.200' }}>
                <TableCell><strong>Matricule</strong></TableCell>
                <TableCell><strong>Nom & Prénom</strong></TableCell>
                <TableCell><strong>Service</strong></TableCell>
                <TableCell><strong>Heure départ</strong></TableCell>
                <TableCell><strong>Destination</strong></TableCell>
                <TableCell><strong>Présence</strong></TableCell>
                <TableCell><strong>Rame affectée</strong></TableCell>
                <TableCell align="center"><strong>Action</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {conducteurs.map((conducteur) => (
                <TableRow
                  key={conducteur.id}
                  hover
                  sx={{
                    bgcolor: !conducteur.confirme ? 'error.light' : 'inherit',
                  }}
                >
                  <TableCell>{conducteur.matricule}</TableCell>
                  <TableCell>
                    <strong>
                      {conducteur.nom} {conducteur.prenom}
                    </strong>
                  </TableCell>
                  <TableCell>
                    <Chip label={conducteur.service} color="primary" size="small" />
                  </TableCell>
                  <TableCell>{conducteur.heureDepart}</TableCell>
                  <TableCell>{conducteur.destination}</TableCell>
                  <TableCell>
                    {conducteur.confirme ? (
                      <Chip label="Confirmé" color="success" size="small" icon={<CheckCircle />} />
                    ) : (
                      <Chip label="Non confirmé" color="error" size="small" icon={<Warning />} />
                    )}
                  </TableCell>
                  <TableCell>
                    {conducteur.rameAffectee ? (
                      <Chip
                        label={conducteur.rameAffectee}
                        color="secondary"
                        size="small"
                        variant="filled"
                      />
                    ) : (
                      <Chip label="Non affecté" size="small" variant="outlined" />
                    )}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      size="small"
                      variant={conducteur.rameAffectee ? 'outlined' : 'contained'}
                      startIcon={<Edit />}
                      onClick={() => handleOpenDialog(conducteur)}
                    >
                      {conducteur.rameAffectee ? 'Modifier' : 'Affecter'}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Dialog d'affectation */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          Affecter une rame à {selectedConducteur?.nom} {selectedConducteur?.prenom}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Service : <strong>{selectedConducteur?.service}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Heure de départ : <strong>{selectedConducteur?.heureDepart}</strong>
            </Typography>
            <FormControl fullWidth sx={{ mt: 2 }}>
              <InputLabel>Sélectionner une rame</InputLabel>
              <Select
                value={selectedRame}
                onChange={(e) => setSelectedRame(e.target.value)}
                label="Sélectionner une rame"
              >
                {ramesDisponibles.map((rame) => (
                  <MenuItem key={rame} value={rame}>
                    🚊 {rame}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Annuler</Button>
          <Button
            onClick={handleAffecterRame}
            variant="contained"
            disabled={!selectedRame}
          >
            Valider l'affectation
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ListeConducteurs;