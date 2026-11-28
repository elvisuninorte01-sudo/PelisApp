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
  IonCardContent,
  IonChip,
  IonSpinner,
  IonText,
  IonModal,
  IonButton,
  IonIcon,
} from '@ionic/angular';

import { FavoritosService } from '../services/favoritos.service';
import { PeliculasService } from '../services/peliculas.service';
import type { Pelicula } from '../services/peliculas.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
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
    IonCardContent,
    IonChip,
    IonSpinner,
    IonText,
    IonModal,
    IonButton,
    IonIcon,
  ],
})
export class Tab2Page {
  private peliculasService = inject(PeliculasService);
  private cdr = inject(ChangeDetectorRef);

  favoritosService = inject(FavoritosService);

  peliculas: Pelicula[] = [];
  generoSeleccionado = 'Todos';
  cargando = true;
  error = '';

  peliculaSeleccionada: Pelicula | null = null;
  modalAbierto = false;

  ngOnInit(): void {
    this.cargarPeliculas();
  }

  cargarPeliculas(): void {
    this.peliculasService.obtenerPeliculas().subscribe({
      next: (datos) => {
        this.peliculas = datos;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'No se pudieron cargar los géneros. Intenta nuevamente.';
        this.cargando = false;
        this.cdr.markForCheck();
      },
    });
  }

  get generos(): string[] {
    return [
      ...new Set(this.peliculas.flatMap((pelicula) => pelicula.generos)),
    ].sort();
  }

  get peliculasFiltradas(): Pelicula[] {
    if (this.generoSeleccionado === 'Todos') {
      return this.peliculas;
    }

    return this.peliculas.filter((pelicula) =>
      pelicula.generos.includes(this.generoSeleccionado)
    );
  }

  cantidadPorGenero(genero: string): number {
    return this.peliculas.filter((pelicula) =>
      pelicula.generos.includes(genero)
    ).length;
  }

  seleccionarGenero(genero: string): void {
    this.generoSeleccionado = genero;
  }

  abrirDetalle(pelicula: Pelicula): void {
    this.peliculaSeleccionada = pelicula;
    this.modalAbierto = true;
  }

  cerrarDetalle(): void {
    this.modalAbierto = false;
    this.peliculaSeleccionada = null;
  }

  alternarFavorito(pelicula: Pelicula): void {
    this.favoritosService.alternarFavorito(pelicula.id);
  }
}

