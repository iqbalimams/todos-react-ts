import { useState } from "react";
import { axiosInstance } from "../lib/axios";

type TodoResponse = {
  id: string;
  task: string;
  isCompleted: boolean;
};

export const useFetchTodos = () => {
  const [todos, setTodos] = useState<TodoResponse[]>([]);
  const [todosIsLoading, setTodosIsLoading] = useState(false);
  const [todosError, setTodosError] = useState("");

  const fetchTodos = async () => {
    try {
      setTodosIsLoading(true);

      const response = await axiosInstance.get<TodoResponse[]>("/todos");
      setTodos(response.data);
    } catch (error) {
      setTodosError((error as TypeError).message);
    } finally {
      setTodosIsLoading(false);
    }
  };

  return {
    todos,
    todosIsLoading,
    todosError,
    fetchTodos,
  };
};
