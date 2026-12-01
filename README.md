<div align="center">

<img src="docs/banner.svg" alt="PlayMyJob, vis le métier avant de postuler" width="100%">

<br>

![Angular](https://img.shields.io/badge/Angular-22-dd0031?style=for-the-badge&logo=angular&logoColor=white)
![Angular Material](https://img.shields.io/badge/Material-22-3a5bff?style=for-the-badge&logo=materialdesign&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-1f2a5a?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-7b5cff?style=for-the-badge&logo=express&logoColor=white)
![Tests](https://img.shields.io/badge/tests-85%20réussis-3fb871?style=for-the-badge&logo=vitest&logoColor=white)

**[Le concept](#-le-concept)** · **[Fonctionnalités](#-fonctionnalités)** · **[Aperçu](#-aperçu)** · **[Technologies](#-technologies)** · **[Installation](#-installation)** · **[API](#-api)**

</div>

---

## ✦ Le concept

> **Et si tu pouvais vivre une journée de travail avant même de postuler ?**

PlayMyJob part d'une **vraie offre d'emploi**, dans n'importe quel domaine, et te fait vivre une journée de travail sur ce poste. Tu discutes librement avec des collègues, des clients ou des patients générés par l'IA. Ils réagissent à ce que tu écris ou dis à voix haute, des urgences tombent, des documents sont à consulter, et des jauges suivent ta journée. À la fin, tu obtiens un **score de compatibilité** avec le poste, tes points forts et un conseil.

<div align="center">
<img src="docs/scene.svg" alt="Une journée de travail qui se joue en douze secondes" width="100%">
<sub><i>Aucun vrai patient n'a été blessé pendant les tests. Le café, lui, n'a pas survécu.</i></sub>
</div>

```mermaid
flowchart LR
    A["🔎 Je cherche<br/>une vraie offre"] --> B["🪪 Je badge<br/>à mon arrivée"]
    B --> C["💬 Je vis la journée<br/>avec l'équipe"]
    C --> D["⏱️ Urgences, documents<br/>et jauges"]
    D --> C
    D --> E["🏆 Mon score<br/>et le verdict"]
    style A fill:#eceeff,stroke:#3a5bff,color:#1f2a5a
    style B fill:#fdf2ee,stroke:#ff6b4a,color:#1f2a5a
    style C fill:#eaf5ff,stroke:#3a5bff,color:#1f2a5a
    style D fill:#f3eeff,stroke:#7b5cff,color:#1f2a5a
    style E fill:#1f2a5a,stroke:#ff6b4a,color:#ffffff
```

<sub>Projet du cours d'Angular, Master MIAGE, Université Paris 1 Panthéon-Sorbonne, par **Malak Melhaoui** et **Insafe**.</sub>

## ✦ Fonctionnalités

| # | Fonctionnalité | Ce que fait l'utilisateur | API |
|:-:|---|---|---|
| 1 | **Authentification** | Il crée un compte, se connecte et se déconnecte. Les pages privées sont protégées. | `/api/auth` |
| 2 | **Offres** | Il cherche de vraies offres (Adzuna) par métier, ville et contrat, avec une pagination, puis consulte le détail d'une offre. | `/api/offers` |
| 3 | **Simulation** | Il badge à son arrivée, puis vit une journée générée par l'IA dans une scène animée : l'équipe dans le décor du lieu, répliques écrites lettre par lettre, humeurs, horloge et soleil qui avancent, urgences chronométrées, documents, jauges et effets après chaque réponse. Il peut arrêter la journée à tout moment pour voir son résultat. | `/api/simulations` |
| 4 | **Résultat** | Il voit son score sur 100, le verdict d'embauche du manager (avec confettis s'il est embauché), un titre, ses points forts, un conseil et le résumé de sa journée. | `/api/simulations/:id` |
| 5 | **Favoris** | Il garde des offres pour plus tard et les retire après une confirmation. | `/api/favorites` |
| 6 | **Profil et historique** | Il modifie ses informations, voit le radar de ses compétences et l'historique de ses parties, et peut les supprimer. | `/api/profile`, `/api/simulations` |

> [!TIP]
> **Bonus voix :** les personnages lisent leurs répliques à voix haute, chacun avec sa propre voix, et un bouton coupe le son. Le joueur peut aussi répondre au micro, mais le clavier reste toujours disponible. La voix utilise les API du navigateur (Web Speech), le micro fonctionne sous Chrome et Edge.

## ✦ Aperçu

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home.jpg" alt="Page d'accueil"><p align="center"><b>L'accueil</b><br><sub>Fond animé, métiers qui défilent, exemple de réponse libre</sub></p></td>
    <td width="50%"><img src="docs/screenshots/offers.jpg" alt="Recherche d'offres"><p align="center"><b>Les offres</b><br><sub>De vraies offres d'emploi, par métier, ville et contrat</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/intro.jpg" alt="Badge d'arrivée"><p align="center"><b>L'arrivée</b><br><sub>Le badge d'employé et l'équipe du jour</sub></p></td>
    <td width="50%"><img src="docs/screenshots/simulation.jpg" alt="Scène de simulation"><p align="center"><b>La journée</b><br><sub>La scène animée, les répliques, l'horloge et les jauges</sub></p></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/result.jpg" alt="Page de résultat"><p align="center"><b>Le résultat</b><br><sub>Le score, le verdict du manager, les points forts et un conseil</sub></p></td>
  </tr>
</table>

## ✦ Technologies

<table>
  <tr>
    <th>Frontend</th>
    <th>Backend</th>
    <th>API externes</th>
  </tr>
  <tr valign="top">
    <td>
      <b>Angular 22</b> : composants standalone, signals, formulaires réactifs typés, routes chargées à la demande, garde et intercepteur fonctionnels<br><br>
      <b>Angular Material 22</b><br><br>
      <b>Vitest</b> pour les tests
    </td>
    <td>
      <b>Node.js</b> qui exécute le TypeScript directement<br><br>
      <b>Express 5</b>, <b>Zod 4</b> pour valider toutes les entrées<br><br>
      <b>lowdb</b> (fichier JSON), <b>bcryptjs</b> et <b>JSON Web Token</b>
    </td>
    <td>
      <a href="https://developer.adzuna.com/"><b>Adzuna</b></a> pour les offres d'emploi<br><br>
      <a href="https://aistudio.google.com/"><b>Gemini</b></a> et <a href="https://console.groq.com/"><b>Groq</b></a> pour l'IA
    </td>
  </tr>
</table>

```mermaid
flowchart LR
    U(("👤 Joueur")) --> F["Angular<br/>localhost:4200"]
    F -- "/api (proxy)" --> B["Express<br/>localhost:3000"]
    B --> DB[("lowdb<br/>db.json")]
    B --> AZ["Adzuna<br/>offres"]
    B --> AI["Gemini / Groq<br/>IA"]
    style F fill:#eceeff,stroke:#dd0031,color:#1f2a5a
    style B fill:#f3eeff,stroke:#7b5cff,color:#1f2a5a
    style DB fill:#eaf5ff,stroke:#3a5bff,color:#1f2a5a
    style AZ fill:#fdf2ee,stroke:#ff6b4a,color:#1f2a5a
    style AI fill:#fdf2ee,stroke:#ff6b4a,color:#1f2a5a
```

## ✦ Installation

**Prérequis :**
- **Node.js 26**, la version utilisée pendant le développement. Il faut au minimum Node 23.6, car le backend exécute le TypeScript sans compilation.
- Un compte gratuit sur chacun de ces services, pour obtenir les clés : [Google AI Studio](https://aistudio.google.com/apikey), [Groq](https://console.groq.com/keys) et [Adzuna](https://developer.adzuna.com/signup).

<details open>
<summary><b>1. Le backend</b></summary>

<br>

```bash
cd backend
npm ci
cp .env.example .env
```

Remplis le fichier `.env` :

| Variable | Valeur |
|---|---|
| `AI_PRIMARY` | L'IA appelée en premier, `gemini` ou `groq`. L'autre prend le relais si elle échoue. |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | La clé Google AI Studio et le modèle (`gemini-3.5-flash-lite` par défaut). |
| `GROQ_API_KEY`, `GROQ_MODEL` | La clé Groq et le modèle (`qwen/qwen3.8-27b` par défaut). |
| `ADZUNA_APP_ID`, `ADZUNA_APP_KEY` | Les identifiants Adzuna. |
| `JWT_SECRET` | Au moins 32 caractères aléatoires, par exemple le résultat de `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. |

S'il manque une valeur, le serveur refuse de démarrer et affiche la liste des variables à remplir.

```bash
npm run dev
```

L'API démarre sur http://localhost:3000. Les comptes, les favoris et les parties sont enregistrés dans `backend/src/data/db.json`, créé automatiquement et jamais envoyé sur GitHub.

</details>

<details open>
<summary><b>2. Le frontend</b></summary>

<br>

Dans un deuxième terminal :

```bash
cd frontend
npm ci
npm start
```

L'application s'ouvre sur http://localhost:4200. Le serveur Angular redirige les appels `/api` vers le backend (voir `proxy.conf.json`).

</details>

<details>
<summary><b>Organisation du code</b></summary>

<br>

```
backend/src/
├── config/        lecture et validation du .env
├── routes/        une route par ressource
├── controllers/   reçoivent la requête et renvoient la réponse
├── services/      la logique : Adzuna, IA, simulations, favoris, profil
├── models/        types et schémas Zod
├── middlewares/   authentification et validation
├── errors/        erreurs HTTP
└── data/          base lowdb

frontend/src/app/
├── components/    tous les composants (pages et éléments réutilisables)
├── services/      les seuls à appeler l'API, plus la voix et le micro
├── interfaces/    tous les types partagés
├── guards/        protection des pages privées
├── interceptors/  ajout du jeton et déconnexion si la session expire
├── pipes/         affichage des contrats et des salaires
├── validators/    vérification des mots de passe
├── utils/         messages d'erreur et calculs du jeu
└── app.routes.ts  toutes les routes, dont la page 404
```

</details>

## ✦ API

Toutes les routes, sauf l'authentification et les offres, demandent l'en-tête `Authorization: Bearer <jeton>`. Chaque utilisateur ne voit que ses propres données.

<details>
<summary><b>Voir toutes les routes</b></summary>

<br>

| Méthode | Route | Rôle |
|---|---|---|
| `POST` | `/api/auth/register` | Créer un compte |
| `POST` | `/api/auth/login` | Se connecter |
| `GET` | `/api/offers?job=&city=&contract=&page=` | Chercher des offres |
| `GET` | `/api/offers/:id` | Détail d'une offre |
| `GET` `POST` | `/api/favorites` | Lister les favoris, en ajouter un |
| `DELETE` | `/api/favorites/:id` | Retirer un favori |
| `GET` `PUT` | `/api/profile` | Lire et modifier son profil |
| `POST` | `/api/simulations` | Démarrer une journée à partir d'une offre |
| `GET` | `/api/simulations` | Historique des parties |
| `GET` `DELETE` | `/api/simulations/:id` | Lire ou supprimer une partie |
| `POST` | `/api/simulations/:id/replies` | Répondre à la situation en cours |
| `POST` | `/api/simulations/:id/finish` | Terminer la journée et obtenir le résultat |

</details>

```mermaid
sequenceDiagram
    participant J as Joueur
    participant A as Angular
    participant S as Serveur
    participant I as IA
    J->>A: Choisit une offre
    A->>S: POST /simulations
    S->>I: Crée la journée et l'équipe
    I-->>S: Scénario vérifié par Zod
    S-->>A: La journée commence
    loop À chaque situation
        J->>A: Écrit ou dit sa réponse
        A->>S: POST /simulations/:id/replies
        S->>I: Réaction de l'équipe
        S-->>A: Réplique, jauges, effets
    end
    J->>A: Fin ou arrêt de la journée
    A->>S: POST /simulations/:id/finish
    S-->>A: Score, verdict, points forts
```

## ✦ Tests

```bash
cd frontend
npm test -- --watch=false   # 85 tests unitaires (composants, services, garde, intercepteur, pipes)
npm run build               # compilation de production

cd ../backend
npm run typecheck           # vérification des types
```

## ✦ Choix techniques

| | |
|---|---|
| **Tout est typé** | Il n'y a aucun `any`. Les réponses de l'IA sont vérifiées avec Zod avant d'être utilisées. |
| **Une IA de secours** | Si la première IA ne répond pas, le serveur réessaie une fois après 2 secondes, puis passe à l'autre. Si aucune ne répond, une journée générique de secours permet quand même de jouer, et l'interface le signale. |
| **Une interface soignée** | Chaque page gère le chargement, les erreurs (avec un bouton pour réessayer) et l'état vide. Le site s'adapte aux téléphones, et les jauges, le radar et les messages sont lisibles par les lecteurs d'écran. |
| **Sécurité** | Les mots de passe sont hachés avec bcrypt, les sessions utilisent des jetons JWT valables 7 jours, toutes les entrées sont validées et les clés restent côté serveur, dans un `.env` ignoré par Git. |

<div align="center">

<br>

<sub>Fait avec soin par <b>Malak Melhaoui</b> et <b>Insafe</b> · Master MIAGE · Université Paris 1 Panthéon-Sorbonne · 2026</sub>

</div>
