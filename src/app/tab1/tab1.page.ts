import { Component, ChangeDetectorRef, inject } from '@angular/core';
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
  IonChip,
  IonSpinner,
  IonText,
  IonGrid,
  IonRow,
  IonCol,
  IonModal,
  IonButton,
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
    IonChip,
    IonSpinner,
    IonText,
    IonGrid,
    IonRow,
    IonCol,
    IonModal,
    IonButton,
  ],
})
export class Tab1Page {
  private peliculasService = inject(PeliculasService);
  private cdr = inject(ChangeDetectorRef);

  peliculas: Pelicula[] = [];
  textoBusqueda = '';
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
          'No se pudieron cargar las películas. Intenta nuevamente.';
        this.cargando = false;
        this.cdr.markForCheck();
      },
    });
  }

  get peliculasFiltradas(): Pelicula[] {
    const busqueda = this.textoBusqueda.toLowerCase().trim();

    return this.peliculas.filter((pelicula) =>
      pelicula.titulo.toLowerCase().includes(busqueda)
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
}
