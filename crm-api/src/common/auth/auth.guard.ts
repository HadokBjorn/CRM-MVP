import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { Role } from '../../generated/prisma/enums';
import type { RequestUser } from './request-user.interface';

type RequestWithUser = Request & { user?: RequestUser };

/**
 * STUB — trocar por um guard real (ex.: `AuthGuard` do
 * `nest-keycloak-connect`) quando a integração com o Keycloak entrar.
 *
 * Por enquanto todo request é aceito e recebe um usuário de desenvolvimento
 * fixo, o que permite exercitar `@Roles()` / `@CurrentUser()` e o restante
 * do CRUD sem depender de um servidor de autenticação no ar. O papel pode
 * ser alternado via header `x-dev-role: ADMIN|ADVISOR` para testar as
 * regras de autorização dos endpoints.
 */
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithUser>();

    const headerRole = request.headers['x-dev-role'];
    const role: Role = headerRole === Role.ADMIN ? Role.ADMIN : Role.ADVISOR;

    const user: RequestUser = {
      id: 'dev-user',
      accountId: 'dev-account',
      role,
      email: 'dev@local.test',
    };

    request.user = user;
    return true;
  }
}
