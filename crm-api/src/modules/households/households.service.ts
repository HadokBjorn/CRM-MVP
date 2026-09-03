import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateHouseholdDto } from './dto/create-household.dto';
import { UpdateHouseholdDto } from './dto/update-household.dto';

@Injectable()
export class HouseholdsService {
  constructor(private readonly prisma: PrismaService) {}

  create(accountId: string, dto: CreateHouseholdDto) {
    return this.prisma.household.create({ data: { ...dto, accountId } });
  }

  findAll(accountId: string) {
    return this.prisma.household.findMany({
      where: { accountId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(accountId: string, id: string) {
    const household = await this.prisma.household.findFirst({
      where: { id, accountId },
      include: { contacts: true },
    });
    if (!household) {
      throw new NotFoundException(`Household ${id} não encontrado`);
    }
    return household;
  }

  async update(accountId: string, id: string, dto: UpdateHouseholdDto) {
    await this.ensureExists(accountId, id);
    return this.prisma.household.update({ where: { id }, data: dto });
  }

  async remove(accountId: string, id: string) {
    await this.ensureExists(accountId, id);
    await this.prisma.household.delete({ where: { id } });
  }

  private async ensureExists(accountId: string, id: string) {
    const exists = await this.prisma.household.findFirst({
      where: { id, accountId },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException(`Household ${id} não encontrado`);
    }
  }
}
