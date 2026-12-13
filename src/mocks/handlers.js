import { http, graphql, HttpResponse } from 'msw';

// Datos iniciales para la API REST (listado de entrenamientos)
let workouts = [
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
    completado: false,
  },
  {
    id: '3',
    titulo: 'Fuerza Tren Inferior',
    duracion: '50 min',
    categoria: 'Fuerza',
    completado: true,
  },
  {
    id: '4',
    titulo: 'Movilidad y Recuperación',
    duracion: '20 min',
    categoria: 'Movilidad',
    completado: false,
  },
];

// Datos detallados para la API GraphQL (ejercicios, repeticiones y calorías)
const workoutDetails = {
  '1': {
    id: '1',
    titulo: 'Cardio HIIT Intenso',
    caloriasQuemadas: 420,
    ejercicios: [
      { nombre: 'Burpees', repeticiones: '4 series x 15 reps' },
      { nombre: 'Mountain Climbers', repeticiones: '4 series x 30 seg' },
      { nombre: 'Saltos de tijera', repeticiones: '4 series x 40 reps' },
    ],
  },
  '2': {
    id: '2',
    titulo: 'Fuerza Tren Superior',
    caloriasQuemadas: 350,
    ejercicios: [
      { nombre: 'Flexiones de brazo', repeticiones: '4 series x 12 reps' },
      { nombre: 'Press de hombros con mancuernas', repeticiones: '4 series x 10 reps' },
      { nombre: 'Remo con mancuerna', repeticiones: '3 series x 12 reps' },
    ],
  },
  '3': {
    id: '3',
    titulo: 'Fuerza Tren Inferior',
    caloriasQuemadas: 480,
    ejercicios: [
      { nombre: 'Sentadillas con barra', repeticiones: '4 series x 10 reps' },
      { nombre: 'Estocadas', repeticiones: '3 series x 12 reps por pierna' },
      { nombre: 'Peso muerto rumano', repeticiones: '4 series x 10 reps' },
    ],
  },
};

export const handlers = [
  // REST: Obtener listado de entrenamientos
  http.get('/api/workouts', () => {
    return HttpResponse.json(workouts);
  }),

  // REST: Registrar un nuevo entrenamiento
  http.post('/api/workouts', async ({ request }) => {
    const nuevo = await request.json();
    const creado = {
      id: String(workouts.length + 1),
      titulo: nuevo.titulo,
      duracion: nuevo.duracion,
      categoria: nuevo.categoria,
      completado: false,
    };
    workouts = [...workouts, creado];

    // Guardamos también un detalle base para que se pueda consultar por GraphQL
    workoutDetails[creado.id] = {
      id: creado.id,
      titulo: creado.titulo,
      caloriasQuemadas: 250,
      ejercicios: [
        { nombre: 'Calentamiento general', repeticiones: '10 minutos' },
        { nombre: 'Circuito principal', repeticiones: '3 series x 12 reps' },
      ],
    };

    return HttpResponse.json(creado, { status: 201 });
  }),

  // GraphQL: Obtener detalle individual de un entrenamiento
  graphql.query('GetWorkoutDetails', ({ variables }) => {
    const detail = workoutDetails[variables.id];

    if (!detail) {
      return HttpResponse.json({
        errors: [
          {
            message: `No se encontraron detalles para el entrenamiento con ID "${variables.id}"`,
          },
        ],
      });
    }

    return HttpResponse.json({
      data: {
        workoutDetail: detail,
      },
    });
  }),
];