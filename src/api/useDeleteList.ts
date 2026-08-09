import { useState } from "react";
import { axiosInstance } from "../lib/axios";

export const useDeleteList = () => {
  const [deleteListIsLoading, setDeleteListIsLoading] = useState(false);
  const [deleteListError, setDeleteListError] = useState("");

  const deleteList = async (listId: string) => {
    try {
      setDeleteListIsLoading(true);
      await axiosInstance.delete(`/lists/${listId}`);
    } catch (error) {
      setDeleteListError((error as TypeError).message);
    } finally {
      setDeleteListIsLoading(false);
    }
  };

  return {
    deleteListIsLoading,
    deleteListError,
    deleteList,
  };
};
