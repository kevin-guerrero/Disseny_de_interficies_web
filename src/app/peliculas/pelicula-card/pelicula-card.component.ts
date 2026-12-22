import { Component, input, output } from '@angular/core';
import { Pelicula } from '../pelicula.model';

@Component({
  imports: [],
  selector: 'app-pelicula-card',
  templateUrl: './pelicula-card.component.html',
})
export class PeliculaCardComponent {
  pelicula = input.required<Pelicula>();
  esSeleccionada = input<boolean>(false);
  seleccionada = output<Pelicula>();

  seleccionar() {
    this.seleccionada.emit(this.pelicula());
  }
}
