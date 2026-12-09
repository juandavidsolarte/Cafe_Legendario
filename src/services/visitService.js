import axios from 'axios';
import { API_URL } from './api';

export const VISITS_API_URL = import.meta.env.VITE_VISITS_API_URL || API_URL || '';

const visitApi = axios.create({
  baseURL: VISITS_API_URL,
  timeout: 5000,
  headers: { Accept: 'application/json' },
});

/**
 * Registra una visita en Cafe_Legendario_Back (POST /api/visits).
 * Devuelve null si no hay backend configurado o si falla la conexión.
 */
export async function registerVisit() {
  if (!VISITS_API_URL) return null;
  try {
    const { data } = await visitApi.post('/api/visits');
    return typeof data?.visits === 'number' ? data.visits : null;
  } catch {
    return null;
  }
}

/**
 * Consulta el total de visitas sin incrementar el contador (GET /api/visits).
 */
export async function getVisits() {
  if (!VISITS_API_URL) return null;
  try {
    const { data } = await visitApi.get('/api/visits');
    return typeof data?.visits === 'number' ? data.visits : null;
  } catch {
    return null;
  }
}
