import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Footer from '../Footer';

const mockRegisterVisit = vi.fn();

vi.mock('../../services/visitService', () => ({
  registerVisit: () => mockRegisterVisit(),
}));

describe('Footer', () => {
  beforeEach(() => {
    mockRegisterVisit.mockReset();
  });

  it('muestra el contador de visitas cuando la API responde con un número', async () => {
    mockRegisterVisit.mockResolvedValue(42);

    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('visit-counter')).toHaveTextContent('Visitas registradas: 42');
    });
  });

  it('no muestra el contador si la API retorna null', async () => {
    mockRegisterVisit.mockResolvedValue(null);

    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(mockRegisterVisit).toHaveBeenCalledTimes(1);
    });
    expect(screen.queryByTestId('visit-counter')).not.toBeInTheDocument();
  });
});
