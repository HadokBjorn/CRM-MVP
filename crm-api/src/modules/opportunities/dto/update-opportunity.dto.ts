import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateOpportunityDto } from './create-opportunity.dto';

/** contactId não é reatribuível por update — a oportunidade nasce presa a um contato. */
export class UpdateOpportunityDto extends PartialType(
  OmitType(CreateOpportunityDto, ['contactId'] as const),
) {}
