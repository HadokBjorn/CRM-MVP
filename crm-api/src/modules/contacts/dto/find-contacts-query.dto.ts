import { IsOptional, IsString } from 'class-validator';

/** Query params de GET /contacts — base da "busca global rápida de clientes". */
export class FindContactsQueryDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  householdId?: string;
}
