import { useState } from "react";
import { axiosInstance } from "../lib/axios";

export const useEditTodo = () => {
  const [editTodoIsLoading, setEditTodoIsLoading] = useState(false);
  const [editTodoError, setEditTodoError] = useState("");

  const editTodo = async (todoId: string, payload: string) => {
    try {
      setEditTodoIsLoading(true);
      await axiosInstance.patch(`/todos/${todoId}`, {
        task: payload,
      });
    } catch (error) {
      setEditTodoError((error as TypeError).message);
    } finally {
      setEditTodoIsLoading(false);
    }
  };

  return {
    editTodoIsLoading,
    editTodoError,
    editTodo,
  };
};
