import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import WorkoutDetail, { GET_WORKOUT_DETAILS } from './WorkoutDetail';

// Función auxiliar para renderizar WorkoutDetail con rutas y Apollo MockedProvider
const renderWithRouter = (mocks, route = '/workout/1') => {
  return render(
    <MockedProvider mocks={mocks} addTypename={false}>
      <MemoryRouter initialEntries={[route]}>
        <Routes>
          <Route path="/workout/:id" element={<WorkoutDetail />} />
        </Routes>
      </MemoryRouter>
    </MockedProvider>
  );
};

const successMocks = [
  {
    request: {
      query: GET_WORKOUT_DETAILS,
      variables: { id: '1' },
    },
    result: {
      data: {
        workoutDetail: {
          id: '1',
          titulo: 'Cardio HIIT Intenso',
          caloriasQuemadas: 420,
          ejercicios: [
            { nombre: 'Burpees', repeticiones: '4 series x 15 reps' },
            { nombre: 'Mountain Climbers', repeticiones: '4 series x 30 seg' },
          ],
        },
      },
    },
  },
];

const errorMocks = [
  {
    request: {
      query: GET_WORKOUT_DETAILS,
      variables: { id: '4' },
    },
    error: new Error('No se encontraron detalles para el entrenamiento con ID "4"'),
  },
];

describe('Componente WorkoutDetail', () => {
  test('muestra el mensaje de carga mientras se consultan los detalles GraphQL', () => {
    renderWithRouter(successMocks, '/workout/1');

    expect(
      screen.getByText(/Cargando detalles del entrenamiento/i)
    ).toBeInTheDocument();
  });

  test('renderiza calorías y ejercicios cuando la consulta GraphQL es exitosa', async () => {
    renderWithRouter(successMocks, '/workout/1');

    expect(await screen.findByText('Cardio HIIT Intenso')).toBeInTheDocument();
    expect(screen.getByText(/420 kcal/i)).toBeInTheDocument();
    expect(screen.getByText('Burpees')).toBeInTheDocument();
    expect(screen.getByText('4 series x 15 reps')).toBeInTheDocument();
    expect(screen.getByText('Mountain Climbers')).toBeInTheDocument();
  });

  test('muestra un mensaje de error cuando la consulta GraphQL falla', async () => {
    renderWithRouter(errorMocks, '/workout/4');

    expect(
      await screen.findByText(
        /Error: No se encontraron detalles para el entrenamiento con ID "4"/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Volver al listado/i })
    ).toBeInTheDocument();
  });
});