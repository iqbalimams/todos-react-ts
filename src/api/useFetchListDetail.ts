import { useCallback, useState } from "react";
import { axiosInstance } from "../lib/axios";

type ListResponse = {
  id: number;
  title: string;
};

export const useFetchListDetail = () => {
  const [list, setList] = useState<ListResponse | null>(null);
  const [listDetailIsLoading, setListDetailIsLoading] = useState(false);
  const [listDetailError, setListDetailError] = useState("");

  const fetchListDetail = useCallback(async (listId: string) => {
    try {
      setListDetailIsLoading(true);
      const response = await axiosInstance.get<ListResponse[]>("/lists");

      const foundList = response.data.find(
        (item) => String(item.id) === String(listId),
      );

      if (foundList) {
        setList(foundList);
      } else {
        setListDetailError("List tidak ditemukan");
      }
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
