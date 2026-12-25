# Krikbuzz Live

A mobile-first live cricket match centre. This repository starts with Milestone 1: a React/Vite client, Spring Boot 3 / Java 21 API, PostgreSQL, and Docker Compose.

## Prerequisites
- Java 21
- Node.js 20+
- Docker Desktop (recommended)
- Maven (or use the included Maven wrapper after generating it with `mvn wrapper:wrapper`)

## Start PostgreSQL
```bash
docker compose up -d postgres
```

## Start backend
```bash
cd backend
mvn spring-boot:run
```
Backend: http://localhost:8080  
Health check: http://localhost:8080/api/health

## Start frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

## Environment
Copy `.env.example` to `.env` and configure secrets before deployment. Never commit real API keys or JWT secrets.

## Milestones
- [x] M1 foundation: React/Vite, Spring Boot 3, Java 21, PostgreSQL, health endpoint, responsive shell.
- [ ] M2 authentication and server-enforced fan/admin roles.
- [ ] M3 persistent ball engine and scorecard.
- [ ] M4 WebSocket fan-out and sequence-based reconnect replay.
- [ ] M5 predictions and leaderboard.
- [ ] M6 chat, rate limiting, moderation.
- [ ] M7 Gemini commentary, grounded Ask the Match, UI states and accessibility.
- [ ] Load/contract tests and deployment hardening.

This first delivery is an executable foundation, not a claim that M2–M7 are already complete.
