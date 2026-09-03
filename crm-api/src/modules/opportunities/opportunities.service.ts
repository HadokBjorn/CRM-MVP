import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateOpportunityDto } from './dto/create-opportunity.dto';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto';

@Injectable()
export class OpportunitiesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(accountId: string, ownerId: string, dto: CreateOpportunityDto) {
    await this.ensureContact(accountId, dto.contactId);
    return this.prisma.opportunity.create({
      data: { ...dto, accountId, ownerId },
    });
  }

  findAll(accountId: string) {
    return this.prisma.opportunity.findMany({
      where: { accountId },
      orderBy: { createdAt: 'desc' },
      include: {
        contact: { select: { id: true, firstName: true, lastName: true } },
      },
    });
  }

  async findOne(accountId: string, id: string) {
    const opportunity = await this.prisma.opportunity.findFirst({
      where: { id, accountId },
      include: {
        contact: true,
        owner: { select: { id: true, name: true } },
        tasks: true,
      },
    });
    if (!opportunity) {
      throw new NotFoundException(`Opportunity ${id} não encontrada`);
    }
    return opportunity;
  }

  async update(accountId: string, id: string, dto: UpdateOpportunityDto) {
    await this.ensureExists(accountId, id);
    return this.prisma.opportunity.update({ where: { id }, data: dto });
  }

  async remove(accountId: string, id: string) {
    await this.ensureExists(accountId, id);
    await this.prisma.opportunity.delete({ where: { id } });
  }

  private async ensureExists(accountId: string, id: string) {
    const exists = await this.prisma.opportunity.findFirst({
      where: { id, accountId },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException(`Opportunity ${id} não encontrada`);
    }
  }

  private async ensureContact(accountId: string, contactId: string) {
    const exists = await this.prisma.contact.findFirst({
      where: { id: contactId, accountId },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException(`Contact ${contactId} não encontrado`);
    }
  }
}
