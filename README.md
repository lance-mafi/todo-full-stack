# Todo Full Stack

A full stack task management application completed as an individual assessment at Dev Academy Aotearoa.

The project connects a React frontend to an Express API and a database, with TanStack Query managing task fetching and mutations.

## Features

- View, add, update and delete tasks.
- Form accessibility improvements completed for the WD03 Forms assessment.
- SQLite for local development.
- PostgreSQL support in the production database configuration.

## Technologies

- **Frontend:** React, TypeScript and TanStack Query.
- **Backend:** Node.js and Express.
- **Database:** Knex, SQLite and PostgreSQL.
- **Development tools:** Vite, tsx and esbuild.
- **Testing tools:** Vitest and React Testing Library.

## Getting Started

You will need Node.js and npm installed.

Clone the repository and install dependencies:

```bash
git clone https://github.com/lance-mafi/todo-full-stack.git
cd todo-full-stack
npm install
```

Create the local database tables:

```bash
npm run knex -- migrate:latest
```

Populate the database with starter data:

```bash
npm run knex -- seed:run
```

Start the frontend and backend development servers:

```bash
npm run dev
```

Open the frontend URL printed by Vite in the terminal.

Local development uses a SQLite database at `server/db/dev.sqlite3`.

## Available Commands

| Command                          | Purpose                                            |
| -------------------------------- | -------------------------------------------------- |
| `npm run dev`                    | Start the frontend and backend development servers |
| `npm run build`                  | Build the client and server for production         |
| `npm start`                      | Run the built production server                    |
| `npm test`                       | Start Vitest                                       |
| `npm run lint`                   | Check the code with ESLint                         |
| `npm run knex -- migrate:latest` | Apply database migrations                          |
| `npm run knex -- seed:run`       | Populate the database using seed files             |

## How It Works

Task data flows from the database through Knex and Express API routes to the frontend API client. TanStack Query manages fetching and mutations, and React displays the tasks and forms.

User actions travel back through the API to update the database.

## My Contributions

I completed this project individually using a Dev Academy starter template.

My work included completing the full stack task application, adding PostgreSQL support for Render deployment, and improving form accessibility for the WD03 assessment.

## What I Learned

This project helped me practise connecting the database, server, API client and React components into a complete application.

It also gave me experience managing data changes with TanStack Query and reviewing form accessibility.

## Credits

Application implementation by Lance Mafi.

Starter template and assessment brief provided by Dev Academy Aotearoa. The original instructions are preserved in [CHALLENGE.md](./CHALLENGE.md).
