const express = require('express');
const { getTasks, createTask, updateTask, deleteTask } = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authMiddleware); // Protege todas as rotas abaixo

router.get('/tarefas', getTasks);
router.post('/tarefas', createTask);
router.put('/tarefas/:id', updateTask);
router.delete('/tarefas/:id', deleteTask);

module.exports = router;