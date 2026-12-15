import { AppError } from '../utils/appError.js';

export class LocaisService {
  constructor(repo) {
    this.repo = repo;
  }

  listar() {
    return this.repo.listarTodos();
  }

  async criar(dados) {
    const { nome, cidade } = dados;

    if (!nome || !cidade) {
      throw new AppError('Nome e cidade são obrigatórios', 400);
    }

    return this.repo.criar({ nome, cidade });
  }
}