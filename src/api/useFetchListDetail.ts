import { useCallback, useState } from "react";
import { axiosInstance } from "../lib/axios";

type ListResponse = {
  id: string;
  title: string;
};

export const useFetchListDetail = () => {
  const [list, setList] = useState<ListResponse | null>(null);
  const [listDetailIsLoading, setListDetailIsLoading] = useState(false);
  const [listDetailError, setListDetailError] = useState("");

  const fetchListDetail = useCallback(async (listId: string) => {
    try {
      setListDetailIsLoading(true);
      const response = await axiosInstance.get<ListResponse>(
        `/lists/${listId}`,
      );
      setList(response.data);
    } catch (error) {
      setListDetailError((error as TypeError).message);
    } finally {
      setListDetailIsLoading(false);
    }
  }, []);

  return {
    list,
    listDetailIsLoading,
    listDetailError,
    fetchListDetail,
  };
};
