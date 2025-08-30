# todo-cfworker-drizzle-app

A Cloudflare Worker app using [Hono](https://hono.dev/) and [Drizzle ORM](https://orm.drizzle.team/) for a simple Todo API with PostgreSQL (Neon).

## Features

- REST API for users and todos
- Type-safe validation with [zod](https://zod.dev/)
- PostgreSQL schema and migrations managed by Drizzle
- Deployable to Cloudflare Workers

## Getting Started

### 1. Install dependencies

```sh
npm install
```

### 2. Configure Environment

Set your PostgreSQL connection string in `.env` and in [`wrangler.jsonc`](wrangler.jsonc):

```jsonc
"vars": {
  "DATABASE_URL": "your_postgres_connection_string"
}
```

### 3. Run Locally

```sh
npm run dev
```

### 4. Deploy to Cloudflare

```sh
npm run deploy
```

## API Endpoints

- `GET /` — Health check
- `POST /users` — Create a user
- `GET /users` — List users
- `POST /todos` — Create a todo
- `GET /todos` — List todos
- `PUT /todos/:id` — Update a todo
- `DELETE /todos/:id` — Delete a todo

## Migrations

- Edit your schema in [`src/db/schema.ts`](src/db/schema.ts)
- Generate migrations:

  ```sh
  npx drizzle-kit generate:pg
  ```

- Apply migrations:

  ```sh
  npx drizzle-kit push:pg
  ```

## Type Generation

To generate Cloudflare Worker types:

```sh
npm run cf-typegen
```

## Project Structure

```
src/
  index.ts         # Hono app entrypoint
  db/
    db.ts         # Drizzle DB connection
    schema.ts     # Drizzle schema
  utils/
    zod.ts        # Zod validation schemas
migrations/       # Drizzle migrations
wrangler.jsonc    # Cloudflare Worker config
drizzle.config.ts # Drizzle config
```

## License
