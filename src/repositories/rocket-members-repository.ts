export abstract class RocketMembersRepository {
  // cria registro
  abstract create(name: string, memberFunction: string): Promise<void>;
  // lista todos os registros
  abstract getAll(): Promise<any[]>;

  // edita um registro
  abstract update(
    id: string,
    name: string,
    memberFunction: string,
  ): Promise<void>;

  // deleta um registro
  abstract delete(id: string): Promise<void>;
}
