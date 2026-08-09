import { useState } from "react";
import { axiosInstance } from "../lib/axios";

export const useEditList = () => {
  const [editListIsLoading, setEditListIsLoading] = useState(false);
  const [editListError, setEditListError] = useState("");

  const editList = async (listId: string, title: string) => {
    try {
      setEditListIsLoading(true);
      await axiosInstance.patch(`/lists/${listId}`, { title });
    } catch (error) {
      setEditListError((error as TypeError).message);
    } finally {
      setEditListIsLoading(false);
    }
  };

  return {
    editListIsLoading,
    editListError,
    editList,
  };
};
