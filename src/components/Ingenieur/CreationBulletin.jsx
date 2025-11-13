import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Alert,
  Tabs,
  Tab,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Save,
  Close,
  Logout,
  DirectionsBus,
  CalendarToday,
  PersonAdd,
  Refresh,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const CreationBulletin = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // États principaux
  const [currentTab, setCurrentTab] = useState(0);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [conducteursEnService, setConducteursEnService] = useState([]);
  const [bulletinsExistants, setBulletinsExistants] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);

  // États du formulaire
  const [formData, setFormData] = useState({
    conducteurId: '',
    service: '',
    heureDebut: '',
    heureFin: '',
    pauseDebut: '',
    pauseFin: '',
    courses: [],
  });

  // État pour ajouter une course
  const [nouvelleCourse, setNouvelleCourse] = useState({
    numero: '',
    origine: '',
    destination: '',
    heureDepart: '',
  });

  const stations = ['ZOU1', 'ZOU2', 'UAM', 'BAM', 'SD-18', 'SD-07', 'SD-10'];
  const services = ['S04', 'S22', 'S33', 'SV-01', 'SV-02', 'VD-21'];

  useEffect(() => {
    loadConducteursEnService();
    loadBulletinsExistants();
  }, [selectedDate]);

  const loadConducteursEnService = () => {
    // Simulation - À remplacer par : getConducteursEnService(selectedDate)
    setTimeout(() => {
      const fakeConducteurs = [
        { id: 1, matricule: 'C001', nom: 'BENALI', prenom: 'Ahmed', aBulletin: false },
        { id: 2, matricule: 'C002', nom: 'MANSOURI', prenom: 'Fatima', aBulletin: true },
        { id: 3, matricule: 'C003', nom: 'KHELIFI', prenom: 'Rachid', aBulletin: false },
        { id: 4, matricule: 'C004', nom: 'BOUTELDJA', prenom: 'Samia', aBulletin: false },
        { id: 5, matricule: 'C005', nom: 'ZERROUKI', prenom: 'Karim', aBulletin: true },
      ];
      setConducteursEnService(fakeConducteurs);
    }, 500);
  };

  const loadBulletinsExistants = () => {
    // Simulation - À remplacer par : getBulletins(selectedDate)
    setTimeout(() => {
      const fakeBulletins = [
        {
          id: 1,
          conducteurId: 2,
          conducteur: 'MANSOURI Fatima',
          matricule: 'C002',
          service: 'S04',
          heureDebut: '07:14:00',
          heureFin: '14:20:00',
          nbCourses: 10,
        },
        {
          id: 2,
          conducteurId: 5,
          conducteur: 'ZERROUKI Karim',
          matricule: 'C005',
          service: 'S22',
          heureDebut: '08:00:00',
          heureFin: '15:30:00',
          nbCourses: 8,
        },
      ];
      setBulletinsExistants(fakeBulletins);
    }, 500);
  };

  const handleOpenDialog = (bulletin = null) => {
    if (bulletin) {
      // Mode édition
      setEditMode(true);
      setFormData({
        id: bulletin.id,
        conducteurId: bulletin.conducteurId,
        service: bulletin.service,
        heureDebut: bulletin.heureDebut,
        heureFin: bulletin.heureFin,
        pauseDebut: '11:45',
        pauseFin: '12:15',
        courses: [],
      });
    } else {
      // Mode création
      setEditMode(false);
      setFormData({
        conducteurId: '',
        service: '',
        heureDebut: '',
        heureFin: '',
        pauseDebut: '',
        pauseFin: '',
        courses: [],
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setFormData({
      conducteurId: '',
      service: '',
      heureDebut: '',
      heureFin: '',
      pauseDebut: '',
      pauseFin: '',
      courses: [],
    });
    setNouvelleCourse({ numero: '', origine: '', destination: '', heureDepart: '' });
  };

  const handleAjouterCourse = () => {
    if (nouvelleCourse.numero && nouvelleCourse.origine && nouvelleCourse.destination && nouvelleCourse.heureDepart) {
      const newCourses = [...formData.courses, { ...nouvelleCourse, id: Date.now() }];
      
      // Tri des courses par heure
      newCourses.sort((a, b) => a.heureDepart.localeCompare(b.heureDepart));
      
      // Calcul automatique des horaires
      const heureDebut = newCourses.length > 0 ? newCourses[0].heureDepart : '';
      const heureFin = newCourses.length > 0 ? newCourses[newCourses.length - 1].heureDepart : '';
      
      setFormData({
        ...formData,
        courses: newCourses,
        heureDebut: heureDebut,
        heureFin: heureFin,
      });
      setNouvelleCourse({ numero: '', origine: '', destination: '', heureDepart: '' });
    }
  };

  const handleSupprimerCourse = (courseId) => {
    const newCourses = formData.courses.filter((c) => c.id !== courseId);
    
    // Recalcul des horaires après suppression
    const heureDebut = newCourses.length > 0 ? newCourses[0].heureDepart : '';
    const heureFin = newCourses.length > 0 ? newCourses[newCourses.length - 1].heureDepart : '';
    
    setFormData({
      ...formData,
      courses: newCourses,
      heureDebut: heureDebut,
      heureFin: heureFin,
    });
  };

  const handleSaveBulletin = () => {
    // TODO: Appel API creerBulletin(formData) ou modifierBulletin(formData)
    console.log('Bulletin sauvegardé:', formData);
    
    // Mise à jour locale
    const conducteur = conducteursEnService.find((c) => c.id === formData.conducteurId);
    const nouveauBulletin = {
      id: editMode ? formData.id : Date.now(),
      conducteurId: formData.conducteurId,
      conducteur: `${conducteur.nom} ${conducteur.prenom}`,
      matricule: conducteur.matricule,
      service: formData.service,
      heureDebut: formData.heureDebut,
      heureFin: formData.heureFin,
      nbCourses: formData.courses.length,
    };

    if (editMode) {
      setBulletinsExistants(bulletinsExistants.map((b) => (b.id === formData.id ? nouveauBulletin : b)));
    } else {
      setBulletinsExistants([...bulletinsExistants, nouveauBulletin]);
    }

    handleCloseDialog();
    loadConducteursEnService();
  };

  const handleDeleteBulletin = (bulletinId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce bulletin ?')) {
      // TODO: Appel API supprimerBulletin(bulletinId)
      setBulletinsExistants(bulletinsExistants.filter((b) => b.id !== bulletinId));
      loadConducteursEnService();
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const conducteursSansBulletin = conducteursEnService.filter((c) => !c.aBulletin);

  return (
    <Container maxWidth="xl" sx={{ mt: 2, mb: 4 }}>
      {/* Header */}
      <Paper elevation={3} sx={{ p: 2, mb: 2, bgcolor: 'success.main', color: 'white' }}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Box display="flex" alignItems="center" gap={1}>
              <DirectionsBus fontSize="large" />
              <Box>
                <Typography variant="h5">Ingénieur de Conception - Gestion des Plannings</Typography>
                <Typography variant="body2">
                  {user.nom} {user.prenom}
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

      {/* Sélection de la date */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              type="date"
              label="Date du planning"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Button
              variant="contained"
              startIcon={<Refresh />}
              onClick={() => {
                loadConducteursEnService();
                loadBulletinsExistants();
              }}
            >
              Actualiser
            </Button>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display="flex" gap={1} justifyContent="flex-end">
              <Chip label={`${conducteursEnService.length} conducteurs en service`} color="primary" />
              <Chip label={`${bulletinsExistants.length} bulletins créés`} color="success" />
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Alertes */}
      {conducteursSansBulletin.length > 0 && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          ⚠️ <strong>{conducteursSansBulletin.length} conducteur(s) sans bulletin pour cette date</strong>
        </Alert>
      )}

      {/* Onglets */}
      <Paper sx={{ mb: 2 }}>
        <Tabs value={currentTab} onChange={(e, val) => setCurrentTab(val)}>
          <Tab label="📋 Bulletins existants" />
          <Tab label="👥 Conducteurs en service" />
        </Tabs>
      </Paper>

      {/* Onglet 1 : Bulletins existants */}
      {currentTab === 0 && (
        <Paper>
          <Box sx={{ p: 2, bgcolor: 'grey.100', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">📋 Bulletins du {new Date(selectedDate).toLocaleDateString('fr-FR')}</Typography>
            <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenDialog()}>
              Créer un bulletin
            </Button>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'grey.200' }}>
                  <TableCell><strong>Matricule</strong></TableCell>
                  <TableCell><strong>Conducteur</strong></TableCell>
                  <TableCell><strong>Service</strong></TableCell>
                  <TableCell><strong>Début</strong></TableCell>
                  <TableCell><strong>Fin</strong></TableCell>
                  <TableCell><strong>Nb courses</strong></TableCell>
                  <TableCell align="center"><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {bulletinsExistants.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      <Typography color="text.secondary">Aucun bulletin créé pour cette date</Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  bulletinsExistants.map((bulletin) => (
                    <TableRow key={bulletin.id} hover>
                      <TableCell>{bulletin.matricule}</TableCell>
                      <TableCell><strong>{bulletin.conducteur}</strong></TableCell>
                      <TableCell><Chip label={bulletin.service} color="primary" size="small" /></TableCell>
                      <TableCell>{bulletin.heureDebut}</TableCell>
                      <TableCell>{bulletin.heureFin}</TableCell>
                      <TableCell>{bulletin.nbCourses} courses</TableCell>
                      <TableCell align="center">
                        <IconButton size="small" color="primary" onClick={() => handleOpenDialog(bulletin)}>
                          <Edit />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDeleteBulletin(bulletin.id)}>
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* Onglet 2 : Conducteurs en service */}
      {currentTab === 1 && (
        <Paper>
          <Box sx={{ p: 2, bgcolor: 'grey.100' }}>
            <Typography variant="h6">👥 Conducteurs en service (selon programme annuel)</Typography>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'grey.200' }}>
                  <TableCell><strong>Matricule</strong></TableCell>
                  <TableCell><strong>Nom & Prénom</strong></TableCell>
                  <TableCell><strong>Statut bulletin</strong></TableCell>
                  <TableCell align="center"><strong>Action</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {conducteursEnService.map((conducteur) => (
                  <TableRow key={conducteur.id} hover>
                    <TableCell>{conducteur.matricule}</TableCell>
                    <TableCell>
                      <strong>{conducteur.nom} {conducteur.prenom}</strong>
                    </TableCell>
                    <TableCell>
                      {conducteur.aBulletin ? (
                        <Chip label="Bulletin créé" color="success" size="small" />
                      ) : (
                        <Chip label="Sans bulletin" color="warning" size="small" />
                      )}
                    </TableCell>
                    <TableCell align="center">
                      {!conducteur.aBulletin && (
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<PersonAdd />}
                          onClick={() => {
                            setFormData({ ...formData, conducteurId: conducteur.id });
                            handleOpenDialog();
                          }}
                        >
                          Créer bulletin
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* Dialog Création/Modification */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editMode ? 'Modifier le bulletin' : 'Créer un nouveau bulletin'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {/* Sélection conducteur */}
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Conducteur</InputLabel>
                <Select
                  value={formData.conducteurId}
                  onChange={(e) => setFormData({ ...formData, conducteurId: e.target.value })}
                  label="Conducteur"
                  disabled={editMode}
                >
                  {conducteursEnService.map((c) => (
                    <MenuItem key={c.id} value={c.id}>
                      {c.matricule} - {c.nom} {c.prenom}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Service */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Service</InputLabel>
                <Select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  label="Service"
                >
                  {services.map((s) => (
                    <MenuItem key={s} value={s}>{s}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Horaires */}
            <Grid item xs={6} md={3}>
              <TextField
                fullWidth
                type="time"
                label="Heure début"
                value={formData.heureDebut}
                onChange={(e) => setFormData({ ...formData, heureDebut: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                fullWidth
                type="time"
                label="Heure fin"
                value={formData.heureFin}
                onChange={(e) => setFormData({ ...formData, heureFin: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            {/* Pause */}
            <Grid item xs={6}>
              <TextField
                fullWidth
                type="time"
                label="Pause début"
                value={formData.pauseDebut}
                onChange={(e) => setFormData({ ...formData, pauseDebut: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                type="time"
                label="Pause fin"
                value={formData.pauseFin}
                onChange={(e) => setFormData({ ...formData, pauseFin: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            {/* Section ajout de course */}
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }}>
                <Typography variant="body2" color="text.secondary">Ajouter des courses</Typography>
              </Divider>
            </Grid>

            <Grid item xs={3}>
              <FormControl fullWidth size="small">
                <InputLabel>N° Course</InputLabel>
                <Select
                  value={nouvelleCourse.numero}
                  onChange={(e) => setNouvelleCourse({ ...nouvelleCourse, numero: e.target.value })}
                  label="N° Course"
                >
                  {services.map((s) => (
                    <MenuItem key={s} value={s}>{s}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Origine</InputLabel>
                <Select
                  value={nouvelleCourse.origine}
                  onChange={(e) => setNouvelleCourse({ ...nouvelleCourse, origine: e.target.value })}
                  label="Origine"
                >
                  {stations.map((st) => (
                    <MenuItem key={st} value={st}>{st}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Destination</InputLabel>
                <Select
                  value={nouvelleCourse.destination}
                  onChange={(e) => setNouvelleCourse({ ...nouvelleCourse, destination: e.target.value })}
                  label="Destination"
                >
                  {stations.map((st) => (
                    <MenuItem key={st} value={st}>{st}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={2}>
              <TextField
                fullWidth
                size="small"
                type="time"
                label="H. départ"
                value={nouvelleCourse.heureDepart}
                onChange={(e) => setNouvelleCourse({ ...nouvelleCourse, heureDepart: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={1}>
              <Button fullWidth variant="contained" onClick={handleAjouterCourse}>
                <Add />
              </Button>
            </Grid>

            {/* Liste des courses ajoutées */}
            {formData.courses.length > 0 && (
              <Grid item xs={12}>
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ bgcolor: 'grey.100' }}>
                        <TableCell>Course</TableCell>
                        <TableCell>Origine</TableCell>
                        <TableCell>Destination</TableCell>
                        <TableCell>H. départ</TableCell>
                        <TableCell></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {formData.courses.map((course) => (
                        <TableRow key={course.id}>
                          <TableCell>{course.numero}</TableCell>
                          <TableCell>{course.origine}</TableCell>
                          <TableCell>{course.destination}</TableCell>
                          <TableCell>{course.heureDepart}</TableCell>
                          <TableCell>
                            <IconButton size="small" color="error" onClick={() => handleSupprimerCourse(course.id)}>
                              <Delete />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            )}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} startIcon={<Close />}>
            Annuler
          </Button>
          <Button
            onClick={handleSaveBulletin}
            variant="contained"
            startIcon={<Save />}
            disabled={!formData.conducteurId || !formData.service || formData.courses.length === 0}
          >
            {editMode ? 'Modifier' : 'Créer'} le bulletin
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default CreationBulletin;