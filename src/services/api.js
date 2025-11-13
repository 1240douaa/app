import axios from 'axios';

// URL du backend Flask (à modifier selon ton config)
const API_URL = 'http://localhost:5000/api';

// Instance axios avec configuration par défaut
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token JWT à chaque requête
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// === AUTHENTIFICATION ===
export const login = (credentials) => api.post('/auth/login', credentials);
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// === BULLETINS (Conducteur) ===
export const getBulletinConducteur = (conducteurId, date) => 
  api.get(`/bulletins/conducteur/${conducteurId}`, { params: { date } });

export const confirmerPresence = (bulletinId) => 
  api.post(`/bulletins/${bulletinId}/confirmer`);

// === AFFECTATION RAMES (PCC) ===
export const getListeConducteursJour = (date) => 
  api.get('/pcc/conducteurs', { params: { date } });

export const affecterRame = (data) => 
  api.post('/pcc/affecter-rame', data);

// === PLANNINGS (Ingénieur) ===
export const creerBulletin = (data) => 
  api.post('/bulletins', data);

export const modifierBulletin = (bulletinId, data) => 
  api.put(`/bulletins/${bulletinId}`, data);

export const getConducteursEnService = (date) => 
  api.get('/plannings/conducteurs-service', { params: { date } });

// === PERMUTATIONS (Superviseur) ===
export const demanderPermutation = (data) => 
  api.post('/permutations', data);

export const validerPermutation = (permutationId, statut) => 
  api.put(`/permutations/${permutationId}`, { statut });

export const getPermutationsEnAttente = () => 
  api.get('/permutations/en-attente');

// === NOTIFICATIONS ===
export const getNotifications = (userId) => 
  api.get(`/notifications/${userId}`);

export const marquerNotificationLue = (notifId) => 
  api.put(`/notifications/${notifId}/lire`);

// === STATISTIQUES (Superviseur/Chef) ===
export const getStatistiques = (params) => 
  api.get('/statistiques', { params });

export default api;