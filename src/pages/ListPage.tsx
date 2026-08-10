import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useFetchLists } from "../api/useFetchLists";
import { useCreateList } from "../api/useCreateList";
import { axiosInstance } from "../lib/axios";
import { useDeleteList } from "../api/useDeleteList";
import { useEditList } from "../api/useEditList";
import { MoreVertical } from "lucide-react";
import { useToast } from "../context/useToast";

type TodoPreview = {
  id: string;
  task: string;
  listId: string;
  isCompleted: boolean;
};

const ListPage = () => {
  const [titleInput, setTitleInput] = useState("");
  const [error, setError] = useState("");
  const [allTodos, setAllTodos] = useState<TodoPreview[]>([]);
  const [deletingListId, setDeletingListId] = useState<string | null>(null);
  const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { lists, listsIsLoading, listsError, fetchLists } = useFetchLists();
  const { createList, createListIsLoading, createListError } = useCreateList();
  const { editList, editListIsLoading, editListError } = useEditList();
  const { deleteList, deleteListIsLoading, deleteListError } = useDeleteList();
  const { showToast } = useToast();

  const fetchAllTodosForPreview = async () => {
    const response = await axiosInstance.get<TodoPreview[]>("/todos");
    setAllTodos(response.data);
  };

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchLists(), fetchAllTodosForPreview()]);
    };

    loadData();
  }, [fetchLists]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };

    if (openMenuId) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openMenuId]);

  const handleCreateList = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (titleInput.trim() === "") {
      setError("Judul tidak boleh kosong!");
      return;
    }

    setError("");
    if (selectedListId) {
      await editList(selectedListId, titleInput);
      await fetchLists();
      setTitleInput("");
      setSelectedListId(null);
      showToast("Judul list berhasil diubah!");
    } else {
      const newList = await createList(titleInput);
      setTitleInput("");
      if (newList) {
        showToast("List berhasil dibuat!");
        navigate(`/todos/${newList.id}`);
      }
    }
  };

  const handleDeleteList = async (e: React.MouseEvent, listId: string) => {
    e.stopPropagation();
    setOpenMenuId(null);
    setDeletingListId(listId);

    const todosToDelete = allTodos.filter((t) => t.listId === listId);
    await Promise.all(
      todosToDelete.map((todo) => axiosInstance.delete(`/todos/${todo.id}`)),
    );

    await deleteList(listId);
    await Promise.all([fetchLists(), fetchAllTodosForPreview()]);
    setDeletingListId(null);
    showToast("List berhasil dihapus!");
  };

  const handleEditListClick = (
    e: React.MouseEvent,
    listId: string,
    currentTitle: string,
  ) => {
    e.stopPropagation();
    setSelectedListId(listId);
    setTitleInput(currentTitle);
    setOpenMenuId(null);

    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
      inputRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  const handleToggleMenu = (e: React.MouseEvent, listId: string) => {
    e.stopPropagation();
    setOpenMenuId((prev) => (prev === listId ? null : listId));
  };

  return (
    <div className="list-container">
      <h1>My Todo Lists</h1>

      <form onSubmit={handleCreateList} className="todo-form">
        <input
          ref={inputRef}
          onChange={(e) => setTitleInput(e.target.value)}
          type="text"
          placeholder={
            selectedListId ? "Edit judul list..." : "Judul list baru..."
          }
          className="todo-input"
          value={titleInput}
        />
        <button
          type="submit"
          disabled={
            createListIsLoading || editListIsLoading || titleInput.trim() === ""
          }
          className="btn-primary"
        >
          {selectedListId
            ? "Simpan"
            : createListIsLoading
              ? "Menambahkan..."
              : "Tambah List"}
        </button>
      </form>

      {error && <p className="error-text">{error}</p>}
      {createListError && <p className="error-text">{createListError}</p>}
      {editListError && <p className="error-text">{editListError}</p>}
      {deleteListError && <p className="error-text">{deleteListError}</p>}
      {listsError && <p className="error-text">{listsError}</p>}

      {listsIsLoading ? (
        <p>Memuat...</p>
      ) : (
        <div className="list-grid">
          {lists.map((list) => {
            const todosInList = allTodos.filter((t) => t.listId === list.id);

            return (
              <div
                key={list.id}
                className="list-card"
                onClick={() => navigate(`/todos/${list.id}`)}
              >
                <h2 className="list-card-title">{list.title}</h2>
                <div className="list-card-preview">
                  {todosInList.length === 0 ? (
                    <p>Belum ada task</p>
                  ) : (
                    todosInList.map((todo) => (
                      <p
                        key={todo.id}
                        className={todo.isCompleted ? "completed" : ""}
                      >
                        {todo.task}
                      </p>
                    ))
                  )}
                </div>
                <div className="list-card-fade" />

                <div
                  className="list-card-menu"
                  ref={openMenuId === list.id ? menuRef : null}
                >
                  <button
                    className="btn-menu-trigger"
                    onClick={(e) => handleToggleMenu(e, list.id)}
                  >
                    <MoreVertical size={18} />
                  </button>

                  {openMenuId === list.id && (
                    <div className="menu-dropdown">
                      <button
                        className="menu-item"
                        onClick={(e) =>
                          handleEditListClick(e, list.id, list.title)
                        }
                      >
                        Edit
                      </button>
                      <button
                        className="menu-item menu-item-delete"
                        onClick={(e) => handleDeleteList(e, list.id)}
                        disabled={
                          deleteListIsLoading || deletingListId === list.id
                        }
                      >
                        {deletingListId === list.id ? "Menghapus..." : "Hapus"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ListPage;
