import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-video-player',
  templateUrl: './video-player.component.html',
})
export class VideoPlayerComponent {
  readonly velocidades = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;

  reproduciendo = signal(false);
  tiempoActual = signal(0);
  duracion = signal(0);
  volumen = signal(1);
  silenciado = signal(false);
  velocidad = signal(1);
  subtitulosActivos = signal(true);
  buscando = signal(false);

  tiempoActualTexto = computed(() => this.formatearTiempo(this.tiempoActual()));
  duracionTexto = computed(() => this.formatearTiempo(this.duracion()));
  volumenPorcentaje = computed(() => Math.round(this.volumen() * 100));

  alCargarMetadatos(video: HTMLVideoElement) {
    this.duracion.set(video.duration || 0);
    this.tiempoActual.set(video.currentTime);
    this.volumen.set(video.volume);
    this.silenciado.set(video.muted);
    this.velocidad.set(video.playbackRate);
    this.sincronizarSubtitulos(video);
  }

  alActualizarTiempo(video: HTMLVideoElement) {
    if (!this.buscando()) {
      this.tiempoActual.set(video.currentTime);
    }
  }

  alReproducir() {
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
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  }

  reiniciar(video: HTMLVideoElement) {
    video.currentTime = 0;
    this.tiempoActual.set(0);
    void video.play();
  }

  alIniciarBusqueda() {
    this.buscando.set(true);
  }

  alBuscar(video: HTMLVideoElement, evento: Event) {
    const tiempo = Number((evento.target as HTMLInputElement).value);
    this.buscando.set(true);
    this.tiempoActual.set(tiempo);
    video.currentTime = tiempo;
  }

  alTerminarBusqueda(video: HTMLVideoElement) {
    this.tiempoActual.set(video.currentTime);
    this.buscando.set(false);
  }

  alCambiarVolumen(video: HTMLVideoElement, evento: Event) {
    const nuevoVolumen = Number((evento.target as HTMLInputElement).value);
    video.volume = nuevoVolumen;
    video.muted = nuevoVolumen === 0;
  }

  alternarSilencio(video: HTMLVideoElement) {
    video.muted = !video.muted;
  }

  alCambiarVelocidad(video: HTMLVideoElement, evento: Event) {
    const nuevaVelocidad = Number((evento.target as HTMLSelectElement).value);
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

  private formatearTiempo(segundos: number): string {
    if (!Number.isFinite(segundos) || segundos < 0) {
      return '00:00';
    }

    const minutos = Math.floor(segundos / 60);
    const resto = Math.floor(segundos % 60);
    return `${String(minutos).padStart(2, '0')}:${String(resto).padStart(2, '0')}`;
  }
}
