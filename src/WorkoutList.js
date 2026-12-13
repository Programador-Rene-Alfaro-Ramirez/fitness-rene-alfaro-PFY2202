import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function WorkoutList() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  // Estado del formulario para registrar nuevos entrenamientos
  const [titulo, setTitulo] = useState('');
  const [duracion, setDuracion] = useState('');
  const [categoria, setCategoria] = useState('Cardio');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    fetch('/api/workouts')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Error al cargar los entrenamientos');
        }
        return res.json();
      })
      .then((data) => {
        setWorkouts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleToggleCompleted = (id) => {
    setWorkouts((prev) =>
      prev.map((w) => (w.id === id ? { ...w, completado: !w.completado } : w))
    );
  };

  const handleAddWorkout = async (e) => {
    e.preventDefault();
    if (!titulo.trim() || !duracion.trim()) {
      setFormError('Debes completar el título y la duración');
      return;
    }
    setFormError('');

    try {
      const response = await fetch('/api/workouts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titulo: titulo.trim(),
          duracion: duracion.trim(),
          categoria,
        }),
      });
      if (!response.ok) {
        throw new Error('No se pudo registrar el entrenamiento');
      }
      const created = await response.json();
      setWorkouts((prev) => [...prev, created]);
      setTitulo('');
      setDuracion('');
      setCategoria('Cardio');
    } catch (err) {
      setFormError(err.message);
    }
  };

  const filteredWorkouts =
    selectedCategory === 'Todos'
      ? workouts
      : workouts.filter((w) => w.categoria === selectedCategory);

  const completedCount = workouts.filter((w) => w.completado).length;

  return (
    <section>
      <div className="summary-bar">
        <h2>Planes de Entrenamiento</h2>
        <p data-testid="progress-counter">
          Completados: {completedCount} de {workouts.length}
        </p>
      </div>

      {/* Formulario de registro */}
      <form onSubmit={handleAddWorkout} className="workout-form">
        <h3>Registrar Nuevo Entrenamiento</h3>
        <div className="form-grid">
          <input
            type="text"
            placeholder="Título del entrenamiento"
            aria-label="Título del entrenamiento"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />
          <input
            type="text"
            placeholder="Duración (ej: 40 min)"
            aria-label="Duración"
            value={duracion}
            onChange={(e) => setDuracion(e.target.value)}
          />
          <select
            aria-label="Categoría"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="Cardio">Cardio</option>
            <option value="Fuerza">Fuerza</option>
            <option value="Movilidad">Movilidad</option>
          </select>
          <button type="submit" className="btn-primary">
            Agregar Plan
          </button>
        </div>
        {formError && <p className="error-msg">{formError}</p>}
      </form>

      {/* Filtros por categoría */}
      <div className="filter-bar">
        {['Todos', 'Cardio', 'Fuerza', 'Movilidad'].map((cat) => (
          <button
            key={cat}
            type="button"
            className={selectedCategory === cat ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && <p>Cargando entrenamientos...</p>}
      {error && <p className="error-msg">Error: {error}</p>}

      {!loading && !error && (
        <ul className="workout-list">
          {filteredWorkouts.map((workout) => (
            <li
              key={workout.id}
              className={`workout-card ${workout.completado ? 'completed' : ''}`}
            >
              <div>
                <h3>{workout.titulo}</h3>
                <p>
                  <strong>Categoría:</strong> {workout.categoria} |{' '}
                  <strong>Duración:</strong> {workout.duracion}
                </p>
              </div>
              <div className="card-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => handleToggleCompleted(workout.id)}
                >
                  {workout.completado ? 'Completado' : 'Marcar completado'}
                </button>
                <Link to={`/workout/${workout.id}`} className="btn-link">
                  Ver detalle
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default WorkoutList;