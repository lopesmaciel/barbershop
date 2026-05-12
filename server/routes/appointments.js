// Importa bibliotecas
const express = require('express');

// Importa modelo
const Appointment = require('../models/Appointment');

// Importa middleware
const auth = require('../middleware/auth');

// Cria rotas
const router = express.Router();


// CRIAR AGENDAMENTO
router.post('/', auth, async (req, res) => {

  try {

    // Recebe dados
    const { serviceType, dateTime } = req.body;

    // Cria agendamento
    const appointment = await Appointment.create({

      user: req.user.id,
      serviceType,
      dateTime

    });

    // Retorna sucesso
    res.status(201).json({
      message: 'Agendamento criado',
      appointment
    });

  } catch (error) {

    res.status(500).json({
      message: 'Erro ao criar agendamento'
    });

  }

});


// LISTAR AGENDAMENTOS
router.get('/', auth, async (req, res) => {

  try {

    // Busca todos
    const appointments = await Appointment.find()
      .populate('user', 'username email');

    // Retorna lista
    res.json(appointments);

  } catch (error) {

    res.status(500).json({
      message: 'Erro ao buscar agendamentos'
    });

  }

});


// ATUALIZAR AGENDAMENTO
router.put('/:id', auth, async (req, res) => {

  try {

    // Recebe dados
    const { serviceType, dateTime, status } = req.body;

    // Atualiza agendamento
    const appointment = await Appointment.findByIdAndUpdate(

      req.params.id,

      {
        serviceType,
        dateTime,
        status
      },

      {
        new: true
      }

    );

    // Retorna sucesso
    res.json({
      message: 'Agendamento atualizado',
      appointment
    });

  } catch (error) {

    res.status(500).json({
      message: 'Erro ao atualizar'
    });

  }

});


// DELETAR AGENDAMENTO
router.delete('/:id', auth, async (req, res) => {

  try {

    // Atualiza status para cancelado
    const appointment =
      await Appointment.findByIdAndUpdate(

        req.params.id,

        {
          status: 'cancelled'
        },

        {
          new: true
        }

      );

    res.json({
      message: 'Agendamento cancelado',
      appointment
    });

  } catch (error) {

    res.status(500).json({
      message: 'Erro ao cancelar'
    });

  }

});

// Exporta rotas
module.exports = router;
