import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('Componente App', () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      })
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renderiza el encabezado principal y el enlace de navegación', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/Pasifik Fitnes — Seguimiento de Entrenamientos/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /Ver Entrenamientos/i })
    ).toBeInTheDocument();

    expect(await screen.findByText(/Planes de Entrenamiento/i)).toBeInTheDocument();
  });
});