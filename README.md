# Stock Market Simulation Service

A high-availability simplified stock market engine developed for the Software Development Internship recruitment task.

## 🚀 Key Features

*   **RESTful API**: Full implementation of all required endpoints.
*   **High Availability (HA)**: The system remains operational even if an instance is killed (via `/chaos`).
*   **Persistence**: Shared state managed by Redis, ensuring data consistency across multiple instances.
*   **Load Balancing**: Nginx acts as a reverse proxy, distributing traffic between application replicas.
*   **Scalability**: Ready to scale to multiple instances via Docker Compose.

## 🛠 Tech Stack

*   **Runtime**: Node.js (v18+)
*   **Language**: TypeScript
*   **Framework**: Fastify (high-performance backend framework)
*   **Database**: Redis (atomic operations for stock quantities)
*   **Infrastructure**: Docker, Docker Compose, Nginx

## 🏃 How to Run

The solution is containerized and can be started with a single command. 

**Prerequisites:**
*   Docker and Docker Compose installed.
*   Port of your choice is available.

**Execution:**
To start the service on a specific port (e.g., 8080), run:
```bash
chmod +x run.sh
./run.sh 8080