// BÔNUS — CONTROLLER de Inscricao (API). criar -> 201 json; listarPorEvento -> 200 json.
export class InscricoesController {
  constructor(service) { this.service = service; }
  // TODO: criar, listarPorEvento.
}
export class InscricoesController {
  constructor(service) {
    this.service = service;
  }

  criar = async (req, res, next) => {
    try {
      const inscricao = await this.service.inscrever(req.body);
      return res.status(201).json(inscricao);
    } catch (erro) {
      next(erro);
    }
  };

  listarPorEvento = async (req, res, next) => {
    try {
      const participantes = await this.service.listarPorEvento(req.params.id);
      return res.status(200).json(participantes);
    } catch (erro) {
      next(erro);
    }
  };
}