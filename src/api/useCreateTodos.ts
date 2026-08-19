import { useState } from "react";
import { axiosInstance } from "../lib/axios";

export const useCreateTodo = () => {
  const [createTodoIsLoading, setCreateTodoIsLoading] = useState(false);
  const [createTodoError, setCreateTodoError] = useState("");

  const createTodo = async (payload: string, listId: string) => {
    try {
      setCreateTodoIsLoading(true);
      await axiosInstance.post("/todos", {
        task: payload,
        isCompleted: false,
        listId: Number(listId),
      });
    } catch (error) {
      setCreateTodoError((error as TypeError).message);
    } finally {
      setCreateTodoIsLoading(false);
    }
  };

  return {
    createTodoIsLoading,
    createTodoError,
    createTodo,
  };
};
