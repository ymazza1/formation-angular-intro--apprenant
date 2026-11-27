# TP 1 — Catalogue en lecture

**Durée :** 1 h 30 · **Modalité :** en binôme

**Objectif :** Écrire ses premiers templates : bindings, control flow et pipes

**Point de départ :** corrigé du TP 0

> La page d'accueil est vide. Le métier veut voir le catalogue.

## Étapes

1. **Liste** : afficher les produits de `catalogue.data.ts` avec `@for`
2. **Rupture** : badge « Rupture » avec `@if` quand le stock est à 0
3. **Prix** : pipe `currency` en euros
4. **Bonus — Filtre** : boutons de pièce qui filtrent la liste, `@empty` si rien ne correspond
5. **Bonus — Promotion** : prix barré et directive `appSurbrillance`

## Pour démarrer

- Lancer les tests : `npm test`

Les étapes « Bonus » sont facultatives.
