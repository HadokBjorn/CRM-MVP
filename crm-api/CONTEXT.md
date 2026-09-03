# CONTEXT.md

## Escopo do Projeto

Este projeto é um CRM voltado para o setor financeiro, com foco em assessores de investimentos. O objetivo é facilitar a gestão de clientes, oportunidades, tarefas e automações, garantindo segurança, auditabilidade e experiência colaborativa.

## Arquitetura de Referência

- **Frontend (React):** Gerenciamento de estados complexos, cache com React Query, dashboard de pipeline (drag & drop).
- **Backend (NestJS):** Estruturado em módulos: Contacts, Tasks, Workflows, Auth, Activity, Opportunity.
- **Auth (Keycloak):** Gerenciamento de login, proteção de rotas, roles (admin, advisor).
- **DB (Postgres):** Modelo relacional, integridade dos dados financeiros.

## Entidades Principais

- **Account:** Escritório/empresa.
- **User:** Assessor de investimentos.
- **Contact:** Cliente.
- **Household:** Grupo familiar (diferencial).
- **Activity:** Notas, interações, feed social.
- **Opportunity:** Negócios/pipeline.

## Requisitos Funcionais

- CRUD de Contatos e Notas.
- Busca global rápida de clientes.
- Social Feed: Notas em tempo real via WebSocket.
- Workflows: Trigger-Action (ex: criar tarefa automática após novo contato).
- Dashboard de oportunidades (pipeline visual).

## Requisitos Não Funcionais

- Audit Log: Registro de alterações (quem, quando).
- Segurança: Autenticação Keycloak, roles, proteção de rotas.
- Resiliência: Tratamento padronizado de erros (NestJS Filters).

## Estratégia de Implementação

1. Setup de Infra (Docker: Postgres, Keycloak).
2. Modelagem de dados (Prisma).
3. Integração NestJS + Keycloak.
4. CRUD básico.
5. Workflows automáticos.
6. Social Feed (WebSocket).
7. Frontend React.

## Diretrizes

- Use Prisma ou TypeORM para ORM.
- Use EventEmitter2 para automações internas.
- Use nest-keycloak-connect para integração de autenticação.
- Use Socket.io para feed social.
- Priorize clareza, segurança e auditabilidade.

---

Este arquivo serve para manter o escopo e as decisões do projeto claros para todos os envolvidos.
