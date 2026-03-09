# Todo List (version sans CQRS)

Stack technologique :

- Bun
- Hono
- TypeScript
- TypeORM
- MariaDB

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

--

!["Logotype Shrp"](https://sherpa.one/images/sherpa-logotype.png)

**Alexandre Leroux**  
_Enseignant / Formateur_  
_Développeur logiciel web & mobile_

Nancy (Grand Est, France)

<https://shrp.dev>
