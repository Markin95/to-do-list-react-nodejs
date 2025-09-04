const db = require('../database');

// Listar todas as tarefas do usuário logado
exports.getTasks = async (req, res) => {
    const userId = req.user.id;
    try {
        const [tasks] = await db.query('SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC', [userId]);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar tarefas', error });
    }
};

// Criar nova tarefa
exports.createTask = async (req, res) => {
    const userId = req.user.id;
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ message: 'O título da tarefa é obrigatório.' });
    }

    try {
        const [result] = await db.query('INSERT INTO tasks (user_id, title) VALUES (?, ?)', [userId, title]);
        const newTaskId = result.insertId;
        const [newTask] = await db.query('SELECT * FROM tasks WHERE id = ?', [newTaskId]);
        res.status(201).json(newTask[0]);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar tarefa', error });
    }
};

// Atualizar uma tarefa (marcar como concluída/não concluída)
exports.updateTask = async (req, res) => {
    const userId = req.user.id;
    const { id } = req.params;
    const { title, completed } = req.body;

    try {
        await db.query('UPDATE tasks SET title = ?, completed = ? WHERE id = ? AND user_id = ?', [title, completed, id, userId]);
        const [updatedTask] = await db.query('SELECT * FROM tasks WHERE id = ?', [id]);
        res.json(updatedTask[0]);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar tarefa', error });
    }
};

// Excluir uma tarefa
exports.deleteTask = async (req, res) => {
    const userId = req.user.id;
    const { id } = req.params;

    try {
        const [result] = await db.query('DELETE FROM tasks WHERE id = ? AND user_id = ?', [id, userId]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Tarefa não encontrada ou não pertence ao usuário.' });
        }
        res.status(204).send(); // No Content
    } catch (error) {
        res.status(500).json({ message: 'Erro ao excluir tarefa', error });
    }
};