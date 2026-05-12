// Importa mongoose
const mongoose = require('mongoose');

// Função de conexão
const connectDB = async () => {
  try {

    // Conecta usando o link do .env
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('MongoDB conectado');

  } catch (error) {

    console.log('Erro ao conectar MongoDB');

    process.exit(1);
  }
};

// Exporta função
module.exports = connectDB;
