import { Component, ChangeDetectorRef, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonChip,
  IonButton,
  IonIcon,
  IonSpinner,
  IonText,
  IonModal,
} from '@ionic/angular';

import { FavoritosService } from '../services/favoritos.service';
import { PeliculasService } from '../services/peliculas.service';
import type { Pelicula } from '../services/peliculas.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonChip,
    IonButton,
    IonIcon,
    IonSpinner,
    IonText,
    IonModal,
  ],
})
export class Tab3Page {
  private peliculasService = inject(PeliculasService);
  private cdr = inject(ChangeDetectorRef);

  favoritosService = inject(FavoritosService);

  peliculas: Pelicula[] = [];
  cargando = true;
  error = '';

  peliculaSeleccionada: Pelicula | null = null;
  modalAbierto = false;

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
        this.cdr.markForCheck();
      },
      error: () => {
        this.error =
          'No se pudieron cargar tus películas favoritas. Intenta nuevamente.';
        this.cargando = false;
        this.cdr.markForCheck();
      },
    });
  }

  get peliculasFavoritas(): Pelicula[] {
    const ids = this.favoritosService.obtenerIds();

    return this.peliculas.filter((pelicula) =>
      ids.includes(pelicula.id)
    );
  }

  abrirDetalle(pelicula: Pelicula): void {
    this.peliculaSeleccionada = pelicula;
    this.modalAbierto = true;
  }

  cerrarDetalle(): void {
    this.modalAbierto = false;
    this.peliculaSeleccionada = null;
  }

  quitarFavorito(id: number): void {
    this.favoritosService.alternarFavorito(id);
  }
}
