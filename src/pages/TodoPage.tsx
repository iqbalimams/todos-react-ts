// import { useForm } from "react-hook-form";
// import { todoSchema, type TodoInput } from "../schemas/todoSchema";
// import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useFetchTodos } from "../api/useFetchTodos";
import { useCreateTodo } from "../api/useCreateTodos";
import { useDeleteTodo } from "../api/useDeleteTodo";

const TodoPage = () => {
  const [textInput, setTextInput] = useState("");
  const [error, setError] = useState("");

  const { fetchTodos, todos, todosIsLoading, todosError } = useFetchTodos();
  const { createTodo, createTodoIsLoading, createTodoError } = useCreateTodo();
  const { deleteTodo, deleteTodoIsLoading, deleteTodoError } = useDeleteTodo();

  const handleCreateTodo = async (e: React.FormEvent<HTMLFormElement>) => {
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
    await deleteTodo(todoId);
    await fetchTodos();
  };

  // const {
  //   register,
  //   handleSubmit,
  //   formState: { errors },
  // } = useForm<TodoInput>({
  //   resolver: zodResolver(todoSchema),
  // });

  // const onSubmit = (data: TodoInput) => {
  //   console.log("Data valid: ", data);
  // };

  return (
    <div>
      <h1>Write your Todo List!</h1>
      <form onSubmit={handleCreateTodo}>
        <input
          // {...register("task")}
          onChange={(e) => setTextInput(e.target.value)}
          type="text"
          placeholder="New Task"
          className="task"
          value={textInput}
        />
        {/* {errors.task && <span>{errors.task.message}</span>} */}

        <button
          // onClick={handleCreateTodo}
          type="submit"
          disabled={createTodoIsLoading || textInput.trim() === ""}
          className="counter"
        >
          Add Todo
        </button>

        {createTodoError && (
          <span style={{ color: "red" }}>{createTodoError}</span>
        )}
      </form>

      <button
        disabled={todosIsLoading}
        onClick={fetchTodos}
        className="counter"
      >
        Check All Todo
      </button>

      {todos.map((todo) => {
        return (
          <div
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexDirection: "row",
            }}
          >
            <p>{todo.task}</p>
            <button onClick={() => handleDeleteTodo(todo.id)}>Delete</button>
          </div>
        );
      })}

      {todosIsLoading && <p>Loading...</p>}
      {todosError && <p style={{ color: "red" }}>{todosError}</p>}
      {deleteTodoError && <p>{deleteTodoError}</p>}
      {deleteTodoIsLoading && <p>Loading...</p>}
      {error && <span style={{ color: "red" }}>{error}</span>}
    </div>
  );
};

export default TodoPage;
