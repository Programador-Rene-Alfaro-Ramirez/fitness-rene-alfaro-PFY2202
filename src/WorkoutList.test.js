import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import WorkoutList from './WorkoutList';

const mockWorkouts = [
  {
    id: '1',
    titulo: 'Cardio HIIT Intenso',
    duracion: '30 min',
    categoria: 'Cardio',
    completado: false,
  },
  {
    id: '2',
    titulo: 'Fuerza Tren Superior',
    duracion: '45 min',
    categoria: 'Fuerza',
    completado: true,
  },
];

describe('Componente WorkoutList', () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockWorkouts),
      })
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('muestra el listado de entrenamientos obtenidos desde la API REST', async () => {
    render(
      <MemoryRouter>
        <WorkoutList />
      </MemoryRouter>
    );

    expect(screen.getByText(/Cargando entrenamientos/i)).toBeInTheDocument();

    expect(await screen.findByText('Cardio HIIT Intenso')).toBeInTheDocument();
    expect(screen.getByText('Fuerza Tren Superior')).toBeInTheDocument();
    expect(screen.getByTestId('progress-counter')).toHaveTextContent(
      'Completados: 1 de 2'
    );
  });

  test('filtra los entrenamientos al seleccionar una categoría', async () => {
    render(
      <MemoryRouter>
        <WorkoutList />
      </MemoryRouter>
    );

    await screen.findByText('Cardio HIIT Intenso');

    fireEvent.click(screen.getByRole('button', { name: 'Cardio' }));
    expect(screen.getByText('Cardio HIIT Intenso')).toBeInTheDocument();
    expect(screen.queryByText('Fuerza Tren Superior')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Todos' }));
    expect(screen.getByText('Fuerza Tren Superior')).toBeInTheDocument();
  });

  test('permite marcar y desmarcar un entrenamiento como completado', async () => {
    render(
      <MemoryRouter>
        <WorkoutList />
      </MemoryRouter>
    );

    await screen.findByText('Cardio HIIT Intenso');

    const toggleBtn = screen.getByRole('button', { name: /Marcar completado/i });
    fireEvent.click(toggleBtn);

    expect(screen.getByTestId('progress-counter')).toHaveTextContent(
      'Completados: 2 de 2'
    );
  });

  test('muestra error de validación si se intenta agregar un plan vacío', async () => {
    render(
      <MemoryRouter>
        <WorkoutList />
      </MemoryRouter>
    );

    await screen.findByText('Cardio HIIT Intenso');

    fireEvent.click(screen.getByRole('button', { name: /Agregar Plan/i }));

    expect(
      screen.getByText(/Debes completar el título y la duración/i)
    ).toBeInTheDocument();
  });

  test('registra un nuevo entrenamiento mediante POST y lo agrega a la lista', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockWorkouts),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({
            id: '3',
            titulo: 'Yoga Matutino',
            duracion: '25 min',
            categoria: 'Movilidad',
            completado: false,
          }),
      });

    render(
      <MemoryRouter>
        <WorkoutList />
      </MemoryRouter>
    );

    await screen.findByText('Cardio HIIT Intenso');

    fireEvent.change(screen.getByLabelText(/Título del entrenamiento/i), {
      target: { value: 'Yoga Matutino' },
    });
    fireEvent.change(screen.getByLabelText(/Duración/i), {
      target: { value: '25 min' },
    });
    fireEvent.change(screen.getByLabelText(/Categoría/i), {
      target: { value: 'Movilidad' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Agregar Plan/i }));

    expect(await screen.findByText('Yoga Matutino')).toBeInTheDocument();
    expect(screen.getByTestId('progress-counter')).toHaveTextContent(
      'Completados: 1 de 3'
    );
  });

  test('muestra un mensaje de error si falla el registro de un nuevo plan', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockWorkouts),
      })
      .mockResolvedValueOnce({
        ok: false,
      });

    render(
      <MemoryRouter>
        <WorkoutList />
      </MemoryRouter>
    );

    await screen.findByText('Cardio HIIT Intenso');

    fireEvent.change(screen.getByLabelText(/Título del entrenamiento/i), {
      target: { value: 'Plan Fallido' },
    });
    fireEvent.change(screen.getByLabelText(/Duración/i), {
      target: { value: '15 min' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Agregar Plan/i }));

    expect(
      await screen.findByText(/No se pudo registrar el entrenamiento/i)
    ).toBeInTheDocument();
  });

  test('muestra un mensaje de error cuando falla la carga inicial de la API REST', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
      })
    );

    render(
      <MemoryRouter>
        <WorkoutList />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Error: Error al cargar los entrenamientos/i)
      ).toBeInTheDocument();
    });
  });
});