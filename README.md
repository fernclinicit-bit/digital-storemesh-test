# Storemesh - IT Infrastructure Developer Qualification Demo

This repository contains the multi-container Docker configuration for the Storemesh IT Infrastructure Developer Qualification Test. The environment orchestrates a **React.js Frontend**, a **Django Backend**, a **PostgreSQL Database**, and an **Nginx Reverse Proxy**.

---

## 🛠️ System Architecture

The overall design of the web application environment is illustrated below. The architecture isolates the database and application servers inside a private Docker bridge network, exposing only the Nginx reverse proxy to the public internet.

### Architecture Diagram
![System Architecture Diagram](architecture-diagram.jpg)

### Interaction and Data Flow
```mermaid
graph TD
    Client[Web Browser / Client] -->|HTTP: Port 80| Nginx[Nginx Reverse Proxy]
    
    subgraph Docker Compose Network [storemesh-network]
        Nginx -->|Proxy Pass: / | Frontend[React.js Frontend Container:3000]
        Nginx -->|Proxy Pass: /api & /admin| Backend[Django Backend Container:8000]
        Backend -->|Database Connection| DB[(PostgreSQL 15.2 Database:5432)]
        
        Nginx -.->|Serve Static Files| Volumes[(Shared django_static Volume)]
        Backend -.->|Write Static Files| Volumes
    end
```

1. **Nginx Reverse Proxy (Port 80):** Serves as the single entry point. Incoming traffic is inspected and routed:
   - Requests starting with `/api/` or `/admin/` are routed to the Django backend.
   - All other requests (e.g. `/`, `/assets/`, page routes) are forwarded to the React.js frontend.
   - Direct serving of Django static files (e.g., admin stylesheets) is handled via a shared Docker volume for performance.
2. **React.js Frontend (Port 3000):** Built using Vite and React. Run in a lightweight Node container utilizing Vite's preview mode to serve the production-built distribution.
3. **Django Backend (Port 8000):** Django 4.2 framework powered by Gunicorn. It includes a custom socket-check entrypoint script that ensures PostgreSQL is ready to accept connections before running migrations and starting the WSGI server.
4. **PostgreSQL Database (Port 5432):** Official PostgreSQL 15.2 image. Data is persisted on the host machine using a named Docker volume (`postgres_data`).

---

## 🚀 How to Build and Run the Environment

### Prerequisites
Make sure you have the following installed on your machine:
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) (includes Docker Compose)
* Git (optional, for cloning)

### Step 1: Clone the Repository
```bash
git clone <your-repository-url>
cd digital-storemesh-test
```

### Step 2: Build and Launch the Containers
Run the following command to build the Docker images and start the services in the background:
```bash
docker compose up --build -d
```
*Note: The `--build` flag ensures that the custom Dockerfiles for Django and React are built, and `-d` runs the containers in detached (background) mode.*

### Step 3: Check Container Status
Verify that all containers are healthy and running:
```bash
docker compose ps
```
You should see:
* `storemesh_nginx` - Up (healthy)
* `storemesh_frontend` - Up
* `storemesh_backend` - Up
* `storemesh_db` - Up (healthy)

### Step 4: Verify in Browser
* **Frontend UI:** Open your browser and navigate to [http://localhost](http://localhost). You should see the custom Digital Storemesh landing page showing connection success with the backend and database.
* **Django Admin:** Navigate to [http://localhost/admin/](http://localhost/admin/) to access the Django administration panel.
* **REST API Status:** Navigate to [http://localhost/api/status/](http://localhost/api/status/) to verify the API response format.

---

## 📦 Project Directory Structure

```
digital-storemesh-test/
├── docker-compose.yml       # Docker compose orchestration file
├── README.md                # Deployment and architecture documentation
├── architecture-diagram.jpg # Visual system diagram
├── backend/
│   ├── Dockerfile           # Multi-stage Python build for Django
│   ├── requirements.txt     # Python dependencies (Django 4.2, psycopg2, Gunicorn)
│   ├── entrypoint.sh        # DB-readiness checker and migration script
│   ├── manage.py            # Django CLI script
│   └── storemesh/           # Django settings, URLs and WSGI configurations
├── frontend/
│   ├── Dockerfile           # Multi-stage Node/Vite build for React
│   ├── package.json         # Node.js dependencies
│   ├── vite.config.js       # Vite configuration
│   ├── index.html           # HTML template
│   └── src/                 # React application components and styling
└── nginx/
    └── nginx.conf           # Reverse proxy routing rules and upstream definitions
```

---

## 🛑 Clean Up and Shutdown

To stop the containers and remove the created network, run:
```bash
docker compose down
```

To also delete the database volume data (this will delete all records in PostgreSQL):
```bash
docker compose down -v
```
