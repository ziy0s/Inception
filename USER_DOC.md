# User Documentation

## Provided Services
The stack deploys three interconnected services:
- **NGINX**: Acts as the sole public entrypoint. Serves static content, handles TLS 1.2/1.3 encryption, and proxies PHP requests to the WordPress container.
- **WordPress + PHP-FPM**: Runs the WordPress CMS. Processes dynamic requests and interacts with the database.
- **MariaDB**: Stores all WordPress data, user accounts, and configuration settings.

## Starting & Stopping the Project
- **Start**: Run `make` at the repository root. The Makefile handles image building, volume creation, and container startup.
- **Stop**: Run `make down` to gracefully stop all containers.
- **Full Reset**: Run `make re` to wipe all containers, networks, images, and volumes. Re-run `make` to rebuild from scratch.

## Accessing the Website & Admin Panel
1. Ensure your VM's IP is mapped to `zaissi.42.fr` in your local `/etc/hosts` file.
2. Open a browser and navigate to: `https://zaissi.42.fr`
3. The WordPress installation wizard will appear on first run. Follow the prompts to complete setup.
4. Access the admin dashboard at: `https://zaissi.42.fr/wp-admin/`

## Locating & Managing Credentials
- Database and WordPress credentials are **not** hardcoded in Dockerfiles or Compose files.
- Sensitive values are stored in the `srcs/secrets/` directory and injected at runtime via Docker secrets. (not recommanded !!!)
- General configuration (sensitive) is stored in `srcs/.env`.
- To update credentials, modify the secret files and the `.env` file, then run `make down && make` to apply changes.

## Verifying Service Health
Run the following commands to confirm everything is running correctly:
```bash
# Check containers status
docker compose -f srcs/docker-compose.yml ps

# OR
docker container ls -a
```
