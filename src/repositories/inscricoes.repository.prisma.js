import { prisma } from '../config/database.js';

export class InscricoesRepositoryPrisma {
  buscarPorParticipanteEvento(participanteId, eventoId) {
    return prisma.inscricao.findUnique({
      where: {
        participanteId_eventoId: {
          participanteId,
          eventoId,
        },
      },
    });
  }

  contarPorEvento(eventoId) {
    return prisma.inscricao.count({
      where: { eventoId },
    });
  }

  listarPorEvento(eventoId) {
    return prisma.inscricao.findMany({
      where: { eventoId },
      include: { participante: true },
    });
  }

  criar(dados) {
    return prisma.inscricao.create({
      data: dados,
    });
  }
}