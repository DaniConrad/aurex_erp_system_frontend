# Aurex ERP Frontend

Frontend for Aurex ERP built with React + Vite.

In production, it is served with Nginx and only the frontend is exposed. Backend calls are made through `/api/*` via Nginx reverse proxy.

## Stack

- React
- Vite
- Nginx (containerized for production)

## Relevant structure

- `src/`: React application
- `docker/nginx.conf`: Nginx configuration for SPA + `/api` reverse proxy

## Local development

Install dependencies:

```bash
npm install
```

Start the development environment:

```bash
npm run dev
```

Create a local build:

```bash
npm run build
```

Preview the build:

```bash
npm run preview
```

## Production networking contract

- Users access only the frontend by host IP and frontend port.
- The public API is consumed as `http://<HOST_IP>:<FRONT_PORT>/api/...`.
- Nginx reverse proxy:
  - `/api/*` -> internal backend service resolved from env vars (`BACKEND_HOST`, `BACKEND_PORT`).
- The backend must not publish ports to the host.

## Deployment configuration

Port values are intentionally not documented in this public repository.

Use environment variables in the deploy repository (for example `FRONT_PORT`, `DB_LOCAL_PORT`) and keep real values only in private runtime `.env` files.

## Current status

- `docker/nginx.conf`: implemented.
- Frontend `Dockerfile`: implemented (multi-stage Vite build + Nginx runtime).

## Integration note

The Nginx proxy target is parameterized via `BACKEND_HOST` and `BACKEND_PORT`.

Example (do not commit real values):

```env
BACKEND_HOST=<internal-backend-host>
BACKEND_PORT=<internal-backend-port>
```

The container startup validates that `BACKEND_HOST` and `BACKEND_PORT` are set.
