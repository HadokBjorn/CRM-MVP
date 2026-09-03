import { Role } from '../../generated/prisma/enums';

/**
 * Formato do usuário autenticado anexado a `request.user`.
 *
 * Hoje é preenchido pelo `AuthGuard` stub (src/common/auth/auth.guard.ts)
 * com um usuário fixo de desenvolvimento. Quando o Keycloak for integrado
 * (nest-keycloak-connect), o guard real deve popular exatamente esta forma
 * a partir do token OIDC (sub -> id/keycloakId, claims de role -> role),
 * então nenhum controller/decorator abaixo precisa mudar.
 */
export interface RequestUser {
  id: string;
  accountId: string;
  role: Role;
  email: string;
}
