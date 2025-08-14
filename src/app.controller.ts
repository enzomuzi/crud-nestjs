/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateTeamMemberBody } from './dtos/create-team-member-body';
import { RocketMembersRepository } from './repositories/rocket-members-repository';

// controller

@Controller()
export class AppController {
  constructor(private rocketMembersRepository: RocketMembersRepository) {}

  // lista todos os registros

  @Get()
  async getMembers() {
    await this.rocketMembersRepository.getAll();
    return this.rocketMembersRepository.getAll();
  }

  // cria um novo registro

  @Post()
  async getHello(@Body() body: CreateTeamMemberBody) {
    const { name, function: memberFunction } = body;

    await this.rocketMembersRepository.create(name, memberFunction);
  }

  // edita um registro

  @Put('/:id')
  async updateMember(
    @Param('id') id: string,
    @Body() body: CreateTeamMemberBody,
  ) {
    const { name, function: memberFunction } = body;

    await this.rocketMembersRepository.update(id, name, memberFunction);
  }

  // deleta um registro

  @Delete('/:id')
  async deleteMember(@Param('id') id: string) {
    await this.rocketMembersRepository.delete(id);
  }
}
