import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../../common/auth/auth.guard';
import { CurrentUser } from '../../common/auth/current-user.decorator';
import type { RequestUser } from '../../common/auth/request-user.interface';
import { Roles } from '../../common/auth/roles.decorator';
import { RolesGuard } from '../../common/auth/roles.guard';
import { Role } from '../../generated/prisma/enums';
import { ActivitiesService } from './activities.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';

/**
 * Sem prefixo fixo: as rotas de criação/listagem são aninhadas em
 * `/contacts/:contactId/activities` (o feed é sempre lido no contexto de um
 * contato), enquanto update/remove usam o id direto da atividade.
 */
@UseGuards(AuthGuard, RolesGuard)
@Controller()
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  @Post('contacts/:contactId/activities')
  create(
    @CurrentUser() user: RequestUser,
    @Param('contactId') contactId: string,
    @Body() dto: CreateActivityDto,
  ) {
    return this.activitiesService.create(
      user.accountId,
      user.id,
      contactId,
      dto,
    );
  }

  @Get('contacts/:contactId/activities')
  findAllForContact(
    @CurrentUser() user: RequestUser,
    @Param('contactId') contactId: string,
  ) {
    return this.activitiesService.findAllForContact(user.accountId, contactId);
  }

  @Patch('activities/:id')
  update(
    @CurrentUser() user: RequestUser,
    @Param('id') id: string,
    @Body() dto: UpdateActivityDto,
  ) {
    return this.activitiesService.update(user.accountId, id, dto);
  }

  @Roles(Role.ADMIN)
  @Delete('activities/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@CurrentUser() user: RequestUser, @Param('id') id: string) {
    return this.activitiesService.remove(user.accountId, id);
  }
}
