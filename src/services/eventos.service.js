import { AppError } from '../utils/appError.js';

export class EventosService {
  constructor(repo, locaisRepo) {
    this.repo = repo;
    this.locaisRepo = locaisRepo;
  }

  listar() {
    return this.repo.listarTodos();
  }

  buscarPorId(id) {
    return this.repo.buscarPorId(Number(id));
  }

  async criar(dados) {
    const { titulo, data, vagas, localId } = dados;

    if (!titulo || !data || !localId || !Number.isInteger(Number(vagas)) || Number(vagas) <= 0) {
      throw new AppError('Dados do evento inválidos', 400);
    }

    const local = await this.locaisRepo.buscarPorId(Number(localId));

    if (!local) {
      throw new AppError('local inexistente', 404);
    }

    return this.repo.criar({
      titulo,
      data,
      vagas: Number(vagas),
      localId: Number(localId),
    });
  }
}