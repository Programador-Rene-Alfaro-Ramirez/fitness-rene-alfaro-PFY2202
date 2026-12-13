/* eslint-disable no-undef */
describe('Pasifik Fitnes - Pruebas E2E con MSW', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('1. Carga el encabezado, el contador y el listado inicial de entrenamientos (REST)', () => {
    cy.contains('h1', 'Pasifik Fitnes — Seguimiento de Entrenamientos').should('be.visible');
    cy.get('nav').contains('Ver Entrenamientos').should('be.visible');
    cy.get('[data-testid="progress-counter"]').should('contain', 'Completados: 1 de 4');
    cy.get('ul.workout-list li').should('have.length', 4);
    cy.contains('Cardio HIIT Intenso').should('be.visible');
    cy.contains('Fuerza Tren Superior').should('be.visible');
  });

  it('2. Filtra entrenamientos por categoría y permite marcar un plan como completado', () => {
    cy.contains('button', 'Fuerza').click();
    cy.contains('Fuerza Tren Superior').should('be.visible');
    cy.contains('Fuerza Tren Inferior').should('be.visible');
    cy.contains('Cardio HIIT Intenso').should('not.exist');

    cy.contains('button', 'Todos').click();
    cy.contains('li', 'Cardio HIIT Intenso')
      .contains('button', 'Marcar completado')
      .click();

    cy.get('[data-testid="progress-counter"]').should('contain', 'Completados: 2 de 4');
  });

  it('3. Navega al detalle de un entrenamiento y muestra ejercicios y calorías (GraphQL)', () => {
    cy.contains('li', 'Cardio HIIT Intenso').contains('Ver detalle').click();

    cy.contains('h2', 'Cardio HIIT Intenso').should('be.visible');
    cy.contains('420 kcal').should('be.visible');
    cy.get('ul.exercise-list li').should('have.length', 3);
    cy.contains('Burpees').should('be.visible');
    cy.contains('4 series x 15 reps').should('be.visible');

    cy.contains('Volver al listado').click();
    cy.contains('h2', 'Planes de Entrenamiento').should('be.visible');
  });

  it('4. Maneja correctamente un error de la API GraphQL al consultar un plan sin detalle', () => {
    cy.contains('li', 'Movilidad y Recuperación').contains('Ver detalle').click();

    cy.contains(
      'Error: No se encontraron detalles para el entrenamiento con ID "4"'
    ).should('be.visible');
    cy.contains('Volver al listado').should('be.visible');
  });

  it('5. Permite registrar un nuevo plan de entrenamiento mediante el formulario (POST REST)', () => {
    cy.get('input[placeholder="Título del entrenamiento"]').type('Pilates Core');
    cy.get('input[placeholder="Duración (ej: 40 min)"]').type('35 min');
    cy.get('select').select('Movilidad');
    cy.contains('button', 'Agregar Plan').click();

    cy.contains('Pilates Core').should('be.visible');
    cy.contains('35 min').should('be.visible');
  });
});