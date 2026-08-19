import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { useFetchTodos } from "../api/useFetchTodos";
import { useCreateTodo } from "../api/useCreateTodos";
import { useDeleteTodo } from "../api/useDeleteTodo";
import { useEditTodo } from "../api/useEditTodo";
import { useToggleComplete } from "../api/useToggleComplete";
import { useFetchListDetail } from "../api/useFetchListDetail";
import { useToast } from "../context/useToast";
import type { AxiosError } from "axios";

const TodoPage = () => {
  const { listId } = useParams<{ listId: string }>();
  const { list, fetchListDetail } = useFetchListDetail();
  const { showToast } = useToast();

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

  useEffect(() => {
    if (!listId) return;

    const loadData = async () => {
      await Promise.all([fetchTodos(listId), fetchListDetail(listId)]);
    };

    loadData();
  }, [listId, fetchTodos, fetchListDetail]);

  const handleCreateTodo = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (textInput.trim() === "" || !listId) {
      setError("Task tidak boleh kosong!");
      return;
    }
    try {
      setError("");
      await createTodo(textInput, listId);
      await fetchTodos(listId);
      setTextInput("");
      showToast("Task berhasil ditambahkan!");
    } catch (err) {
      const axiosErr = err as AxiosError<{ error: string }>;
      const errorMessage =
        axiosErr.response?.data?.error || "Gagal menambahkan task!";
      showToast(errorMessage);
    }
  };

  const handleDeleteTodo = async (todoId: string) => {
    if (!listId) return;
    setDeletingId(todoId);
    await deleteTodo(todoId);
    await fetchTodos(listId);
    setDeletingId(null);
    showToast("Task berhasil dihapus!");
  };

  const handleCheck = async (todoId: string, isCompleted: boolean) => {
    if (!listId) return;
    await toggleComplete(todoId, !isCompleted);
    await fetchTodos(listId);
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
    if (!selectedTodoId || !listId) return;

    setError("");
    await editTodo(selectedTodoId, textInput);
    await fetchTodos(listId);
    setTextInput("");
    setSelectedTodoId(null);
    showToast("Task berhasil diubah!");
  };

  return (
    <div className="todo-container">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h1>{list?.title || "Loading..."}</h1>
        <Link to="/lists" className="btn-secondary">
          ← Semua List
        </Link>
      </div>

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
      {todosError && <p className="error-text">{todosError}</p>}

      {todosIsLoading && <p>Memuat...</p>}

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
