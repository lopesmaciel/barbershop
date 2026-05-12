// Importa mongoose
const mongoose = require('mongoose');

// Modelo de usuário
const UserSchema = new mongoose.Schema({

  // Nome do usuário
  username: {
    type: String,
    required: true
  },

  // Email
  email: {
    type: String,
    required: true,
    unique: true
  },

  // Senha criptografada
  password: {
    type: String,
    required: true
  },

  // Tipo de usuário
  role: {
    type: String,
    default: 'client'
  }

},
{
  timestamps: true
});

// Exporta modelo
module.exports = mongoose.model('User', UserSchema);
