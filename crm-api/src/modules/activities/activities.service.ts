import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';

@Injectable()
export class ActivitiesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    accountId: string,
    authorId: string,
    contactId: string,
    dto: CreateActivityDto,
  ) {
    await this.ensureContact(accountId, contactId);
    return this.prisma.activity.create({
      data: { ...dto, contactId, accountId, authorId },
      include: { author: { select: { id: true, name: true } } },
    });
  }

  async findAllForContact(accountId: string, contactId: string) {
    await this.ensureContact(accountId, contactId);
    return this.prisma.activity.findMany({
      where: { accountId, contactId },
      orderBy: { createdAt: 'desc' },
      include: { author: { select: { id: true, name: true } } },
    });
  }

  async update(accountId: string, id: string, dto: UpdateActivityDto) {
    await this.ensureExists(accountId, id);
    return this.prisma.activity.update({ where: { id }, data: dto });
  }

  async remove(accountId: string, id: string) {
    await this.ensureExists(accountId, id);
    await this.prisma.activity.delete({ where: { id } });
  }

  private async ensureExists(accountId: string, id: string) {
    const exists = await this.prisma.activity.findFirst({
      where: { id, accountId },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException(`Activity ${id} não encontrada`);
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
