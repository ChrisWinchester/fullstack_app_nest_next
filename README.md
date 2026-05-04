# Character Management Application

A full-stack character management app built with **Next.js** (frontend) and **NestJS** (backend), connected via **GraphQL**.

## Tech Stack

### Backend (`apps/api`)
- NestJS + GraphQL (code-first, Apollo)
- Prisma ORM with SQLite
- `better-sqlite3` driver adapter (Prisma 7)

### Frontend (`apps/web`)
- Next.js 16 (App Router)
- GraphQL Codegen (`client-preset`) — fully typed queries
- React Query (`@tanstack/react-query`) — data fetching & caching
- `nuqs` — URL-synced filter state
- `graphql-request` — GraphQL fetcher

---

## Local Setup

### Prerequisites
- Node.js ≥ 18
- pnpm 8

### 1. Install dependencies

```bash
pnpm install
```

### 2. Set up the database and seed

```bash
cd apps/api

# Run migrations (creates dev.db)
pnpm db:migrate

# Seed with 20 sample characters
pnpm db:seed
```

### 3. Start both apps

From the repo root:

```bash
pnpm dev
```

- API: http://localhost:3000/graphql
- Web: http://localhost:3001

---

## GraphQL API

### Query: `characters`

```graphql
query GetCharacters($filter: CharacterFilterInput) {
  characters(filter: $filter) {
    id
    image
    name
    status    # ALIVE | DEAD | UNKNOWN
    gender    # MALE | FEMALE | UNKNOWN
    description
  }
}
```

Filter by status, gender, or search by name/description:

```graphql
# Filter by status + gender
{ characters(filter: { status: ALIVE, gender: FEMALE }) { id name } }

# Text search across name and description
{ characters(filter: { search: "scientist" }) { id name description } }
```

---

## Re-generating GraphQL types (frontend)

After changing the schema or queries:

```bash
cd apps/api && pnpm dev       # API must be running (or schema.gql must exist)
cd apps/web && pnpm codegen   # Regenerates __generated__/
```
