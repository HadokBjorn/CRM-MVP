import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TaskStatus } from '../../../generated/prisma/enums';

export class FindTasksQueryDto {
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsOptional()
  @IsString()
  assigneeId?: string;
}
