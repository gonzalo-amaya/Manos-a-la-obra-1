import React from 'react';
import './index.css';
import { useState } from "react";


function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Lista de tareas de gonzalo</h1>
      <div className="agregar-tarea">
        <input type="text" placeholder="Escribe una tarea" />
        <button>Agregar</button>
      </div>
      <ul>
        <li> <input type="checkbox" disabled/> 
        Comprar Pan <button> 🗑 </button>

        </li>
        <li> <input type="checkbox" disabled checked/> 
        <s>Hacer manos a la obra 1</s> <button> 🗑 </button></li>
        
        <li> <input type="checkbox" disabled checked/> 
        <s>Estudiar html</s> <button> 🗑 </button></li> 

        <li><input type="checkbox" disabled/> 
        Aprobar Prog Web <button> 🗑 </button>
        </li>
      </ul>
    </>
  );
}

export default App;
