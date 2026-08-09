import { useState } from "react";
import { axiosInstance } from "../lib/axios";

export const useToggleComplete = () => {
  const [toggleIsLoading, setToggleIsLoading] = useState(false);
  const [toggleError, setToggleError] = useState("");

  const toggleComplete = async (todoId: string, isCompleted: boolean) => {
    try {
      setToggleIsLoading(true);
      await axiosInstance.patch(`/todos/${todoId}`, {
        isCompleted,
      });
    } catch (error) {
      setToggleError((error as TypeError).message);
    } finally {
      setToggleIsLoading(false);
    }
  };

  return {
    toggleIsLoading,
    toggleError,
    toggleComplete,
  };
};
