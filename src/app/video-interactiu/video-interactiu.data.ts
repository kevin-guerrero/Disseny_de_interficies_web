import { Capitulo, MomentoInfo, PreguntaInteractiva } from './video-interactiu.model';

export const CAPITULOS: Capitulo[] = [
  { inicio: 0, titulo: 'Llegada a la azotea' },
  { inicio: 20, titulo: 'Recuerdos de Miles' },
  { inicio: 45, titulo: 'Salto de fe' },
  { inicio: 64, titulo: 'Por la ciudad' },
];

export const MOMENTOS_INFO: MomentoInfo[] = [
  {
    inicio: 0,
    titulo: 'Nueva York bajo la lluvia',
    texto:
      'El clip abre con un rascacielos de noche. La lluvia y la ciudad marcan el momento en que Miles tiene que decidir si esta listo.',
  },
  {
    inicio: 20,
    titulo: 'Recuerdos de Miles',
    texto:
      'Miles recuerda a Peter B. Parker diciendole que ve una chispa en el. Su madre le dice que su familia no huye de las cosas, y su tio Aaron le dice que es el mejor de todos ellos.',
  },
  {
    inicio: 34,
    titulo: 'La duda de Miles',
    texto:
      'Miles pregunta cuando sabra que es Spider-Man. Esa inseguridad es el centro de la escena del salto de fe.',
  },
  {
    inicio: 37,
    titulo: 'Un salto de fe',
    texto:
      'Peter le dice que no lo sabra. Ser Spider-Man no llega con una señal: hay que lanzarse aunque de miedo.',
  },
  {
    inicio: 64,
    titulo: 'Miles esta listo',
    texto:
      'Miles ya lleva el traje y ha dado el salto porque ha decidido confiar. Ahora se balancea por Nueva York.',
  },
];

export const PREGUNTA: PreguntaInteractiva = {
  segundo: 36.2,
  enunciado: 'Miles pregunta cuando sabra que es Spider-Man. ¿Que le respondera Peter?',
  opciones: [
    'Que lo sabra cuando derrote a Kingpin.',
    'Que no lo sabra: ser Spider-Man es un salto de fe.',
    'Que tia May le dara el traje definitivo.',
  ],
  correcta: 1,
};
