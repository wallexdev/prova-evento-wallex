import { prisma } from '../config/database.js';

export class LocaisRepositoryPrisma {
  async listarTodos() {
    return await prisma.local.findMany();
  }

  async buscarPorId(id) {
    return await prisma.local.findUnique({
      where: { id: Number(id) }
    });
  }

  async criar({ nome, cidade }) {
    return await prisma.local.create({
      data: {
        nome,
        cidade
      }
    });
  }
}