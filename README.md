Pasifik Fitnes — Seguimiento de Entrenamientos

Aplicación web desarrollada en React para la Evaluación Sumativa 3 (Semana 8) de la asignatura Desarrollo Frontend II (PFY2202) en Duoc UC. Permite explorar, filtrar, registrar y hacer seguimiento de planes de entrenamiento, integrando servicios simulados REST y GraphQL mediante MSW, junto con pruebas unitarias (Jest + React Testing Library), pruebas End-to-End (Cypress) y control de calidad con ESLint.

Funcionalidades Principales

Listado de entrenamientos (API REST mock): Consulta GET /api/workouts para mostrar título, duración y categoría de cada plan.

Registro de nuevos planes (API REST mock): Formulario validado que envía POST /api/workouts para incorporar nuevos entrenamientos.

Seguimiento y filtrado: Permite filtrar planes por categoría (Todos, Cardio, Fuerza, Movilidad) y marcar/desmarcar entrenamientos como completados con contador en tiempo real.

Detalle de entrenamiento (API GraphQL mock): Consulta GetWorkoutDetails con Apollo Client para mostrar ejercicios específicos, series/repeticiones y calorías estimadas, incluyendo manejo de estados de carga y error.

Tecnologías Utilizadas

React (Create React App) y React Router DOM v6

Apollo Client + GraphQL

Mock Service Worker (MSW v2) para simular endpoints REST y GraphQL

Jest y React Testing Library (RTL) para pruebas unitarias y cobertura

Cypress para pruebas End-to-End (E2E)

ESLint (react-app, react-app/jest y reglas personalizadas en package.json)

Estructura del Proyecto

├── cypress/
│   └── e2e/
│       └── fitness.cy.js       # 5 pruebas E2E de flujos completos
├── public/
│   └── mockServiceWorker.js    # Service Worker de MSW
├── src/
│   ├── mocks/
│   │   ├── browser.js          # Configuración del worker de MSW
│   │   └── handlers.js         # Mocks REST (GET/POST) y GraphQL
│   ├── App.js                  # Enrutamiento y navegación principal
│   ├── App.test.js             # Pruebas unitarias de App
│   ├── WorkoutList.js          # Listado, filtros, seguimiento y registro
│   ├── WorkoutList.test.js     # Pruebas unitarias de WorkoutList
│   ├── WorkoutDetail.js        # Detalle GraphQL (ejercicios y calorías)
│   ├── WorkoutDetail.test.js   # Pruebas unitarias de WorkoutDetail
│   ├── index.js                # Inicialización de MSW y ApolloProvider
│   └── index.css               # Estilos y paleta de colores Pasifik Fitnes
└── package.json                # Dependencias, configuración de ESLint y Jest


Instalación y Ejecución

1. Instalar dependencias

npm install


2. Iniciar la aplicación en modo desarrollo

npm start


La aplicación quedará disponible en http://localhost:3000.

3. Ejecutar pruebas unitarias y reporte de cobertura (Jest + RTL)

npm test -- --coverage --watchAll=false


Suites ejecutadas: 3 (App.test.js, WorkoutList.test.js, WorkoutDetail.test.js) — 11 pruebas aprobadas.

Cobertura alcanzada: 100% en Sentencias (% Stmts), Ramas (% Branch), Funciones (% Funcs) y Líneas (% Lines).

4. Ejecutar pruebas End-to-End (Cypress)

Con el servidor corriendo en una terminal (npm start), abre una segunda terminal y ejecuta:

npx cypress open


Selecciona E2E Testing, elige el navegador y ejecuta el archivo cypress/e2e/fitness.cy.js (5 pruebas E2E cubriendo carga inicial REST, filtrado y seguimiento, detalle GraphQL, manejo de errores GraphQL y registro mediante formulario).

Autor

René Alfredo Alfaro Ramírez

Desarrollo Frontend II (PFY2202) — Duoc UC Online