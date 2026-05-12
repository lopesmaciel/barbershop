// Importa bibliotecas
const express = require('express');

// Importa modelo
const Appointment = require('../models/Appointment');

// Importa middleware
const auth = require('../middleware/auth');

// Cria rotas
const router = express.Router();


// RELATÓRIOS
router.get('/analytics', auth, async (req, res) => {

  try {

    // Conta agendamentos
    const totalAppointments =
      await Appointment.countDocuments();

    // Conta concluídos
    const completedAppointments =
      await Appointment.countDocuments({
        status: 'completed'
      });

    // Conta cancelados
    const cancelledAppointments =
      await Appointment.countDocuments({
        status: 'cancelled'
      });

    // Retorna relatório
    res.json({
      totalAppointments,
      completedAppointments,
      cancelledAppointments
    });

  } catch (error) {

    res.status(500).json({
      message: 'Erro ao gerar relatório'
    });

  }

});

// Exporta rotas
module.exports = router;
