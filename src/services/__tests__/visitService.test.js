import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { mockPost, mockGet } = vi.hoisted(() => ({
  mockPost: vi.fn(),
  mockGet: vi.fn(),
}));

vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => ({
      post: mockPost,
      get: mockGet,
    })),
  },
}));

describe('visitService', () => {
  beforeEach(() => {
    vi.resetModules();
    mockPost.mockReset();
    mockGet.mockReset();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('retorna null sin hacer peticiones cuando no hay URL configurada', async () => {
    vi.stubEnv('VITE_VISITS_API_URL', '');
    vi.stubEnv('VITE_API_URL', '');
    const { registerVisit, getVisits } = await import('../visitService');

    expect(await registerVisit()).toBeNull();
    expect(await getVisits()).toBeNull();
    expect(mockPost).not.toHaveBeenCalled();
    expect(mockGet).not.toHaveBeenCalled();
  });

  it('registra una visita vía POST /api/visits cuando VITE_VISITS_API_URL está definida', async () => {
    vi.stubEnv('VITE_VISITS_API_URL', 'http://localhost:3001');
    mockPost.mockResolvedValue({ data: { visits: 7 } });

    const { registerVisit } = await import('../visitService');
    const result = await registerVisit();

    expect(mockPost).toHaveBeenCalledWith('/api/visits');
    expect(result).toBe(7);
  });

  it('consulta visitas vía GET /api/visits y retorna null si falla la red', async () => {
    vi.stubEnv('VITE_VISITS_API_URL', 'http://localhost:3001');
    mockGet.mockResolvedValueOnce({ data: { visits: 12 } });
    mockGet.mockRejectedValueOnce(new Error('Network error'));

    const { getVisits } = await import('../visitService');
    expect(await getVisits()).toBe(12);
    expect(await getVisits()).toBeNull();
  });
});
