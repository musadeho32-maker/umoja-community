# Umoja Community API

A NestJS REST API for discovering and creating communities.

## Requirements
- Node.js 20 or later
- npm

## Setup

```bash
npm install
npm run start:dev
```

The API runs at `http://localhost:3000/api` by default.

## Communities API

- `GET /api/communities` — list all communities.
- `GET /api/communities?search=kakuma` — search communities by name.
- `GET /api/communities/:id` — retrieve a community by ID (404 if missing).
- `POST /api/communities` — create a community.

Example POST body:

```json
{
  "name": "Kakuma Youth",
  "description": "A community for young people in Kakuma",
  "type": "Youth"
}
```

## Run tests

```bash
npm test
```

## Design
See [docs/design.md](docs/design.md) for user stories, roles, entities, and planned API endpoints.

## Storage
The first version uses an in-memory array in `CommunitiesService`. Data is lost when the server restarts. The storage implementation can be replaced with MongoDB in a later phase without changing the controller.
