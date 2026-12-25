import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-pregunta',
  templateUrl: './pregunta.component.html',
})
export class PreguntaComponent {
  enunciado = input.required<string>();
  opciones = input.required<readonly string[]>();
  respuestaElegida = input<number | null>(null);
  acertada = input(false);
  mensaje = input('');

  elegir = output<number>();
  comprobar = output<void>();
  continuar = output<void>();
}
