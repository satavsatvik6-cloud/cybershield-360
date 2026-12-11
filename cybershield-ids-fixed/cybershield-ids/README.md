# CyberShield IDS — College SOC Monitoring Project

A controlled, educational Intrusion Detection System (IDS) and Security Operations Center dashboard.

## Modules
- SOC Dashboard
- Controlled Attack Simulator (synthetic events only)
- IDS rule engine + explainable detection
- Alert management
- Incident management
- Honeypot simulation
- Security logs
- Network topology
- Threat analysis
- Admin overview
- PostgreSQL + Prisma
- `robots.txt` + `sitemap.xml`
- Health endpoint: `/api/health`

## Safety
The simulator and honeypot generate synthetic telemetry only. They do not execute real attacks, credential attacks, DDoS, exploitation, or scanning of external systems.

## Fast local setup (WSL / Linux)
Requirements: Node.js 22+, npm, Docker Desktop with WSL integration.

```bash
cp .env.example .env
docker compose up -d
npm install
npx prisma generate
npm run db:push
npm run db:seed
npm run verify
npm run dev
```

Open `http://localhost:3000`.

## Database
Default local PostgreSQL credentials are in `.env.example` and `docker-compose.yml`. Change them for any shared or production environment.

## Production readiness warning
The included login screen is a visual demo only; it does not authenticate users or protect routes. The admin page is also not access-controlled. Do not expose this project to the public internet or use it with real security telemetry until real authentication, authorization, session management, rate limiting, audit controls, and production secrets management have been implemented and reviewed.

Before deployment, configure a managed PostgreSQL database and environment variables in the hosting provider. Never commit `.env` or real credentials.
