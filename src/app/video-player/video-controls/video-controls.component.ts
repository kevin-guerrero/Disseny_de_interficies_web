import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-video-controls',
  templateUrl: './video-controls.component.html',
})
export class VideoControlsComponent {
  readonly velocidades = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;

  reproduciendo = input(false);
  tiempoActual = input(0);
  duracion = input(0);
  tiempoActualTexto = input('00:00');
  duracionTexto = input('00:00');
  volumen = input(1);
  silenciado = input(false);
  volumenPorcentaje = input(100);
  velocidad = input(1);
  subtitulosActivos = input(true);
  bloqueado = input(false);

  iniciarBusqueda = output<void>();
  buscar = output<number>();
  terminarBusqueda = output<void>();
  alternarReproduccion = output<void>();
  reiniciar = output<void>();
  alternarSilencio = output<void>();
  cambiarVolumen = output<number>();
  cambiarVelocidad = output<number>();
  alternarSubtitulos = output<void>();

  alBuscar(evento: Event) {
    this.buscar.emit(Number((evento.target as HTMLInputElement).value));
  }

  alCambiarVolumen(evento: Event) {
    this.cambiarVolumen.emit(Number((evento.target as HTMLInputElement).value));
  }

  alCambiarVelocidad(evento: Event) {
    this.cambiarVelocidad.emit(Number((evento.target as HTMLSelectElement).value));
  }
}
