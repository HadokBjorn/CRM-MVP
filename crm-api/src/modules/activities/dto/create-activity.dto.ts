import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { ActivityType } from '../../../generated/prisma/enums';

export class CreateActivityDto {
  @IsOptional()
  @IsEnum(ActivityType)
  type?: ActivityType;

  @IsString()
  @MinLength(1)
  content!: string;
}
