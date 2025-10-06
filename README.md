# Escape Game Montpellier - Frontend

Interface React pour un escape game numerique destine aux lyceens autour du tourisme a Montpellier. L'application est construite avec Vite et TypeScript et preparee pour une integration avec un back-end Django et une base PostgreSQL.

## Demarrage rapide

```bash
npm install
npm run dev
```

Le serveur de developpement s'execute par defaut sur http://localhost:5173.

## Variables d'environnement

- `VITE_API_URL` : URL de base de l'API Django (exemple `http://localhost:8000/api`).
- `VITE_USE_API_STUB` : placer `true` pour utiliser un appel simule lors du developpement hors-ligne.

## Structure principale

- `src/routes` : configuration du routage et navigation principale.
- `src/pages` : pages dediees au scenario (accueil, briefing, defis, inscription, confidentialite).
- `src/components` : composants reutilisables (layout, bandeau de consentement RGPD, etc.).
- `src/data` : jeux de donnees statiques servant de contenu d'accroche avant connexion a la base.
- `src/services` : client HTTP (Axios) et services pour anticiper les appels vers le back-end Django.
- `src/hooks` : logique partagee, dont la gestion du consentement aux cookies.

## Prise en compte du RGPD

- Formulaire d'inscription limite aux donnees utiles (nom d'equipe, email enseignant, effectif).
- Consentement explicite obligatoire et bandeau de gestion des cookies.
- Page `Confidentialite` detaillee, incluant duree de conservation et droits d'acces.
- Les appels reseau respectent `withCredentials` pour preparer une authentification securisee.

## Prochaines etapes suggerees

1. Connecter le formulaire d'inscription a l'API Django et stocker les equipes en base PostgreSQL.
2. Ajouter un systeme d'authentification enseignant (SAML ou OAuth academique) et les tableaux de bord associes.
3. Integrer les enregistrements d'activite (scores, temps par enigme) afin de generer des retours pedagogiques.
4. Mettre en place des tests (React Testing Library, Cypress) et un lint type-check complet.
