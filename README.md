# Order Management Microservice

A scalable Node.js microservice implementing REST APIs and event-driven workflows using Redis Pub/Sub. Built with clean layered architecture and containerized using Docker.

## Tech Stack
- Node.js
- Express
- MongoDB
- Redis
- Docker

## Run Locally
docker-compose up --build

## APIs
POST /orders
GET /orders
GET /orders/:id
PATCH /orders/:id

## Architecture
Controller -> Service -> MongoDB
Redis Pub/Sub for async event-driven communication

## Scalability
Stateless service design.
Can scale horizontally behind load balancer.
Redis decouples event processing.
