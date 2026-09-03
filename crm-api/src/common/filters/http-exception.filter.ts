import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response, Request } from 'express';
import { Prisma } from '../../generated/prisma/client';

/**
 * Filtro global de erros: garante que toda resposta de erro da API tenha o
 * mesmo formato, e traduz erros conhecidos do Prisma (violação de unique,
 * registro não encontrado, etc.) para status HTTP apropriados em vez de
 * vazar um 500 com stack trace do driver do banco.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const { status, message } = this.resolve(exception);

    // Literal em vez de HttpStatus.INTERNAL_SERVER_ERROR: `status` é um
    // `number` genérico (nem toda origem de erro carrega o enum), e comparar
    // um enum a um número solto é o que o eslint-plugin sinaliza aqui.
    if (status >= 500) {
      this.logger.error(
        `${request.method} ${request.url} -> ${status}`,
        exception instanceof Error ? exception.stack : undefined,
      );
    }

    response.status(status).json({
      statusCode: status,
      message,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }

  private resolve(exception: unknown): {
    status: number;
    message: string | string[];
  } {
    if (exception instanceof HttpException) {
      const body = exception.getResponse();
      const message =
        typeof body === 'string'
          ? body
          : ((body as { message?: string | string[] }).message ??
            exception.message);
      return { status: exception.getStatus(), message };
    }

    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      switch (exception.code) {
        case 'P2002':
          return {
            status: HttpStatus.CONFLICT,
            message: 'Registro já existe (violação de campo único)',
          };
        case 'P2025':
          return {
            status: HttpStatus.NOT_FOUND,
            message: 'Registro não encontrado',
          };
        default:
          return {
            status: HttpStatus.BAD_REQUEST,
            message: 'Erro de requisição ao banco de dados',
          };
      }
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Erro interno do servidor',
    };
  }
}
