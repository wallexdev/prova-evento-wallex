import { AppError } from '../utils/appError.js';

export class InscricoesService {
  constructor(repo, participantesRepo, eventosRepo) {
    this.repo = repo;
    this.participantesRepo = participantesRepo;
    this.eventosRepo = eventosRepo;
  }

  async inscrever(dados) {
    const { participanteId, eventoId } = dados;

    const participante = await this.participantesRepo.buscarPorId(
      Number(participanteId)
    );

    if (!participante) {
      throw new AppError('Participante não encontrado', 404);
    }

    const evento = await this.eventosRepo.buscarPorId(Number(eventoId));

    if (!evento) {
      throw new AppError('Evento não encontrado', 404);
    }

    const inscricaoExistente = await this.repo.buscarPorParticipanteEvento(
      Number(participanteId),
      Number(eventoId)
    );

    if (inscricaoExistente) {
      throw new AppError('Participante já inscrito neste evento', 409);
    }

    const totalInscricoes = await this.repo.contarPorEvento(Number(eventoId));

    if (totalInscricoes >= evento.vagas) {
      throw new AppError('Evento sem vagas disponíveis', 422);
    }

    return this.repo.criar({
      participanteId: Number(participanteId),
      eventoId: Number(eventoId),
    });
  }

  listarPorEvento(eventoId) {
    return this.repo.listarPorEvento(Number(eventoId));
  }
}