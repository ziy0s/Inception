*This project has been created as part of the 42 curriculum by zaissi.*

## Description
Inception is a containerized infrastructure project that demonstrates modern system administration practices using Docker. The stack consists of three isolated services: **NGINX** (acting as a reverse proxy with TLS 1.2/1.3 encryption), **WordPress + PHP-FPM** (dynamic web application), and **MariaDB** (relational database). 

The project emphasizes container best practices: custom Dockerfiles based on Alpine/Debian, strict network isolation via a user-defined Docker bridge, persistent storage through Docker volumes bind-mounted to the host, secure credential management via `.env` files and Docker secrets, and adherence to the PID 1 lifecycle principle (no `tail -f` or infinite loops). All services are orchestrated via `docker-compose` and bootstrapped through a root-level `Makefile`.

### Virtual Machines VS Docker
- 

## Instructions
### Prerequisites
- A Linux VM (Debian or Alpine recommended)
- Docker & Docker Compose v2 installed
- `make` utility
- DNS resolution configured: `zaissi.42.fr` → `127.0.0.1`

### Usage
```bash
# Build and start the entire infrastructure
make

# Stop the infrastructure (keep volumes)
make down

# Stop, remove containers, and delete all data volumes
make fclean

# Full rebuild and restart
make re
```

## Resources
- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/)
- [Linux Namespaces & Cgroups](https://www.man7.org/linux/man-pages/man7/namespaces.7.html)
- [NGINX TLS Configuration Guide](https://nginx.org/en/docs/http/configuring_https_servers.html)
- [WordPress Docker Best Practices](https://hub.docker.com/_/wordpress)

## Additional Section
In this section I will explain how docker work.
docker run this chain :
```txt
    [ docker CLI ] -> [ docker deamon ] -> [ containerd ] -> [ runc ] -> [ kernel ]
```

### Docker CLI
Docker CLI it translate YAML file to JSON data using Compose, than send request to dockerd via REST API by opening **/var/run/docker.sock**
example of request method and endpoint => [ POST /v1.45/containers/create ]

### Docker Deamon (Dockerd)
It's responsible for :
- Image Management
- Networks
- Volumes
it doesn't run container, it just conversion request to orders can containerd understand it.

### Containerd

it's supervises the lifecycle of containers (start | stop | restart | delete ...), it doing that using runtime wich is runc

### Runc
it's OCI runtime (**Open Container Initiative Runtime**), a low-level software component responsible for the final execution of a container on a host operating system.
The OCI runtime performs the "heavy lifting" by interacting directly with the Linux kernel to create the isolated environment for a process.
it main tasks is :

    - Namespace Isolation: Uses Linux namespaces (PID, Network, Mount, etc.)
        to isolate the container from the host and other containers.

    - Resource Management: Configures cgroups (control groups)
        to limit resources like CPU, memory, and I/O.

    - Filesystem Setup: Unpacks the OCI Image Bundle into a root filesystem (rootfs)
        and sets it as the container's root using pivot_root or chroot.

    - Lifecycle Management: Handles the standard container operations: Create, Start, Kill, and Delete.
