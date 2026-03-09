# Todo Lsist CQRS

Implémentation du principe d'architecture **CQRS** sur un sujet volontairement basique : Gestion de tâches (Todo List).

Stack technologique :

- Bun
- Hono
- TypeScript
- TypeORM
- MariaDB

## Fonctionnalités

### Commands

- `CreateTaskCommand`
- `CompleteTaskCommand`
- `DeleteTaskCommand`

### Queries

- `GetTaskByIdQuery`
- `ListTasksQuery`

### Handlers

- `CreateTaskHandler`
- `CompleteTaskHandler`
- `DeleteTaskHandler`
- `GetTaskByIdHandler`
- `ListTasksHandler`

## Structure

```txt
src/
├── application/
│   ├── commands/
│   └── queries/
├── domain/
│   ├── entities/
│   ├── repositories/
│   └── types/
├── infrastructure/
│   ├── api/
│   ├── config/
│   └── persistence/
├── app.ts
└── index.ts
```

## Démarrage

### API + DB exécutées via Docker Compose

```bash
docker compose up --build
```

API disponible sur :

```txt
http://localhost:3000
```

### API exécutée directement sur la machine hôte (sans Docker) + DB exécutée via Docker Compose

```bash
cd app
bun install
cp .env.example .env
bun start
```

## Endpoints

### Healthcheck

```http
GET /health
```

### Créer une tâche

```http
POST /tasks
Content-Type: application/json

{
  "title": "Apprendre le pattern d'architecture logicielle CQRS",
  "content": "CQRS signifie : Command Query Responsibility Segregation"
}
```

### Lister les tâches

```http
GET /tasks
```

### Obtenir une tâche

```http
GET /tasks/:id
```

### Marquer comme terminée

```http
PATCH /tasks/:id/complete
```

### Supprimer une tâche

```http
DELETE /tasks/:id
```

## Application de CQRS

- les **commands** passent par un **repository d'écriture** : `TaskCommandRepository`
- les **queries** passent par un **repository de lecture** : `TaskQueryRepository`
- les handlers sont spécialisés lecture ou écriture

Ici, lecture et écriture partagent la **même base de données**. Il serait possible d'employer 2 bases de données distinctes.

--

!["Logotype Shrp"](https://sherpa.one/images/sherpa-logotype.png)

**Alexandre Leroux**  
_Enseignant / Formateur_  
_Développeur logiciel web & mobile_

Nancy (Grand Est, France)

<https://shrp.dev>
