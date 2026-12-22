import { Component, computed, signal } from '@angular/core';
import { Pelicula } from './pelicula.model';
import { PeliculaCardComponent } from './pelicula-card/pelicula-card.component';

@Component({
  imports: [PeliculaCardComponent],
  selector: 'app-peliculas',
  templateUrl: './peliculas.component.html',
})
export class PeliculasComponent {
  readonly peliculas: Pelicula[] = [
    {
      id: 1,
      titulo: 'Spider-Man',
      actor: 'Tobey Maguire',
      director: 'Sam Raimi',
      any: 2002,
      imagen: '/img-movies/spider-man-tobey.jpg',
      alt: 'Spider-man interpretado por Tobey Maguire',
      sinopsis:
        'Tras ser mordido por una araña genéticamente modificada, Peter Parker adquiere poderes arácnidos y aprende que un gran poder conlleva una gran responsabilidad.',
    },
    {
      id: 2,
      titulo: 'The Amazing Spider-Man',
      actor: 'Andrew Garfield',
      director: 'Marc Webb',
      any: 2012,
      imagen: '/img-movies/spider-man-andrew.jpg',
      alt: 'Spider-man interpretado por Andrew Garfield',
      sinopsis:
        'Peter Parker investiga la desaparición de sus padres y se enfrenta al Dr. Curt Connors, transformado en el Lagarto en las calles de Nueva York.',
    },
    {
      id: 3,
      titulo: 'Spider-Man: No Way Home',
      actor: 'Tom Holland',
      director: 'Jon Watts',
      any: 2021,
      imagen: '/img-movies/spider-man-tom.jpg',
      alt: 'Spider-man interpretado por Tom Holland',
      sinopsis:
        'Con su identidad revelada al mundo, Peter pide ayuda al Doctor Strange, desatando el multiverso y reuniendo a villanos y aliados de otras dimensiones.',
    },
  ];

  peliculaSeleccionada = signal<Pelicula | null>(null);
  terminoBusqueda = signal('');

  peliculasFiltradas = computed(() => {
    const termino = this.terminoBusqueda().trim().toLowerCase();
    if (!termino) {
      return this.peliculas;
    }
    return this.peliculas.filter(
      (p) =>
        p.titulo.toLowerCase().includes(termino) ||
        p.actor.toLowerCase().includes(termino) ||
        p.director.toLowerCase().includes(termino)
    );
  });

  mostrarPelicula(pelicula: Pelicula) {
    this.peliculaSeleccionada.set(pelicula);
  }

  cerrarDetalle() {
    this.peliculaSeleccionada.set(null);
  }

  actualizarBusqueda(valor: string) {
    this.terminoBusqueda.set(valor);
  }
}
