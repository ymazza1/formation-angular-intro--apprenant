export interface Produit {
  id: string;
  nom: string;
  piece: string;
  prix: number;
  stock: number;
  promotion: number | null;
}
