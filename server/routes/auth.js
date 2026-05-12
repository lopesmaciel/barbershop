// Importa bibliotecas
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Importa model
const User = require('../models/User');

// Cria rotas
const router = express.Router();


// CADASTRO
router.post('/register', async (req, res) => {

  try {

    // Recebe dados
    const { username, email, password } = req.body;

    // Verifica se todos os campos foram enviados
    if (!username || !email || !password) {

      return res.status(400).json({
        message: 'Preencha todos os campos'
      });

    }

    // Verifica email existente
    const userExists = await User.findOne({ email });

    if (userExists) {

      return res.status(400).json({
        message: 'Usuário já existe'
      });

    }

    // Criptografa senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Cria usuário
    const user = await User.create({
      username,
      email,
      password: hashedPassword
    });

    // Retorna sucesso
    res.status(201).json({
      message: 'Usuário criado com sucesso',
      user
    });

  } catch (error) {

    // Mostra erro no terminal
    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

});


// LOGIN
router.post('/login', async (req, res) => {

  try {

    // Recebe dados
    const { email, password } = req.body;

    // Procura usuário
    const user = await User.findOne({ email });

    if (!user) {

      return res.status(400).json({
        message: 'Usuário não encontrado'
      });

    }

    // Verifica senha
    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {

      return res.status(400).json({
        message: 'Senha inválida'
      });

    }

    // Cria token
    const token = jwt.sign(

      {
        id: user._id
      },

      process.env.JWT_SECRET,

      {
        expiresIn: '1d'
      }

    );

    // Retorna login
    res.json({

      token,

      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

});

// Exporta rotas
module.exports = router;