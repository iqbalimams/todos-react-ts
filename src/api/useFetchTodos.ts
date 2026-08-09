import { useCallback, useState } from "react";
import { axiosInstance } from "../lib/axios";

type TodoResponse = {
  id: string;
  task: string;
  isCompleted: boolean;
  listId: string;
};

export const useFetchTodos = () => {
  const [todos, setTodos] = useState<TodoResponse[]>([]);
  const [todosIsLoading, setTodosIsLoading] = useState(false);
  const [todosError, setTodosError] = useState("");

  const fetchTodos = useCallback(async (listId: string) => {
    try {
      setTodosIsLoading(true);

      const response = await axiosInstance.get<TodoResponse[]>("/todos", {
        params: { listId },
      });
      setTodos(response.data);
    } catch (error) {
      setTodosError((error as TypeError).message);
    } finally {
      setTodosIsLoading(false);
    }
  }, []);

  return {
    todos,
    todosIsLoading,
    todosError,
    fetchTodos,
  };
};
