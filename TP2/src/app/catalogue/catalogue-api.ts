import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

/** Fourni : l'écriture des appels HTTP est l'objet du TP 5. */
@Injectable({ providedIn: 'root' })
export class CatalogueApi {
  private readonly http = inject(HttpClient);

  produits() {
    return this.http.get<{ items: unknown[] }>('http://localhost:3333/api/produits');
  }
}
