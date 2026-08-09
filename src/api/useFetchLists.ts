import { useCallback, useState } from "react";
import { axiosInstance } from "../lib/axios";

type ListResponse = {
  id: string;
  title: string;
};

export const useFetchLists = () => {
  const [lists, setLists] = useState<ListResponse[]>([]);
  const [listsIsLoading, setListsIsLoading] = useState(false);
  const [listsError, setListsError] = useState("");

  const fetchLists = useCallback(async () => {
    try {
      setListsIsLoading(true);
      const response = await axiosInstance.get<ListResponse[]>("/lists");
      setLists(response.data);
    } catch (error) {
      setListsError((error as TypeError).message);
    } finally {
      setListsIsLoading(false);
    }
  }, []);

  return {
    lists,
    listsIsLoading,
    listsError,
    fetchLists,
  };
};
