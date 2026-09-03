import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { FindTasksQueryDto } from './dto/find-tasks-query.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(accountId: string, dto: CreateTaskDto) {
    await this.validateReferences(accountId, dto);
    return this.prisma.task.create({ data: { ...dto, accountId } });
  }

  findAll(accountId: string, query: FindTasksQueryDto) {
    return this.prisma.task.findMany({
      where: { accountId, status: query.status, assigneeId: query.assigneeId },
      orderBy: [{ dueDate: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(accountId: string, id: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, accountId },
      include: {
        assignee: { select: { id: true, name: true } },
        contact: { select: { id: true, firstName: true, lastName: true } },
        opportunity: { select: { id: true, title: true } },
      },
    });
    if (!task) {
      throw new NotFoundException(`Task ${id} não encontrada`);
    }
    return task;
  }

  async update(accountId: string, id: string, dto: UpdateTaskDto) {
    await this.ensureExists(accountId, id);
    await this.validateReferences(accountId, dto);
    return this.prisma.task.update({ where: { id }, data: dto });
  }

  async remove(accountId: string, id: string) {
    await this.ensureExists(accountId, id);
    await this.prisma.task.delete({ where: { id } });
  }

  private async ensureExists(accountId: string, id: string) {
    const exists = await this.prisma.task.findFirst({
      where: { id, accountId },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException(`Task ${id} não encontrada`);
    }
  }

  private async validateReferences(
    accountId: string,
    dto: Pick<CreateTaskDto, 'assigneeId' | 'contactId' | 'opportunityId'>,
  ) {
    if (dto.assigneeId) {
      const exists = await this.prisma.user.findFirst({
        where: { id: dto.assigneeId, accountId },
        select: { id: true },
      });
      if (!exists)
        throw new NotFoundException(`User ${dto.assigneeId} não encontrado`);
    }
    if (dto.contactId) {
      const exists = await this.prisma.contact.findFirst({
        where: { id: dto.contactId, accountId },
        select: { id: true },
      });
      if (!exists)
        throw new NotFoundException(`Contact ${dto.contactId} não encontrado`);
    }
    if (dto.opportunityId) {
      const exists = await this.prisma.opportunity.findFirst({
        where: { id: dto.opportunityId, accountId },
        select: { id: true },
      });
      if (!exists)
        throw new NotFoundException(
          `Opportunity ${dto.opportunityId} não encontrada`,
        );
    }
  }
}
