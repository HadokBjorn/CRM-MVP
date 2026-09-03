# crm-front (CRM BOX)

Frontend do CRM inspirado no Wealthbox. React 19 + Vite + TypeScript + Tailwind v4 + [shadcn/ui](https://ui.shadcn.com) (base Base UI, preset Nova) + React Query + React Router. Consome a API em [`../crm-api`](../crm-api).

## Setup

```bash
pnpm install

# a API precisa estar rodando (ver ../crm-api/README.md):
#   docker compose up -d   (dentro de crm-api)
#   pnpm run seed
#   pnpm run start:dev

pnpm run dev   # http://localhost:5173
```

Variáveis de ambiente (`.env` / `.env.example`): `VITE_API_URL` (padrão `http://localhost:3000/api`).

## Auth (stub atual)

Sem Keycloak integrado, o backend lê o papel de dev do header `x-dev-role` (ver `crm-api/src/common/auth/auth.guard.ts`). O seletor no rodapé da sidebar (**Papel de dev**) troca esse header em toda requisição — é assim que se testa a autorização: excluir um registro só é permitido com o papel **Admin**. A lógica fica em [`src/lib/dev-role.ts`](src/lib/dev-role.ts) e [`src/hooks/use-dev-role.ts`](src/hooks/use-dev-role.ts); trocar pelo Keycloak depois não deve exigir mudanças nas telas.

## Estrutura

```
src/
  components/
    layout/        # AppSidebar, AppLayout, DevRoleSwitcher
    ui/             # componentes shadcn (gerados, não editar à mão além do necessário)
  features/
    households/     # api (React Query), form dialog, página de listagem
    contacts/       # idem + página de detalhe (feed de atividades)
    activities/      # hooks do feed aninhado em /contacts/:id/activities
    opportunities/    # idem, com labels de estágio
    tasks/             # idem, com labels de status/prioridade
    dashboard/          # health check + contadores
  lib/
    api-client.ts   # axios com baseURL + header x-dev-role
    dev-role.ts     # stub de papel (ver seção Auth)
  types/crm.ts      # tipos espelhando prisma/schema.prisma do crm-api
```

## Páginas

| Rota | Descrição |
| --- | --- |
| `/` | Dashboard — status da API + contadores |
| `/households` | Famílias — listar/criar/remover |
| `/contacts` | Contatos — listar/buscar/criar/remover |
| `/contacts/:id` | Detalhe do contato — oportunidades, tarefas, feed de atividades |
| `/opportunities` | Pipeline — listar/criar/remover |
| `/tasks` | Tarefas — listar/filtrar por status/trocar status/criar/remover |

## Scripts

```bash
pnpm run dev         # servidor de desenvolvimento
pnpm run build        # typecheck + build de produção em dist/
pnpm run typecheck      # só typecheck
pnpm run lint            # eslint
pnpm run format           # prettier --write
```

## Próximos passos (roadmap, ver `../crm-api/CONTEXT.md`)

1. Trocar o dev-role stub pela sessão real do Keycloak.
2. Kanban de oportunidades com drag & drop (hoje é uma tabela simples).
3. Feed de atividades em tempo real via WebSocket.
4. Code-splitting (o bundle já passou de 500 kB — ok para uma base, vale revisitar).
