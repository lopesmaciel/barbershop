// Importa bibliotecas
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Importa conexão do banco
const connectDB = require('./server/config/db');

// Importa rotas
const authRoutes = require('./server/routes/auth');
const appointmentRoutes = require('./server/routes/appointments');
const reportRoutes = require('./server/routes/reports');

// Carrega variáveis do .env
dotenv.config();

// Conecta ao MongoDB
connectDB();

// Cria aplicação Express
const app = express();

// Permite acesso externo
app.use(cors());

// Permite receber JSON
app.use(express.json());

// Define rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/reports', reportRoutes);

// Rota inicial
app.get('/', (req, res) => {
  res.json({
    message: 'API da Barbearia funcionando'
  });
});

// Porta do servidor
const PORT = process.env.PORT || 4000;

// Inicia servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
