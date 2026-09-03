/**
 * Cria o Account/User de desenvolvimento usados pelo AuthGuard stub
 * (src/common/auth/auth.guard.ts). Sem isso, qualquer create/update via API
 * falha com violação de foreign key, porque accountId/authorId apontariam
 * para registros inexistentes.
 *
 * Rodar com: pnpm run seed
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  const account = await prisma.account.upsert({
    where: { id: 'dev-account' },
    update: {},
    create: { id: 'dev-account', name: 'Escritório Dev' },
  });

  await prisma.user.upsert({
    where: { id: 'dev-user' },
    update: {},
    create: {
      id: 'dev-user',
      accountId: account.id,
      name: 'Dev Advisor',
      email: 'dev@local.test',
      role: 'ADVISOR',
    },
  });

  console.log('Seed concluído: account=dev-account, user=dev-user');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
