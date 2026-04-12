// import { useForm } from "react-hook-form";
// import { todoSchema, type TodoInput } from "../schemas/todoSchema";
// import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useFetchTodos } from "../api/useFetchTodos";
import { useCreateTodo } from "../api/useCreateTodos";

const TodoPage = () => {
  const [textInput, setTextInput] = useState("");
  const { fetchTodos, todos, todosIsLoading, todosError } = useFetchTodos();
  const { createTodo, createTodoIsLoading, createTodoError } = useCreateTodo();

  const handleCreateTodo = async () => {
    // e.preventDefault();
    // if (!textInput) return;

    await createTodo(textInput);
    await fetchTodos();
    setTextInput("");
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
      <form>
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
          onClick={handleCreateTodo}
          disabled={createTodoIsLoading}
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
          <div key={todo.id}>
            <p>{todo.task}</p>
          </div>
        );
      })}

      {todosIsLoading && <p>Loading...</p>}
      {todosError && <p style={{ color: "red" }}>{todosError}</p>}
    </div>
  );
};

export default TodoPage;
