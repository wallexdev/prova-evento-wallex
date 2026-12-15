import { prisma } from '../config/database.js';

export class EventosRepositoryPrisma {
  async listarTodos() {
    return await prisma.evento.findMany({
      include: {
        local: true
      }
    });
  }

  async buscarPorId(id) {
    return await prisma.evento.findUnique({
      where: {
        id: Number(id)
      },
      include: {
        local: true
      }
    });
  }

  async criar(dados) {
    return await prisma.evento.create({
      data: {
        titulo: dados.titulo,
        data: dados.data,
        vagas: Number(dados.vagas),
        localId: Number(dados.localId)
      },
      include: {
        local: true
      }
    });
  }
}