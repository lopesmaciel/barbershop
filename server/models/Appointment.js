// Importa mongoose
const mongoose = require('mongoose');

// Modelo de agendamento
const AppointmentSchema = new mongoose.Schema({

  // Usuário dono do agendamento
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  // Tipo de serviço
  serviceType: {
  type: String,

  enum: [
    'Corte de cabelo',
    'Barba',
    'Corte + Barba'
  ],

  required: true
},

  // Data do agendamento
  dateTime: {
    type: Date,
    required: true
  },

  // Status do agendamento
  status: {
    type: String,
    default: 'scheduled'
  }

},
{
  timestamps: true
});

// Exporta modelo
module.exports = mongoose.model('Appointment', AppointmentSchema);
