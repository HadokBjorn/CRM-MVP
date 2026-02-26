import { Module } from '@nestjs/common';
import { HealthModule } from './modules/health/health.module';
import { ConfigModule } from '@nestjs/config';
import { environmentValidationSchema } from './common/utils/configuration.util';
import mainConfig from './common/config/main.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      validationSchema: environmentValidationSchema,
      load: [mainConfig],
    }),
    HealthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
