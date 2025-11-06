import React from 'react';
import './TarefaItem.css'; 

function TarefaItem({ tarefa, onRemover }) {
  return (
    <li className="tarefa-item">
      <span>{tarefa}</span>
      <button onClick={onRemover} className="remover-btn">
        Remover
      </button>
    </li>
  );
}

export default TarefaItem;