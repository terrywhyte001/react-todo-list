import React, { useState } from 'react';
import './App.css';

// Define the Todo type
export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

// TodoItem component
interface TodoItemProps {
  todo: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

function TodoItem({ todo, toggleTodo, deleteTodo }: TodoItemProps) {
  return (
    <li className="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <span className={todo.completed ? 'completed' : ''}>{todo.title}</span>
      </label>
      <button
        className="btn btn-danger"
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </button>
    </li>
  );
}

// Main App component
function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodoTitle, setNewTodoTitle] = useState('');

  // Add a new todo
  const addTodo = (title: string) => {
    if (title.trim() === '') return;
    
    const newTodo: Todo = {
      id: Date.now(),
      title: title.trim(),
      completed: false
    };
    
    setTodos(prevTodos => [...prevTodos, newTodo]);
    setNewTodoTitle('');
  };

  // Toggle todo completion status
  const toggleTodo = (id: number) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete a todo
  const deleteTodo = (id: number) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTodo(newTodoTitle);
  };

  return (
    <div className="App">
      <h1>Todo List</h1>
      
      <form onSubmit={handleSubmit} className="new-todo-form">
        <label htmlFor="todo-input">New Todo:</label>
        <input
          type="text"
          id="todo-input"
          value={newTodoTitle}
          onChange={(e) => setNewTodoTitle(e.target.value)}
          placeholder="Enter a new todo..."
        />
        <button type="submit" className="btn btn-primary">
          Add Todo
        </button>
      </form>

      <h2>Todo Items</h2>
      {todos.length === 0 ? (
        <p>No todos yet. Add one above!</p>
      ) : (
        <ul className="todo-list">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
