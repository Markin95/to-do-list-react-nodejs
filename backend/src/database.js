require('dotenv').config();
const mysql = require('mysql2');
// --- INÍCIO DA DEPURAÇÃO ---
console.log("==============================================");
console.log("VERIFICANDO VARIÁVEIS DE AMBIENTE ANTES DE CONECTAR:");
console.log("DB_HOST:", process.env.DB_HOST);
console.log("DB_USER:", process.env.DB_USER);
// Nunca imprima a senha diretamente por segurança, faremos um teste diferente
console.log("DB_PASSWORD está definido?", !!process.env.DB_PASSWORD || process.env.DB_PASSWORD === '' ? 'Sim' : 'Não');
console.log("DB_DATABASE:", process.env.DB_DATABASE);
console.log("==============================================");
// --- FIM ---

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool.promise();