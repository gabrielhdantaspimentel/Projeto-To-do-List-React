import { useState } from 'react';

import Todo from "./components/Todo";
import TodoForm from "./components/TodoForm";
import Search from "./components/Search";
import Filter from './components/Filter';

import './App.css'




function App() {
  //Só um exemplo de teste pra página não ficar em branco ao abrir a primeira vez, porque não tem banco rodando junto
  const [todos, setTodos] = useState([
    {
    id: 1,
    text: "Criar funcionalidade X no sistema",
    category: "Trabalho",
    isCompleted: false,
    },

    {
    id: 2,
    text: "Ir para a academia",
    category: "Pessoal",
    isCompleted: false,
    },

    {
    id: 3,
    text: "Estudar React",
    category: "Estudos",
    isCompleted: false,
    }
  ]);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Asc");


  const addTodo = (text, category) => {

    const newTodos = [...todos,{
      id: Math.floor(Math.random() * 10000),
      text,
      category,
      isCompleted: false,
      },
    ];

    setTodos(newTodos);

  };

  const removeTodo = (id) => {
    const newTodos = [...todos]
    const filteredTodos = newTodos.filter(todo => todo.id !== id ? todo : null);
    setTodos(filteredTodos);
  };


  const completeTodo = (id) => {
    const newTodos = [...todos]
    newTodos.map((todo) => todo.id === id ? todo.isCompleted = !todo.isCompleted : todo)
    setTodos(newTodos);
  }

  return (
  <div className="app">
    <h1>Lista de tarefas</h1>
    <Search search={search} setSearch={setSearch}/>
    <Filter filter={filter} setFilter={setFilter} setSort={setSort}/>
    <div className='todo-list'>
      {todos
      .filter((todo) => 
        filter === "All"  
          ? true 
          : filter === "Completed" 
          ? todo.isCompleted 
          : !todo.isCompleted
    )
      .filter((todo) => todo.text.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
      .sort((a, b) => 
        sort === "Ascendente" 
      ? a.text.localeCompare(b.text) 
      : b.text.localeCompare(a.text)
    )
      .map((todo) => (
        <Todo key={todo.id} todo={todo} removeTodo={removeTodo} completeTodo={completeTodo} />
        /* É isso que o props em cima faz

        <div className="todo">
        <div className="content">
            <p>{todo.text}</p>
            <p className="category">({todo.category})</p>
        </div>
          <div>
          <button>Completar</button>
          <button>x</button>
          </div>
        </div>
        */
      ))}
    </div>
      <TodoForm addTodo={addTodo}/>
  </div>
);
}

export default App;
