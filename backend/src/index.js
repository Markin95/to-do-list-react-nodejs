const express = require('express');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json()); // Para parsear o corpo das requisições em JSON

// aqui as rotas
app.use('/api/auth', authRoutes);
app.use('/api', taskRoutes);

// Inicia o servidor!!!
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});