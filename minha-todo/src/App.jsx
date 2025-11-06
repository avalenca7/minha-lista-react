import { useState } from 'react';
import TarefaItem from './components/TarefaItem'; 
import './App.css'; 
import './components/TarefaItem.css'; 

function App() {
  const [tarefas, setTarefas] = useState([]);
  
  const [input, setInput] = useState("");

  function adicionarTarefa() {
    if (input.trim()) { 
      setTarefas([...tarefas, input]);
      setInput(""); 
    }
  }

  function removerTarefa(indexParaRemover) {
    const novasTarefas = tarefas.filter((_, index) => index !== indexParaRemover);
    
    setTarefas(novasTarefas); 
  }

  return (
    <div className="container">
      <h1>Minha Lista de Tarefas</h1>
      
      <div className="input-area">
        <input 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          placeholder="Nova tarefa" 
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      <ul>
        {}
        {tarefas.map((tarefa, index) => (
          <TarefaItem
            key={index} 
            tarefa={tarefa} 
            onRemover={() => removerTarefa(index)} 
          />
        ))}
      </ul>
    </div>
  );
}

export default App;