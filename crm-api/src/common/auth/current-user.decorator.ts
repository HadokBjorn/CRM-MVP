import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { RequestUser } from './request-user.interface';

/** Injeta o usuário autenticado (anexado por AuthGuard) num parâmetro de handler. */
export const CurrentUser = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): RequestUser => {
    const request = ctx.switchToHttp().getRequest<{ user: RequestUser }>();
    return request.user;
  },
);
