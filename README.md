# TaskFlow - Application de Gestion de Tâches

Une application complète de gestion de tâches avec un frontend React et un backend Node.js/Express avec MongoDB.

## Structure du projet

```
tdSonie/
├── TaskFlowBackend/           # Backend Node.js/Express/MongoDB
│   ├── controllers/  # Logique métier
│   ├── models/       # Schémas Mongoose
│   ├── routes/       # Endpoints API
│   ├── .env          # Variables d'environnement (non versionné)
│   ├── .env.example  # Template .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── TaskFlowclient/   # Frontend React
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## Prérequis

- Node.js (v16+)
- npm ou pnpm
- MongoDB (local ou Atlas)

## Installation & Démarrage

### 1. Préparer MongoDB

**Option A : MongoDB local**
```bash
mongod
```

**Option B : MongoDB Atlas (cloud)**
- Créer un compte sur https://www.mongodb.com/cloud/atlas
- Créer un cluster
- Récupérer la connection string et la mettre dans `TaskFlowBackend/.env`

### 2. Démarrer le serveur backend

```bash
cd TaskFlowBackend
npm install
cp .env.example .env
# Éditer .env si vous utilisez MongoDB Atlas
npm run dev
```

**Le serveur démarre sur http://localhost:5000**

Vérifier que ça marche :
```bash
curl http://localhost:5000/api/ping
# Réponse attendue : {"message":"Serveur TaskFlow operationnel"}
```

### 3. Démarrer le client frontend

```bash
cd TaskFlowclient
npm install
npm run dev
```

**Le frontend démarre sur http://localhost:5173**

Ouvrir http://localhost:5173 dans le navigateur.

## Variables d'environnement (TaskFlowBackend/.env)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskflow
NODE_ENV=development
```

Pour MongoDB Atlas :
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/taskflow
NODE_ENV=development
```

## API Endpoints

### Récupérer toutes les tâches
```
GET /api/tasks
Réponse : [{ _id, title, description, status, createdAt, updatedAt }, ...]
```

### Créer une tâche
```
POST /api/tasks
Body : { title, description, status }
Réponse : { _id, title, description, status, createdAt, updatedAt }
Codes d'erreur : 400 (données invalides), 500 (serveur)
```

### Mettre à jour le statut
```
PUT /api/tasks/:id
Body : { status }
Réponse : { _id, title, description, status, createdAt, updatedAt }
Codes d'erreur : 400 (ID invalide), 404 (tâche non trouvée), 500
```

### Supprimer une tâche
```
DELETE /api/tasks/:id
Réponse : { message: "Tâche supprimée avec succès" }
Codes d'erreur : 400 (ID invalide), 404 (tâche non trouvée), 500
```

## Fonctionnalités

✅ Créer une tâche avec titre, description et statut
✅ Lister toutes les tâches
✅ Voir les détails d'une tâche
✅ Modifier le statut d'une tâche
✅ Supprimer une tâche
✅ Interface utilisateur responsive
✅ API RESTful sécurisée
✅ Gestion d'erreurs complète

## Architecture

### Backend (MVC)
- **Models** : Schéma MongoDB via Mongoose
- **Controllers** : Logique métier +try/catch + codes HTTP appropriés
- **Routes** : Endpoints RESTful

### Frontend
- **Pages** : Dashboard (liste), TaskDetail (détail)
- **Composants** : TaskForm (création), TaskCard (mini-card)

## Codes HTTP

- **200** : Succès (lecture/mise à jour/suppression)
- **201** : Ressource créée
- **400** : Données invalides (validation échouée)
- **404** : Ressource non trouvée
- **500** : Erreur serveur

## Dépannage

**Erreur "Cannot find module"**
```bash
cd TaskFlowBackend && npm install
cd ../TaskFlowclient && npm install
```


**CORS error**
- Backend écoute sur :5000, frontend sur :5173
- CORS est activé uniquement pour http://localhost:5173

