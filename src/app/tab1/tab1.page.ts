
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonSpinner,
  IonText,
} from '@ionic/angular';

import { PeliculasService } from '../services/peliculas.service';
import type { Pelicula } from '../services/peliculas.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonSpinner,
    IonText,
  ],
})
export class Tab1Page {
  private peliculasService = inject(PeliculasService);

  peliculas: Pelicula[] = [];
  textoBusqueda = '';
  cargando = true;
  error = '';

  ngOnInit(): void {
    this.cargarPeliculas();
  }

  cargarPeliculas(): void {
    this.cargando = true;
    this.error = '';

    this.peliculasService.obtenerPeliculas().subscribe({
      next: (datos) => {
        this.peliculas = datos;
        this.cargando = false;
      },
      error: () => {
        this.error =
          'No se pudieron cargar las peliculas. Intenta nuevamente.';
        this.cargando = false;
      },
    });
  }

  get peliculasFiltradas(): Pelicula[] {
    const busqueda = this.textoBusqueda.toLowerCase().trim();

    return this.peliculas.filter((pelicula) =>
      pelicula.titulo.toLowerCase().includes(busqueda)
    );
  }
}
