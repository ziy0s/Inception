# DEV_DOC.md - Developer Documentation

> This project has been created as part of the 42 curriculum by <login>.
> Version: 1.0 | Last Updated: <date>

This document details the technical architecture, build workflow, low-level container mechanics, and operational commands required to develop, deploy, and maintain the Inception infrastructure.

---

## 1. Environment Setup & Prerequisites

Before building the stack, ensure the host Virtual Machine meets the following requirements:

- Operating System: Debian or Alpine Linux (stable release)
- Docker Engine >= 20.10 with Compose plugin (`docker compose`)
- `make` utility installed
- Git repository initialized with `.gitignore` configured
- Host DNS resolution configured:
  Add `<VM_IP> <login>.42.fr` to `/etc/hosts`

---

## 2. Build and launch the project
#### 2.1 Makefile
- **Start**: Run `make` at the repository root. The Makefile handles image building, volume creation, and container startup.
- **Stop**: Run `make down` to gracefully stop all containers.
- **Full Reset**: Run `make re` to wipe all containers, networks, images, and volumes. Re-run `make` to rebuild from scratch.

#### 2.2 Docker Compose
- **Start**: Run `docker-compose -f srcs/docker-compose.yml --env-file srcs/.env up -d --build` at the repository root. The Makefile handles image building, volume creation, and container startup.
- **Stop**: Run `docker-compose -f srcs/docker-compose.yml --env-file srcs/.env down` to gracefully stop all containers.
- **Full Reset**: Run `docker compose -f srcs/docker-compose.yml --env-file srcs/.env down && docker compose -f srcs/docker-compose.yml --env-file srcs/.env up -d --build` to wipe all containers, networks, images, and volumes.

---

## 3. Container & Volume Management Commands

The following commands are essential for developing, debugging, and maintaining the Inception infrastructure. All Docker Compose commands target `srcs/docker-compose.yml` to ensure consistency.

### 🐳 Container Lifecycle
```bash
# View status, ports, and uptime of all services
docker compose -f srcs/docker-compose.yml ps

# Start/create containers in detached mode
docker compose -f srcs/docker-compose.yml up -d

# Gracefully stop and remove containers + networks (preserves data)
docker compose -f srcs/docker-compose.yml down

# Restart a single service without affecting others
docker compose -f srcs/docker-compose.yml restart nginx
docker compose -f srcs/docker-compose.yml restart wordpress
docker compose -f srcs/docker-compose.yml restart mariadb

# Stop containers without removing them
docker compose -f srcs/docker-compose.yml stop

# Resume stopped containers
docker compose -f srcs/docker-compose.yml start

# Follow live logs from all services
docker compose -f srcs/docker-compose.yml logs

# Open an interactive shell inside a running container
docker compose -f srcs/docker-compose.yml exec wordpress /bin/bash
docker compose -f srcs/docker-compose.yml exec mariadb /bin/bash
docker compose -f srcs/docker-compose.yml exec nginx /bin/bash

# View active processes and PIDs inside a container (useful for PID 1 verification)
docker compose -f srcs/docker-compose.yml top wordpress

```
### 💾 Volumes
```bash
# View all volumes
docker volume ls

# Show specific volume
docker volume inspect <volume_name>

# Delete volume
docker volume rm <volume_name>

```

---

## 4. Directory Structure:
```txt
├── Makefile                 # Root entry point for build/lifecycle
├── README.md
├── USER_DOC.md
├── DEV_DOC.md
└── srcs/
    ├── .env                 # sensitive environment variables
    ├── docker-compose.yml   # Service orchestration definition
    └── requirements/
        ├── nginx/           # Dockerfile + conf/run.sh
        ├── wordpress/       # Dockerfile + entrypoint.sh
        ├── mariadb/         # Dockerfile + run.sh
        └── bonus/           # Bonus Directory
            ├── adminer         # Dockerfile
            ├── cAdvisor        # Dockerfile
            ├── ftp             # Dockerfile + entrypoint.sh + vsftpd.conf
            ├── nodejs          # Dockerfile + server.js + public/
            └── redis           # Dockerfile
```