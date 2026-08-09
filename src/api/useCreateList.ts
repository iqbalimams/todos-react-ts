import { useState } from "react";
import { axiosInstance } from "../lib/axios";

type ListResponse = {
  id: string;
  title: string;
};

export const useCreateList = () => {
  const [createListIsLoading, setCreateListIsLoading] = useState(false);
  const [createListError, setCreateListError] = useState("");

  const createList = async (title: string) => {
    try {
      setCreateListIsLoading(true);
      const response = await axiosInstance.post<ListResponse>("/lists", {
        title,
      });
      return response.data;
    } catch (error) {
      setCreateListError((error as TypeError).message);
    } finally {
      setCreateListIsLoading(false);
    }
  };

  return {
    createListIsLoading,
    createListError,
    createList,
  };
};
