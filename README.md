# Team Task Manager (MERN)

A starter MERN application built with MVC folder architecture.

## Features

- Authentication (Signup/Login)
- Role-based access control (Admin/Member)
- Project management
- Task creation, assignment, and status tracking
- Dashboard layout
- REST API with MongoDB

## Structure

- `backend/` - Express API, models, controllers, routes, middleware
- `frontend/` - React app with pages, components, and services

## Getting Started

### Backend

1. `cd backend`
2. `npm install`
3. Create `.env` from `.env.example`
4. `npm run dev`

### Frontend

1. `cd frontend`
2. `npm install`
3. `npm run start`

## Deployment

The app is ready for deployment on Railway or a similar service.

- Backend: `cd backend && npm install && npm start`
- Frontend: `cd frontend && npm install && npm run build && npm run serve`

Railway can deploy the backend from `backend/` and serve the built frontend from `frontend/`.
