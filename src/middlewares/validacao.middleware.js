export function validarLocal(req, res, next) {
  const { nome, cidade } = req.body;

  const erros = [];

  if (typeof nome !== 'string' || !nome.trim()) {
    erros.push('Nome é obrigatório');
  }

  if (!cidade || !cidade.trim()) {
    erros.push('Cidade é obrigatória');
  }

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  next();
}

export function validarEvento(req, res, next) {
  const { titulo, data, vagas, localId } = req.body;

  const erros = [];

  if (!titulo || !titulo.trim()) {
    erros.push('Título é obrigatório');
  }

  if (!data || !/^\d{4}-\d{2}-\d{2}$/.test(data)) {
    erros.push('Data deve estar no formato AAAA-MM-DD');
  }

  if (!Number.isInteger(Number(vagas)) || Number(vagas) <= 0) {
    erros.push('Vagas deve ser um inteiro maior que zero');
  }

  if (!Number.isInteger(Number(localId)) || Number(localId) <= 0) {
    erros.push('LocalId inválido');
  }

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  next();
}

export function validarParticipante(req, res, next) {
  const { nome, email } = req.body;

  const erros = [];

  if (typeof nome !== 'string' || !nome.trim()) {
    erros.push('Nome é obrigatório');
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    erros.push('E-mail inválido');
  }

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  next();
}

export function validarInscricao(req, res, next) {
  const { participanteId, eventoId } = req.body;

  const erros = [];

  if (!Number.isInteger(Number(participanteId)) || Number(participanteId) <= 0) {
    erros.push('ParticipanteId inválido');
  }

  if (!Number.isInteger(Number(eventoId)) || Number(eventoId) <= 0) {
    erros.push('EventoId inválido');
  }

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  next();
} 