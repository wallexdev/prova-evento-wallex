export class ParticipantesController {
  constructor(service) {
    this.service = service;
  }

  criar = async (req, res, next) => {
    try {
      const participante = await this.service.criar(req.body);
      return res.status(201).json(participante);
    } catch (erro) {
      next(erro);
    }
  };
}