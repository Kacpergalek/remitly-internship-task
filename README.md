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
```
The service will be available at `http://localhost:8080`.

## 📍 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/stocks` | Get current bank stock levels. |
| `POST` | `/stocks` | Initialize/Reset bank stocks (Body: `{"stocks": [{"name": "AAPL", "quantity": 100}]}`). |
| `GET` | `/wallets/:id` | View specific wallet content. |
| `GET` | `/wallets/:id/stocks/:name` | Get quantity of a specific stock in a wallet. |
| `POST` | `/wallets/:id/stocks/:name` | Buy or Sell stock (Body: `{"type": "buy"}` or `{"type": "sell"}`). |
| `GET` | `/log` | View transaction history (Audit Log). |
| `POST` | `/chaos` | **Kill the current instance** to test High Availability. |

## 🧪 Testing Resiliency (Chaos Mode)

This project is designed to handle instance failures:
1. Send a few requests to `/stocks` to see the load balancer in action (check logs).
2. Call `POST http://localhost:8080/chaos`. One of the application replicas will crash.
3. Immediately send another request to `/stocks`. 
4. **Result:** Thanks to Nginx's `proxy_next_upstream` and Docker's replication, the system remains fully operational, and the second instance takes over the traffic seamlessly.

## 📁 Project Structure

* `src/app.ts` - Server entry point & Fastify initialization.
* `src/routes.ts` - API endpoint definitions & business logic.
* `src/storage.ts` - Redis integration & atomic operations.
* `nginx.conf` - Load balancer configuration.
* `docker-compose.yml` - Infrastructure orchestration.