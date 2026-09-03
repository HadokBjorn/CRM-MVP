import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { FindContactsQueryDto } from './dto/find-contacts-query.dto';
import { UpdateContactDto } from './dto/update-contact.dto';

@Injectable()
export class ContactsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(accountId: string, dto: CreateContactDto) {
    if (dto.householdId) {
      await this.ensureHousehold(accountId, dto.householdId);
    }
    return this.prisma.contact.create({ data: { ...dto, accountId } });
  }

  findAll(accountId: string, query: FindContactsQueryDto) {
    return this.prisma.contact.findMany({
      where: {
        accountId,
        householdId: query.householdId,
        ...(query.search
          ? {
              OR: [
                { firstName: { contains: query.search, mode: 'insensitive' } },
                { lastName: { contains: query.search, mode: 'insensitive' } },
                { email: { contains: query.search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(accountId: string, id: string) {
    const contact = await this.prisma.contact.findFirst({
      where: { id, accountId },
      include: {
        household: true,
        activities: { orderBy: { createdAt: 'desc' } },
        opportunities: true,
        tasks: true,
      },
    });
    if (!contact) {
      throw new NotFoundException(`Contact ${id} não encontrado`);
    }
    return contact;
  }

  async update(accountId: string, id: string, dto: UpdateContactDto) {
    await this.ensureExists(accountId, id);
    if (dto.householdId) {
      await this.ensureHousehold(accountId, dto.householdId);
    }
    return this.prisma.contact.update({ where: { id }, data: dto });
  }

  async remove(accountId: string, id: string) {
    await this.ensureExists(accountId, id);
    await this.prisma.contact.delete({ where: { id } });
  }

  private async ensureExists(accountId: string, id: string) {
    const exists = await this.prisma.contact.findFirst({
      where: { id, accountId },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException(`Contact ${id} não encontrado`);
    }
  }

  private async ensureHousehold(accountId: string, householdId: string) {
    const exists = await this.prisma.household.findFirst({
      where: { id: householdId, accountId },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException(`Household ${householdId} não encontrado`);
    }
  }
}
