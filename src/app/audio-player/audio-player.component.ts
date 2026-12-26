import { Component, computed, signal } from '@angular/core';
import { PISTAS } from './audio-player.data';

@Component({
  imports: [],
  selector: 'app-audio-player',
  templateUrl: './audio-player.component.html',
})
export class AudioPlayerComponent {
  readonly pistas = PISTAS;

  indicePista = signal(0);
  duracionTexto = signal('00:00');
  aviso = signal('');

  pistaActual = computed(() => this.pistas[this.indicePista()]);

  private reproduccionPendiente = false;

  seleccionar(audio: HTMLAudioElement, index: number) {
    if (index === this.indicePista()) {
      void audio.play().catch(() => this.aviso.set('Pulsa Reproducir para escuchar la pista.'));
      return;
    }

    audio.pause();
    this.reproduccionPendiente = true;
    this.indicePista.set(index);
    this.duracionTexto.set('00:00');
    this.aviso.set('');
    setTimeout(() => audio.load());
  }

  anterior(audio: HTMLAudioElement) {
    const anterior = (this.indicePista() + this.pistas.length - 1) % this.pistas.length;
    this.seleccionar(audio, anterior);
  }

  siguiente(audio: HTMLAudioElement) {
    const siguiente = (this.indicePista() + 1) % this.pistas.length;
    this.seleccionar(audio, siguiente);
  }

  alTerminar(audio: HTMLAudioElement) {
    this.siguiente(audio);
  }

  reproducirPendiente(audio: HTMLAudioElement) {
    if (!this.reproduccionPendiente) {
      return;
    }

    this.reproduccionPendiente = false;
    void audio.play().catch(() => this.aviso.set('Pulsa Reproducir para escuchar la pista.'));
  }

  alCargarMetadatos(audio: HTMLAudioElement) {
    this.duracionTexto.set(this.formatearTiempo(audio.duration));
  }

  alFallarCarga() {
    this.reproduccionPendiente = false;
    this.aviso.set('No se ha podido cargar la pista de audio.');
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
