import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './app.css';

// Configuração base do Axios
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Componente para Login/Registro
const Auth = ({ setToken }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isRegistering ? '/auth/register' : '/auth/login';
    try {
      const response = await api.post(endpoint, { username, password });
      if (!isRegistering) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
      } else {
        alert('Registro bem-sucedido! Agora você pode fazer o login.');
        setIsRegistering(false);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Ocorreu um erro.');
    }
  };

  return (
    <div className="auth-container">
      <h2>{isRegistering ? 'Registrar' : 'Login'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="auth-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Usuário"
          required
        />
        <input
          type="password"
          className="auth-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Senha"
          required
        />
        <button type="submit" className="auth-btn">
          {isRegistering ? 'Registrar' : 'Entrar'}
        </button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
      <p className="auth-toggle" onClick={() => setIsRegistering(!isRegistering)}>
        {isRegistering ? 'Já tem uma conta? Faça login.' : 'Não tem uma conta? Registre-se.'}
      </p>
    </div>
  );
};


// Componente Principal da To-Do List
const ToDoList = ({ token, setToken }) => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get('/tarefas', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(response.data);
      } catch (error) {
        console.error('Erro ao buscar tarefas:', error);
        // Se o token for inválido, desloga o usuário
        if (error.response && error.response.status === 401) {
            handleLogout();
        }
      }
    };
    if (token) {
      fetchTasks();
    }
  }, [token]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const response = await api.post('/tarefas', 
        { title: newTask },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks([response.data, ...tasks]);
      setNewTask('');
    } catch (error) {
      console.error('Erro ao adicionar tarefa:', error);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const updatedTask = { ...task, completed: !task.completed };
      await api.put(`/tarefas/${task.id}`, updatedTask, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(tasks.map(t => (t.id === task.id ? updatedTask : t)));
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
    }
  };
  
  const handleDeleteTask = async (id) => {
    try {
      await api.delete(`/tarefas/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.error('Erro ao deletar tarefa:', error);
    }
  };
  
  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h1>Minha Lista de Tarefas</h1>
        <button onClick={handleLogout} className="add-btn" style={{backgroundColor: '#ff6b6b', marginBottom: '20px'}}>Sair</button>
      </div>
      
      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          className="task-input"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Adicionar nova tarefa..."
        />
        <button type="submit" className="add-btn">+</button>
      </form>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-content" onClick={() => handleToggleComplete(task)}>
              <input
                type="checkbox"
                className="task-checkbox"
                checked={task.completed}
                readOnly
              />
              <span className="task-title">{task.title}</span>
            </div>
            <div className="task-actions">
              <button className="delete-btn" onClick={() => handleDeleteTask(task.id)}>
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};


// Componente App principal
function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  return (
    <div className="app-container">
      {!token ? (
        <Auth setToken={setToken} />
      ) : (
        <ToDoList token={token} setToken={setToken} />
      )}
    </div>
  );
}

export default App;