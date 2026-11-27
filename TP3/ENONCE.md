# TP 3 — Découper en composants

**Durée :** 1 h 15 · **Modalité :** en binôme

**Objectif :** Faire communiquer des composants avec input et output

**Point de départ :** corrigé du TP 2

> La page catalogue mélange tout. On en extrait une carte produit réutilisable.

## Étapes

1. **CarteProduit** : extraire la carte, alimentée par `input.required<Produit>()`
2. **Ajout au panier** : la carte émet `ajoute` avec `output()`, la page appelle le panier
3. **Bonus — Focus** : `viewChild` sur la recherche, focus au premier rendu
4. **Bonus — Panneau** : projection avec `ng-content` et `contentChild`

## Pour démarrer

- Lancer les tests : `npm test`

Les étapes « Bonus » sont facultatives.
