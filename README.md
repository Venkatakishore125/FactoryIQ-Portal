# FactoryIQ Portal

FactoryIQ Portal is a manufacturing operations dashboard with a React frontend and a Django REST API. It includes views for projects, production work orders, quality issues, inventory, suppliers, after-sales service requests, and documents.

## Live application

- **Dashboard:** https://factoryiq-portal-frontend.onrender.com/
- **Backend API:** https://factoryiq-portal-sobn.onrender.com/api/
- **Django admin:** https://factoryiq-portal-sobn.onrender.com/admin/

The backend service does not serve a homepage at `/`; use the dashboard link for the React UI.

## Stack

- Frontend: React, Vite, Axios, Recharts, and Lucide
- Backend: Django, Django REST Framework, and SQLite

## Repository layout

```text
backend/
  config/       Django project settings and URL configuration
  portal/       API views, models, and routes
  manage.py
  requirements.txt
frontend/
  src/          React application
  package.json
```

## Run locally

Start the backend in one terminal:

```bash
cd backend
python -m venv .venv
```

Activate the environment, install dependencies, and start Django:

```bash
# Windows PowerShell
.\.venv\Scripts\Activate.ps1

# macOS/Linux (use this instead of the Windows activation command)
source .venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Start the frontend in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend defaults to `http://127.0.0.1:8000/api/` for local development. Set `VITE_API_URL` to change the API base URL; include the trailing slash.

## API routes

- `GET /api/dashboard/` — dashboard summary
- `/api/projects/` — projects
- `/api/work-orders/` — production work orders
- `/api/quality-issues/` — quality issues
- `/api/suppliers/` — suppliers
- `/api/inventory/` — inventory
- `/api/service-requests/` — after-sales service requests
- `/api/documents/` — documents
- `/admin/` — Django admin

The resource routes are Django REST Framework router endpoints.

## Render deployment

This repository uses two Render services:

### Django backend web service

- Root directory: `backend`
- Build command: `pip install -r requirements.txt`
- Start command: `gunicorn config.wsgi:application`

### React static site

- Root directory: `frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL=https://factoryiq-portal-sobn.onrender.com/api/`

The backend's `CORS_ALLOWED_ORIGINS` must include the deployed frontend origin.

## License

No license file is currently included in this repository.