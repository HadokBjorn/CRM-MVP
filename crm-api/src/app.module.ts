import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import mainConfig from './common/config/main.config';
import { environmentValidationSchema } from './common/utils/configuration.util';
import { ActivitiesModule } from './modules/activities/activities.module';
import { ContactsModule } from './modules/contacts/contacts.module';
import { HealthModule } from './modules/health/health.module';
import { HouseholdsModule } from './modules/households/households.module';
import { OpportunitiesModule } from './modules/opportunities/opportunities.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: environmentValidationSchema,
      load: [mainConfig],
    }),
    PrismaModule,
    HealthModule,
    HouseholdsModule,
    ContactsModule,
    ActivitiesModule,
    OpportunitiesModule,
    TasksModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
