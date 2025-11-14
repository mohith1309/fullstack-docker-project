# Cognifyz Full Stack Project (All 8 Tasks) — Docker-enabled

This project includes all 8 internship tasks and now supports Docker for an easy local run.

## What's included
- Backend: Express + EJS + Sequelize (MySQL) + JWT auth + express-validator + node-cron + node-cache.
- Frontend: React + React Router + Bootstrap.
- Dockerfiles for backend and frontend and docker-compose to run MySQL + backend + frontend.
- db_seed.sql to create tables.

## Run with Docker (recommended)
1. Make sure Docker and docker-compose are installed.
2. From the project root, run:
   ```
   docker-compose up --build
   ```
3. Backend: http://localhost:5000
   - EJS form: http://localhost:5000/ejs/form
   - API: http://localhost:5000/api/items
4. Frontend: http://localhost:3000

## Non-Docker run (manual)
*Follow earlier instructions in the non-docker README if you prefer to run locally without containers.*

## Submission tips
- Record 2–3 minute video demonstrating:
  - Starting docker-compose and services running.
  - Visiting EJS form and submitting.
  - Signing up, logging in, creating items via frontend.
  - Hitting an API route (e.g., /api/items or /api/weather if configured).
- Post on LinkedIn and include required hashtags and tag Cognifyz Technologies.

