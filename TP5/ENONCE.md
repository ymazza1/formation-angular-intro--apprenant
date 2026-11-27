# TP 5 — Navigation et API REST

**Durée :** 1 h 30 · **Modalité :** en binôme

**Objectif :** Structurer l'application en routes et appeler une API authentifiée

**Point de départ :** corrigé du TP 4

> Tout est sur une seule page et n'importe qui peut commander.

## Étapes

1. **Routes** : catalogue, panier et commande, liens dans l'en-tête
2. **Fiche produit** : route `produit/:id`, produit chargé avec `httpResource`
3. **Protection** : intercepteur qui ajoute le jeton, garde sur la commande (connexion fournie)
4. **Bonus — Envoi** : envoyer la commande, gérer 401 et 409
5. **Bonus — Jeton court** : rafraîchir le jeton expiré

## Pour démarrer

- Compte : `client@maison.co` / `client`
- Lancer les tests : `npm test`

Les étapes « Bonus » sont facultatives.
