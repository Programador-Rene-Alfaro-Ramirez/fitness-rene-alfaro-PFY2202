import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, gql } from '@apollo/client';

export const GET_WORKOUT_DETAILS = gql`
  query GetWorkoutDetails($id: ID!) {
    workoutDetail(id: $id) {
      id
      titulo
      caloriasQuemadas
      ejercicios {
        nombre
        repeticiones
      }
    }
  }
`;

function WorkoutDetail() {
  const { id } = useParams();
  const { loading, error, data } = useQuery(GET_WORKOUT_DETAILS, {
    variables: { id },
  });

  if (loading) {
    return <p>Cargando detalles del entrenamiento...</p>;
  }

  if (error) {
    return (
      <div className="detail-card">
        <p className="error-msg">Error: {error.message}</p>
        <Link to="/" className="btn-link">
          Volver al listado
        </Link>
      </div>
    );
  }

  const { workoutDetail } = data;

  return (
    <section className="detail-card">
      <h2>{workoutDetail.titulo}</h2>
      <p className="calories-badge">
        Calorías estimadas: <strong>{workoutDetail.caloriasQuemadas} kcal</strong>
      </p>

      <h3>Ejercicios del Plan</h3>
      <ul className="exercise-list">
        {workoutDetail.ejercicios.map((ej, index) => (
          <li key={index} className="exercise-item">
            <span>{ej.nombre}</span>
            <strong>{ej.repeticiones}</strong>
          </li>
        ))}
      </ul>

      <Link to="/" className="btn-link">
        Volver al listado
      </Link>
    </section>
  );
}

export default WorkoutDetail;