import { useState } from "react";
import { useFetchTodos } from "../api/useFetchTodos";
import { useCreateTodo } from "../api/useCreateTodos";
import { useDeleteTodo } from "../api/useDeleteTodo";

const TodoPage = () => {
  const [textInput, setTextInput] = useState("");
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { fetchTodos, todos, todosIsLoading, todosError } = useFetchTodos();
  const { createTodo, createTodoIsLoading, createTodoError } = useCreateTodo();
  const { deleteTodo, deleteTodoIsLoading, deleteTodoError } = useDeleteTodo();

  const handleCreateTodo = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (textInput.trim() === "") {
      setError("Task tidak boleh kosong!");
      return;
    }

    setError("");
    await createTodo(textInput);
    await fetchTodos();
    setTextInput("");
  };

  const handleDeleteTodo = async (todoId: string) => {
    setDeletingId(todoId);
    await deleteTodo(todoId);
    await fetchTodos();
    setDeletingId(null);
  };

  return (
    <div className="todo-container">
      <h1>Write your Todo List!</h1>

      <form onSubmit={handleCreateTodo} className="todo-form">
        <input
          onChange={(e) => setTextInput(e.target.value)}
          type="text"
          placeholder="Tambah task baru..."
          className="todo-input"
          value={textInput}
        />

        <button
          type="submit"
          disabled={createTodoIsLoading || textInput.trim() === ""}
          className="btn-primary"
        >
          {createTodoIsLoading ? "Menambahkan..." : "Tambah"}
        </button>
      </form>

      {error && <p className="error-text">{error}</p>}
      {createTodoError && <p className="error-text">{createTodoError}</p>}

      <button
        disabled={todosIsLoading}
        onClick={fetchTodos}
        className="btn-secondary"
      >
        {todosIsLoading ? "Memuat..." : "Tampilkan Semua Todo"}
      </button>

      {todosError && <p className="error-text">{todosError}</p>}

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span className="todo-task">{todo.task}</span>
            <button
              onClick={() => handleDeleteTodo(todo.id)}
              disabled={deleteTodoIsLoading || deletingId === todo.id}
              className="btn-delete"
            >
              {deletingId === todo.id ? "Menghapus Jejakmu..." : "Hapus"}
            </button>
          </li>
        ))}
      </ul>

      {deleteTodoError && <p className="error-text">{deleteTodoError}</p>}
    </div>
  );
};

export default TodoPage;
