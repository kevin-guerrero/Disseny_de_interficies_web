export interface Capitulo {
  inicio: number;
  titulo: string;
}

export interface MomentoInfo {
  inicio: number;
  titulo: string;
  texto: string;
}

export interface PreguntaInteractiva {
  segundo: number;
  enunciado: string;
  opciones: string[];
  correcta: number;
}
