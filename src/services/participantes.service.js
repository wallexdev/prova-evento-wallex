import { AppError } from '../utils/appError.js';

export class ParticipantesService {
  constructor(repo) {
    this.repo = repo;
  }

  async criar(dados) {
    const { nome, email } = dados;

    if (!nome || !email) {
      throw new AppError('Nome e e-mail são obrigatórios', 400);
    }

    const participanteExistente = await this.repo.buscarPorEmail(email);

    if (participanteExistente) {
      throw new AppError('E-mail já cadastrado', 409);
    }

    return this.repo.criar({ nome, email });
  }
} 