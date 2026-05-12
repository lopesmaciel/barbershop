// Importa JWT
const jwt = require('jsonwebtoken');

// Middleware de autenticação
module.exports = (req, res, next) => {

  // Pega token do header
  const authHeader = req.headers.authorization;

  // Verifica se existe token
  if (!authHeader) {
    return res.status(401).json({
      message: 'Token não informado'
    });
  }

  // Remove palavra Bearer
  const token = authHeader.split(' ')[1];

  try {

    // Verifica token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Salva usuário na requisição
    req.user = decoded;

    // Continua execução
    next();

  } catch (error) {

    return res.status(401).json({
      message: 'Token inválido'
    });

  }
};
