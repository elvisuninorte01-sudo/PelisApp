import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

export interface Pelicula {
  id: number;
  titulo: string;
  descripcion: string;
  imagen: string;
  generos: string[];
  anio: number;
  duracion: number;
}

@Injectable({
  providedIn: 'root',
})
export class PeliculasService {
  private http = inject(HttpClient);
  private url = environment.peliculasUrl;

  obtenerPeliculas(): Observable<Pelicula[]> {
    return this.http.get<Pelicula[]>(this.url);
  }
}
