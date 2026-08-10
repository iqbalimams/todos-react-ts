import { Route, Routes } from "react-router";
import "./App.css";
import HomePage from "./pages/HomePage";
import TodoPage from "./pages/TodoPage";
import ListPage from "./pages/ListPage";
import { ToastProvider } from "./context/ToastContext";

function App() {
  return (
    <>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lists" element={<ListPage />} />
          <Route path="/todos/:listId" element={<TodoPage />} />
        </Routes>
      </ToastProvider>
    </>
  );
}

export default App;
