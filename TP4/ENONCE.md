# TP 4 — Formulaire de livraison

**Durée :** 1 h 15 · **Modalité :** en binôme

**Objectif :** Construire et valider un formulaire réactif

**Point de départ :** corrigé du TP 3

> Le client ne peut pas indiquer où le livrer.

## Étapes

1. **Structure** : compléter le `FormGroup` fourni avec l'adresse imbriquée
2. **Validation** : `required`, `email` et code postal à 5 chiffres, messages d'erreur
3. **Envoi** : bouton désactivé tant que le formulaire est invalide
4. **Bonus — Code postal desservi** : validateur asynchrone sur l'API
5. **Bonus — Code promo** : remise vérifiée par l'API

## Pour démarrer

- Code postal desservi : `44000` · non desservi : `13000`
- Lancer les tests : `npm test`

Les étapes « Bonus » sont facultatives.
