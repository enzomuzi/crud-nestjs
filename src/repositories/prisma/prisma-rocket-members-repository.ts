import { PrismaService } from 'src/infra/database/prisma/prisma.service';
import { RocketMembersRepository } from '../rocket-members-repository';
import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PrismaRocketMembersRepository implements RocketMembersRepository {
  constructor(private prisma: PrismaService) {}

  //cria registro

  async create(name: string, memberFunction: string): Promise<void> {
    await this.prisma.rocketTeamMember.create({
      data: {
        id: randomUUID(),
        name,
        function: memberFunction,
      },
    });
  }

  // lista todos os registros

  async getAll(): Promise<any[]> {
    return await this.prisma.rocketTeamMember.findMany();
  }

  // edita um registro

  async update(
    id: string,
    name: string,
    memberFunction: string,
  ): Promise<void> {
    await this.prisma.rocketTeamMember.update({
      where: { id },
      data: { name, function: memberFunction },
    });
  }

  // deleta registro
  async delete(id: string): Promise<void> {
    await this.prisma.rocketTeamMember.delete({
      where: { id },
    });
  }
}
