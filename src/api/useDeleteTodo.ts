import { useState } from "react";
import { axiosInstance } from "../lib/axios";

export const useDeleteTodo = () => {
  const [deleteTodoError, setDeleteTodoError] = useState("");
  const [deleteTodoIsLoading, setDeleteTodoIsLoading] = useState(false);

  const deleteTodo = async (todoId: string) => {
    try {
      setDeleteTodoIsLoading(true);
      await axiosInstance.delete(`/todos/${todoId}`);
    } catch (error) {
      setDeleteTodoError((error as TypeError).message);
    } finally {
      setDeleteTodoIsLoading(false);
    }
  };

  return {
    deleteTodoError,
    deleteTodoIsLoading,
    deleteTodo,
  };
};
