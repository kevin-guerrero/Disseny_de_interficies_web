import { Component, input, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive, NgClass],
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  menuAbierto = input<boolean>(false);
  enlacePulsado = output<void>();

  readonly clasesMenuAbierto = [
    'flex flex-col fixed top-17 inset-x-0',
    'gap-3 px-6 py-5 bg-neutral-900',
    'border-b border-neutral-800 z-[25] text-base',
  ].join(' ');
  readonly clasesMenuCerrado = 'hidden';

  alPulsarEnlace() {
    this.enlacePulsado.emit();
  }
}
