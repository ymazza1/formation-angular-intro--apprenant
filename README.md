# Maison&Co — Angular, les fondamentaux

Dépôt des travaux pratiques. Chaque dossier `TPn` est une application Angular autonome :
on travaille dans le dossier du TP en cours, son énoncé est dans `ENONCE.md`.

## Prérequis

- Node.js 22.22 ou plus récent (ou 24.15+)
- Angular CLI 22 : `npm install -g @angular/cli`
- VS Code et l'extension Angular Language Service

## Lancer l'API (une fois, dans un terminal dédié)

```bash
cd api
npm ci
npm start          # http://localhost:3333/api/sante
```

Comptes : `client@maison.co` / `client` et `admin@maison.co` / `admin`.

## Travailler sur un TP

```bash
cd TP1
npm ci
npm start          # application sur http://localhost:4200
npm test           # tests
```

## Travaux pratiques

| Dossier | Sujet | Durée |
|---|---|---|
| [TP0](TP0/ENONCE.md) | Installation et découverte | 30 min |
| [TP1](TP1/ENONCE.md) | Catalogue en lecture | 1 h 30 |
| [TP2](TP2/ENONCE.md) | Données de l'API et panier | 1 h 15 |
| [TP3](TP3/ENONCE.md) | Découper en composants | 1 h 15 |
| [TP4](TP4/ENONCE.md) | Formulaire de livraison | 1 h 15 |
| [TP5](TP5/ENONCE.md) | Navigation et API REST | 1 h 30 |
| [TP6](TP6/ENONCE.md) | Tester l'application | 1 h 15 |
| [TP7](TP7/ENONCE.md) | Mise en production | 45 min |
