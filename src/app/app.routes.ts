import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { HistoriaComponent } from './historia/historia.component';
import { PeliculasComponent } from './peliculas/peliculas.component';
import { JuegosComponent } from './juegos/juegos.component';
import { GalleryComponent } from './gallery/gallery.component';
import { AudioPlayerComponent } from './audio-player/audio-player.component';
import { VideoPlayerComponent } from './video-player/video-player.component';
import { VideoInteractiuComponent } from './video-interactiu/video-interactiu.component';

export const routes: Routes = [
    {
        path: '',
        component: InicioComponent,
        pathMatch: 'full'
    },
    {
        path: 'historia',
        component: HistoriaComponent
    },
    {
        path: 'peliculas',
        component: PeliculasComponent
    },
    {
        path: 'juegos',
        component: JuegosComponent
    },
    {
        path: 'galeria',
        component: GalleryComponent
    },
    {
        path: 'audio',
        component: AudioPlayerComponent
    },
    {
        path: 'video',
        component: VideoPlayerComponent
    },
    {
        path: 'video-interactiu',
        component: VideoInteractiuComponent
    }
];
