# TP 2 — Données de l'API et panier

**Durée :** 1 h 15 · **Modalité :** en binôme

**Objectif :** Consommer un flux RxJS et gérer un état avec les signals

**Point de départ :** corrigé du TP 1

> Le catalogue doit venir de l'API et le panier n'existe pas encore.

## Étapes

1. **Catalogue** : remplacer les données locales par `toSignal()` sur le service fourni
2. **Panier** : dans `PanierStore`, calculer le total avec `computed`
3. **Badge** : afficher le nombre d'articles dans l'en-tête
4. **Bonus — Recherche** : `debounceTime` et `switchMap` sur la saisie
5. **Bonus — API instable** : `npm run start:instable` et `catchError`

## Pour démarrer

- Lancer les tests : `npm test`

Les étapes « Bonus » sont facultatives.
