import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FavoritosService {
  private favoritosIds = signal<number[]>(
    this.cargarFavoritos()
  );

  private cargarFavoritos(): number[] {
    const guardados = localStorage.getItem('peliculasFavoritas');

    return guardados ? JSON.parse(guardados) as number[] : [];
  }

  private guardarFavoritos(): void {
    localStorage.setItem(
      'peliculasFavoritas',
      JSON.stringify(this.favoritosIds())
    );
  }

  esFavorita(id: number): boolean {
    return this.favoritosIds().includes(id);
  }

  alternarFavorito(id: number): void {
    if (this.esFavorita(id)) {
      this.favoritosIds.update((ids) =>
        ids.filter((favoritoId) => favoritoId !== id)
      );
    } else {
      this.favoritosIds.update((ids) => [...ids, id]);
    }

    this.guardarFavoritos();
  }

  obtenerIds(): number[] {
    return this.favoritosIds();
  }
}
