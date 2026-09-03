import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

/**
 * Wrapper fino sobre o PrismaClient gerado, conectado/desconectado junto
 * com o ciclo de vida do módulo Nest. Injete `PrismaService` em qualquer
 * service que precise falar com o banco.
 *
 * O generator `prisma-client` (v7) exige um driver adapter explícito em vez
 * do engine embutido clássico — por isso o `PrismaPg` construído a partir
 * de `DATABASE_URL` em vez de deixar o client resolver a conexão sozinho.
 */
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    super({
      adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
    });
  }

  async onModuleInit() {
    await this.$connect();
    this.logger.log('Conectado ao banco de dados');
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
