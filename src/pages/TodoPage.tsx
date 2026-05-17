import React, { useRef, useState } from "react";
import { useFetchTodos } from "../api/useFetchTodos";
import { useCreateTodo } from "../api/useCreateTodos";
import { useDeleteTodo } from "../api/useDeleteTodo";
import { useEditTodo } from "../api/useEditTodo";
import { useToggleComplete } from "../api/useToggleComplete";

const TodoPage = () => {
  const [textInput, setTextInput] = useState("");
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedTodoId, setSelectedTodoId] = useState<string | null>(null);

  const { fetchTodos, todos, todosIsLoading, todosError } = useFetchTodos();
  const { createTodo, createTodoIsLoading, createTodoError } = useCreateTodo();
  const { deleteTodo, deleteTodoIsLoading, deleteTodoError } = useDeleteTodo();
  const { editTodo, editTodoIsLoading, editTodoError } = useEditTodo();
  const { toggleComplete, toggleIsLoading, toggleError } = useToggleComplete();

  const inputRef = useRef<HTMLInputElement>(null);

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

  const handleCheck = async (todoId: string, isCompleted: boolean) => {
    await toggleComplete(todoId, !isCompleted);
    await fetchTodos();
  };

  const handleEditClick = (todoId: string, todoTask: string) => {
    setSelectedTodoId(todoId);
    setTextInput(todoTask);
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
      inputRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  const handleEditTodo = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (textInput.trim() === "") {
      setError("Task tidak boleh kosong!");
      return;
    }

    if (!selectedTodoId) return;

    setError("");
    await editTodo(selectedTodoId, textInput);
    await fetchTodos();
    setTextInput("");
    setSelectedTodoId(null);
  };

  return (
    <div className="todo-container">
      <h1>Write your Todo List!</h1>

      <form
        onSubmit={selectedTodoId ? handleEditTodo : handleCreateTodo}
        className="todo-form"
      >
        <input
          ref={inputRef}
          onChange={(e) => setTextInput(e.target.value)}
          type="text"
          placeholder={selectedTodoId ? "Edit task..." : "Tambah task baru..."}
          className="todo-input"
          value={textInput}
        />

        <button
          type="submit"
          disabled={
            createTodoIsLoading || editTodoIsLoading || textInput.trim() === ""
          }
          className="btn-primary"
        >
          {selectedTodoId
            ? "Simpan"
            : createTodoIsLoading
              ? "Menambahkan..."
              : "Tambah"}
        </button>
      </form>

      {error && <p className="error-text">{error}</p>}
      {createTodoError && <p className="error-text">{createTodoError}</p>}
      {editTodoError && <p className="error-text">{editTodoError}</p>}
      {toggleError && <p className="error-text">{toggleError}</p>}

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
            <input
              type="checkbox"
              name="task-completed"
              checked={todo.isCompleted}
              onChange={() => handleCheck(todo.id, todo.isCompleted)}
              disabled={toggleIsLoading}
            />
            <span
              className={`todo-task ${todo.isCompleted ? "completed" : ""}`}
            >
              {todo.task}
            </span>
            <button
              className="btn-edit"
              onClick={() => handleEditClick(todo.id, todo.task)}
            >
              Edit
            </button>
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
