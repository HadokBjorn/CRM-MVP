# crm-api

Backend do CRM (inspirado no Wealthbox) para assessores de investimento. NestJS 11 + Prisma 7 + Postgres. Veja [CONTEXT.md](./CONTEXT.md) para o escopo e a arquitetura de referência do projeto completo.

## Stack

- **NestJS 11** — módulos: Households, Contacts, Activities, Opportunities, Tasks (+ Health).
- **Prisma 7 / PostgreSQL** — schema multi-tenant (`Account` como raiz do isolamento).
- **class-validator / class-transformer** — validação de DTOs (`ValidationPipe` global).
- **Auth stub** — `AuthGuard` + `RolesGuard` prontos para trocar por `nest-keycloak-connect` (ver seção Auth abaixo).

## Setup

```bash
pnpm install

# sobe o Postgres do CRM (porta 5435)
docker compose up -d

# aplica o schema no banco
pnpm exec prisma migrate dev --name init

# cria o Account/User de desenvolvimento usados pelo AuthGuard stub
pnpm run seed

# sobe a API em watch mode (http://localhost:3000/api)
pnpm run start:dev
```

Variáveis de ambiente: copie `.env.example` para `.env` (já vem pronto para o `docker-compose.yml` deste repo — Postgres em `localhost:5435`, database `crm_app`).

> O Keycloak (pasta `../keycloack`) sobe separado, em `localhost:8080`, e ainda não está integrado — ver seção Auth.

## Auth (stub atual)

Não há Keycloak integrado ainda. `AuthGuard` (`src/common/auth/auth.guard.ts`) aceita qualquer request e injeta um usuário fixo de desenvolvimento (`accountId: dev-account`, criado pelo `pnpm run seed`). Alterne o papel com o header `x-dev-role`:

```bash
curl http://localhost:3000/api/households \
  -H "x-dev-role: ADMIN"
```

Sem o header, o papel é `ADVISOR`. Endpoints de exclusão (`DELETE`) exigem `ADMIN` — é o exemplo já wired de `@Roles()` + `RolesGuard`.

Quando o Keycloak entrar: trocar `AuthGuard` por um guard real (`nest-keycloak-connect`) que popule `request.user` no formato de `RequestUser` (`src/common/auth/request-user.interface.ts`) — nenhum controller ou service precisa mudar.

## Módulos e rotas

| Módulo | Rotas |
| --- | --- |
| Health | `GET /api/health` |
| Households | `GET,POST /api/households`, `GET,PATCH,DELETE /api/households/:id` |
| Contacts | `GET,POST /api/contacts` (`?search=&householdId=`), `GET,PATCH,DELETE /api/contacts/:id` |
| Activities | `GET,POST /api/contacts/:contactId/activities`, `PATCH,DELETE /api/activities/:id` |
| Opportunities | `GET,POST /api/opportunities`, `GET,PATCH,DELETE /api/opportunities/:id` |
| Tasks | `GET,POST /api/tasks` (`?status=&assigneeId=`), `GET,PATCH,DELETE /api/tasks/:id` |

## Scripts úteis

```bash
pnpm run start:dev        # API em watch mode
pnpm run build             # compila para dist/
pnpm run lint               # eslint --fix
pnpm run format              # prettier --write
pnpm run prisma:migrate       # nova migration a partir do schema
pnpm run prisma:generate       # regenera o client (roda automático após migrate)
pnpm run seed                   # cria o Account/User de dev
```

## Próximos passos (roadmap, ver CONTEXT.md)

1. Integração real com Keycloak (`nest-keycloak-connect`), substituindo o `AuthGuard` stub.
2. Workflows trigger-action (ex.: `EventEmitter2` disparando criação de Task ao criar Contact).
3. Feed social em tempo real via WebSocket (Socket.io) sobre o módulo Activities.
4. Audit log (quem alterou o quê, quando).
5. Frontend React (Vite + React Query, pipeline de oportunidades com drag & drop).
