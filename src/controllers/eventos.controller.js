export class EventosController {
  constructor(service) {
    this.service = service;
  }

  listar = async (req, res, next) => {
    try {
      const eventos = await this.service.listar();
      return res.status(200).json(eventos);
    } catch (erro) {
      next(erro);
    }
  };

  buscarPorId = async (req, res, next) => {
    try {
      const evento = await this.service.buscarPorId(req.params.id);

      if (!evento) {
        return res.status(404).json({ erro: 'Evento não encontrado' });
      }

      return res.status(200).json(evento);
    } catch (erro) {
      next(erro);
    }
  };

  criar = async (req, res, next) => {
    try {
      const evento = await this.service.criar(req.body);
      return res.status(201).json(evento);
    } catch (erro) {
      next(erro);
    }
  };

  listarParticipantes = async (req, res, next) => {
    try {
      const participantes = await this.service.listarParticipantes(req.params.id);
      return res.status(200).json(participantes);
    } catch (erro) {
      next(erro);
    }
  };
}