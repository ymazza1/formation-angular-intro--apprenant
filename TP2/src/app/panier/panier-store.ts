import { Injectable, signal } from '@angular/core';

export interface LignePanier {
  produitId: string;
  prix: number;
  quantite: number;
}

@Injectable({ providedIn: 'root' })
export class PanierStore {
  private readonly lignes = signal<LignePanier[]>([]);

  ajouter(ligne: LignePanier): void {
    this.lignes.update((lignes) => [...lignes, ligne]);
  }

  // TODO étape 2 : total et nombre d'articles avec computed
}
