import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Um arquivo de estilo global (opcional, mas recomendado)
import App from './app';

// Pega o elemento 'root' do nosso index.html
const rootElement = document.getElementById('root');

// Cria a raiz da aplicação React nesse elemento
const root = ReactDOM.createRoot(rootElement);

// Renderiza o componente principal (App) dentro da raiz
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);