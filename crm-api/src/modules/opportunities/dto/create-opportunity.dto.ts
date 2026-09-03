import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';
import { OpportunityStage } from '../../../generated/prisma/enums';

export class CreateOpportunityDto {
  @IsString()
  @MinLength(1)
  title!: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  amount?: number;

  @IsOptional()
  @IsEnum(OpportunityStage)
  stage?: OpportunityStage;

  @IsOptional()
  @IsDateString()
  closeDate?: string;

  @IsString()
  contactId!: string;
}
