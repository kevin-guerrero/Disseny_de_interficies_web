import { Component, computed, signal } from '@angular/core';
import { VideoControlsComponent } from '../video-player/video-controls/video-controls.component';
import { PreguntaComponent } from './pregunta/pregunta.component';
import { CAPITULOS, MOMENTOS_INFO, PREGUNTA } from './video-interactiu.data';

@Component({
  imports: [VideoControlsComponent, PreguntaComponent],
  selector: 'app-video-interactiu',
  templateUrl: './video-interactiu.component.html',
})
export class VideoInteractiuComponent {
  readonly capitulos = CAPITULOS;
  readonly momentosInfo = MOMENTOS_INFO;
  readonly pregunta = PREGUNTA;

  reproduciendo = signal(false);
  tiempoActual = signal(0);
  duracion = signal(0);
  volumen = signal(1);
  silenciado = signal(false);
  velocidad = signal(1);
  subtitulosActivos = signal(true);
  buscando = signal(false);
  preguntaVisible = signal(false);
  preguntaAcertada = signal(false);
  respuestaElegida = signal<number | null>(null);
  mensajePregunta = signal('');

  tiempoActualTexto = computed(() => this.formatearTiempo(this.tiempoActual()));
  duracionTexto = computed(() => this.formatearTiempo(this.duracion()));
  volumenPorcentaje = computed(() => Math.round(this.volumen() * 100));
  preguntaPendiente = computed(() => this.preguntaVisible() && !this.preguntaAcertada());

  capituloActivo = computed(() => {
    const tiempo = this.tiempoActual();
    return [...this.capitulos].reverse().find((capitulo) => tiempo >= capitulo.inicio) ?? this.capitulos[0];
  });

  infoActual = computed(() => {
    const tiempo = this.tiempoActual();
    return (
      [...this.momentosInfo].reverse().find((momento) => tiempo >= momento.inicio) ?? this.momentosInfo[0]
    );
  });

  alCargarMetadatos(video: HTMLVideoElement) {
    this.duracion.set(video.duration || 0);
    this.tiempoActual.set(video.currentTime);
    this.volumen.set(video.volume);
    this.silenciado.set(video.muted);
    this.velocidad.set(video.playbackRate);
    this.sincronizarSubtitulos(video);
    this.actualizarInteractividad(video);
  }

  alActualizarTiempo(video: HTMLVideoElement) {
    if (!this.buscando()) {
      this.tiempoActual.set(video.currentTime);
    }
    this.actualizarInteractividad(video);
  }

  alReproducir(video: HTMLVideoElement) {
    if (this.preguntaPendiente()) {
      video.pause();
      return;
    }
    this.reproduciendo.set(true);
  }

  alPausar() {
    this.reproduciendo.set(false);
  }

  alCambiarEstadoVolumen(video: HTMLVideoElement) {
    this.volumen.set(video.volume);
    this.silenciado.set(video.muted);
  }

  alternarReproduccion(video: HTMLVideoElement) {
    if (this.preguntaPendiente()) {
      return;
    }

    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  }

  reiniciar(video: HTMLVideoElement) {
    this.reiniciarPregunta();
    video.currentTime = 0;
    this.tiempoActual.set(0);
    void video.play();
  }

  alIniciarBusqueda() {
    this.buscando.set(true);
  }

  alBuscar(video: HTMLVideoElement, tiempoPedido: number) {
    const tiempo = this.limitarTiempoPorPregunta(tiempoPedido);
    this.buscando.set(true);
    this.tiempoActual.set(tiempo);
    video.currentTime = tiempo;
    this.actualizarInteractividad(video);
  }

  alTerminarBusqueda(video: HTMLVideoElement) {
    this.tiempoActual.set(video.currentTime);
    this.buscando.set(false);
    this.actualizarInteractividad(video);
  }

  alCambiarVolumen(video: HTMLVideoElement, nuevoVolumen: number) {
    video.volume = nuevoVolumen;
    video.muted = nuevoVolumen === 0;
  }

  alternarSilencio(video: HTMLVideoElement) {
    video.muted = !video.muted;
  }

  alCambiarVelocidad(video: HTMLVideoElement, nuevaVelocidad: number) {
    video.playbackRate = nuevaVelocidad;
    this.velocidad.set(nuevaVelocidad);
  }

  alternarSubtitulos(video: HTMLVideoElement) {
    const pista = video.textTracks[0];
    if (!pista) {
      return;
    }

    const activar = pista.mode !== 'showing';
    pista.mode = activar ? 'showing' : 'hidden';
    this.subtitulosActivos.set(activar);
  }

  irACapitulo(video: HTMLVideoElement, inicio: number) {
    if (!this.preguntaAcertada() && inicio >= this.pregunta.segundo) {
      this.activarPregunta(video);
      return;
    }

    video.currentTime = inicio;
    this.tiempoActual.set(inicio);
    this.actualizarInteractividad(video);
  }

  elegirRespuesta(indice: number) {
    this.respuestaElegida.set(indice);
    this.mensajePregunta.set('');
  }

  comprobarRespuesta() {
    const elegida = this.respuestaElegida();
    if (elegida === null) {
      this.mensajePregunta.set('Elige una respuesta antes de comprobar.');
      return;
    }

    if (elegida === this.pregunta.correcta) {
      this.preguntaAcertada.set(true);
      this.mensajePregunta.set('Correcto. Ya puedes continuar la reproduccion.');
      return;
    }

    this.mensajePregunta.set('Respuesta incorrecta. Intentalo de nuevo.');
  }

  continuarReproduccion(video: HTMLVideoElement) {
    if (!this.preguntaAcertada()) {
      return;
    }

    this.preguntaVisible.set(false);
    void video.play();
  }

  formatearTiempo(segundos: number): string {
    if (!Number.isFinite(segundos) || segundos < 0) {
      return '00:00';
    }

    const minutos = Math.floor(segundos / 60);
    const resto = Math.floor(segundos % 60);
    return `${String(minutos).padStart(2, '0')}:${String(resto).padStart(2, '0')}`;
  }

  private actualizarInteractividad(video: HTMLVideoElement) {
    if (!this.preguntaAcertada() && video.currentTime >= this.pregunta.segundo) {
      this.activarPregunta(video);
    }
  }

  private activarPregunta(video: HTMLVideoElement) {
    video.pause();
    video.currentTime = this.pregunta.segundo;
    this.tiempoActual.set(this.pregunta.segundo);
    this.preguntaVisible.set(true);
  }

  private limitarTiempoPorPregunta(tiempo: number): number {
    if (!this.preguntaAcertada() && tiempo >= this.pregunta.segundo) {
      return this.pregunta.segundo;
    }
    return tiempo;
  }

  private reiniciarPregunta() {
    this.preguntaVisible.set(false);
    this.preguntaAcertada.set(false);
    this.respuestaElegida.set(null);
    this.mensajePregunta.set('');
  }

  private sincronizarSubtitulos(video: HTMLVideoElement) {
    const pista = video.textTracks[0];
    if (!pista) {
      this.subtitulosActivos.set(false);
      return;
    }

    if (pista.mode === 'disabled') {
      pista.mode = 'showing';
    }

    this.subtitulosActivos.set(pista.mode === 'showing');
  }
}
