
import { useState } from 'react';
import './App.css';

type Todo = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [expandedTodoId, setExpandedTodoId] = useState<number | null>(null);

  const handleAdd = () => {
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    const newTodo: Todo = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
    };
    setTodos([newTodo, ...todos]);
    setTitle('');
    setDescription('');
    setError('');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (error) setError('');
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value);
  };

  const handleToggleComplete = (id: number) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
    if (expandedTodoId === id) setExpandedTodoId(null);
  };

  const handleExpand = (id: number) => {
    setExpandedTodoId(expandedTodoId === id ? null : id);
  };

  return (
    <div className="todo-app-bg">
      <div className="todo-app-container">
        <h1 className="todo-title">To-Do List</h1>
        <div className="todo-input-row">
          <input
            className="todo-input"
            type="text"
            placeholder="New To-Do"
            value={title}
            onChange={handleTitleChange}
          />
          <button className="todo-add-btn" onClick={handleAdd}>add</button>
        </div>
        {error && <div className="todo-error">{error}</div>}
        <textarea
          className="todo-desc"
          placeholder="description"
          value={description}
          onChange={handleDescriptionChange}
          rows={3}
        />
        <div className="todo-list">
          {todos.map(todo => (
            <div key={todo.id}>
              <div
                className={`todo-row${expandedTodoId === todo.id ? ' expanded' : ''}`}
                onClick={e => {
                  // Prevent expand on checkbox or delete
                  if ((e.target as HTMLElement).classList.contains('todo-checkbox') || (e.target as HTMLElement).classList.contains('todo-delete-btn')) return;
                  handleExpand(todo.id);
                }}
              >
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo.id)}
                  onClick={e => e.stopPropagation()}
                />
                <span className={`todo-row-title${todo.completed ? ' completed' : ''}`}>{todo.title}</span>
                <button
                  className="todo-delete-btn"
                  onClick={e => { e.stopPropagation(); handleDelete(todo.id); }}
                >delete</button>
              </div>
              {expandedTodoId === todo.id && (
                <div className="todo-desc-expanded">
                  {todo.description.split('\n').map((line, idx) => (
                    <div key={idx}>{line}</div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
