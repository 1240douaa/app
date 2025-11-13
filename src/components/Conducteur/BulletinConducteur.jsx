import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Alert,
  Card,
  CardContent,
  Divider,
  IconButton,
} from '@mui/material';
import {
  CheckCircle,
  DirectionsBus,
  Schedule,
  Info,
  Logout,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const BulletinConducteur = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [bulletin, setBulletin] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulation de chargement du bulletin
    // À remplacer par un appel API : getBulletinConducteur(user.id, new Date())
    setTimeout(() => {
      const fakeBulletin = {
        date: '23/10/2025',
        service: '30',
        matricule: user.matricule,
        conducteur: `${user.nom} ${user.prenom}`,
        heureDebutService: '07:14:00',
        heureFinService: '14:20:00',
        pause: {
          debut: '11:45',
          fin: '12:15',
        },
        rameAffectee: '15', // Numéro de rame affecté par le PCC
        courses: [
          { numero: 'S04', origine: 'ZOU1', destination: 'UAM', heureDepart: '07:14:00' },
          { numero: 'S04', origine: 'UAM', destination: 'BAM', heureDepart: '07:46:00' },
          { numero: 'S04', origine: 'BAM', destination: 'ZOU1', heureDepart: '08:48:00' },
          { numero: 'S04', origine: 'ZOU1', destination: 'UAM', heureDepart: '09:37:00' },
          { numero: 'S04', origine: 'UAM', destination: 'BAM', heureDepart: '10:11:00' },
          { numero: 'S04', origine: 'BAM', destination: 'ZOU1', heureDepart: '11:16:30' },
          // Pause 11:45 - 12:15
          { numero: 'S22', origine: 'ZOU1', destination: 'ZOU2', heureDepart: '12:18:30' },
          { numero: 'S33', origine: 'UAM', destination: 'ZOU2', heureDepart: '12:52:00' },
          { numero: 'S33', origine: 'ZOU1', destination: 'ZOU2', heureDepart: '13:46:30' },
          { numero: 'S33', origine: 'UAM', destination: 'ZOU2', heureDepart: '14:20:00' },
        ],
        statut: 'planifie', // planifie, confirme, absent
      };
      setBulletin(fakeBulletin);
      setLoading(false);
    }, 1000);
  }, [user]);

  const handleConfirm = () => {
    setConfirmed(true);
    // TODO: Appel API confirmerPresence(bulletin.id)
    console.log('Présence confirmée');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography>Chargement du bulletin...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      {/* Header avec infos conducteur */}
      <Paper elevation={3} sx={{ p: 2, mb: 2, bgcolor: 'primary.main', color: 'white' }}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Box display="flex" alignItems="center" gap={1}>
              <DirectionsBus fontSize="large" />
              <Box>
                <Typography variant="h5">SETRAM - Bulletin de Service</Typography>
                <Typography variant="body2">
                  {bulletin.conducteur} - Matricule: {bulletin.matricule}
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item>
            <IconButton color="inherit" onClick={handleLogout}>
              <Logout />
            </IconButton>
          </Grid>
        </Grid>
      </Paper>

      {/* Alerte confirmation */}
      {!confirmed ? (
        <Alert
          severity="warning"
          action={
            <Button color="inherit" size="small" onClick={handleConfirm}>
              Confirmer maintenant
            </Button>
          }
          sx={{ mb: 2 }}
        >
          <strong>Action requise :</strong> Confirmez votre présence pour aujourd'hui
        </Alert>
      ) : (
        <Alert severity="success" icon={<CheckCircle />} sx={{ mb: 2 }}>
          Présence confirmée pour le {bulletin.date}
        </Alert>
      )}

      {/* Informations principales */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Date de service
              </Typography>
              <Typography variant="h6">{bulletin.date}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Service n°
              </Typography>
              <Typography variant="h6" color="primary">
                SERVICE {bulletin.service}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Rame affectée
              </Typography>
              <Typography variant="h6" color="secondary">
                {bulletin.rameAffectee || 'En attente'}
              </Typography>
              {!bulletin.rameAffectee && (
                <Typography variant="caption" color="warning.main">
                  Le PCC affectera la rame au départ
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Horaires de service */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="h6" gutterBottom>
          <Schedule sx={{ mr: 1, verticalAlign: 'middle' }} />
          Horaires de service
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography variant="body2" color="text.secondary">
              Début de service
            </Typography>
            <Typography variant="h6">{bulletin.heureDebutService}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="body2" color="text.secondary">
              Fin de service
            </Typography>
            <Typography variant="h6">{bulletin.heureFinService}</Typography>
          </Grid>
        </Grid>
        <Box sx={{ mt: 2, p: 1.5, bgcolor: 'info.light', borderRadius: 1 }}>
          <Typography variant="body2">
            <strong>⏸️ Pause :</strong> {bulletin.pause.debut} - {bulletin.pause.fin}
          </Typography>
        </Box>
      </Paper>

      {/* Tableau des courses */}
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          📋 Détail des courses
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.100' }}>
                <TableCell><strong>N° Course</strong></TableCell>
                <TableCell><strong>Origine</strong></TableCell>
                <TableCell><strong>Destination</strong></TableCell>
                <TableCell><strong>Heure départ</strong></TableCell>
                <TableCell><strong>Statut</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {bulletin.courses.map((course, index) => {
                const isPause =
                  index > 0 &&
                  bulletin.courses[index - 1].heureDepart < bulletin.pause.debut.replace(':', '') &&
                  course.heureDepart > bulletin.pause.fin.replace(':', '');

                return (
                  <React.Fragment key={index}>
                    {isPause && (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ bgcolor: 'warning.light' }}>
                          <strong>⏸️ PAUSE : {bulletin.pause.debut} - {bulletin.pause.fin}</strong>
                        </TableCell>
                      </TableRow>
                    )}
                    <TableRow hover>
                      <TableCell>
                        <Chip label={course.numero} color="primary" size="small" />
                      </TableCell>
                      <TableCell>{course.origine}</TableCell>
                      <TableCell>{course.destination}</TableCell>
                      <TableCell>{course.heureDepart}</TableCell>
                      <TableCell>
                        <Chip label="Prévu" size="small" variant="outlined" />
                      </TableCell>
                    </TableRow>
                  </React.Fragment>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Actions */}
      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
        {!confirmed && (
          <Button
            variant="contained"
            size="large"
            startIcon={<CheckCircle />}
            onClick={handleConfirm}
          >
            Confirmer ma présence
          </Button>
        )}
        <Button variant="outlined" startIcon={<Info />}>
          Signaler un problème
        </Button>
      </Box>

      {/* Note */}
      <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
        <Typography variant="caption" color="text.secondary">
          📌 Ce bulletin est conforme au planning établi. En cas de modification, vous serez
          notifié immédiatement. Pour toute question, contactez votre superviseur.
        </Typography>
      </Box>
    </Container>
  );
};

export default BulletinConducteur;