import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import WorkoutList from './WorkoutList';
import WorkoutDetail from './WorkoutDetail';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Pasifik Fitnes — Seguimiento de Entrenamientos</h1>
        <nav>
          <Link to="/" className="nav-link">
            Ver Entrenamientos
          </Link>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<WorkoutList />} />
          <Route path="/workout/:id" element={<WorkoutDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;