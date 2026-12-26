import { PistaAudio } from './audio-player.model';

export const PISTAS: PistaAudio[] = [
  {
    id: 1,
    nombre: 'The Spectacular Spider-Man',
    descripcion: 'Intro de la serie animada de 2008.',
    mp3: '/audio/the-spectacular-spider-man.mp3',
    ogg: '/audio/the-spectacular-spider-man.ogg',
  },
  {
    id: 2,
    nombre: 'The Amazing Spider-Man 2 Opening',
    descripcion: 'Tema de entrada de la pelicula de 2014.',
    mp3: '/audio/the-amazing-spider-man-2-opening.mp3',
    ogg: '/audio/the-amazing-spider-man-2-opening.ogg',
  },
  {
    id: 3,
    nombre: 'Spider-Man 1967',
    descripcion: 'Intro del clasico dibujo animado de television.',
    mp3: '/audio/spider-man-1967-cartoon.mp3',
    ogg: '/audio/spider-man-1967-cartoon.ogg',
  },
];
