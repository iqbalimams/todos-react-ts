import { Route, Routes } from "react-router";
import "./App.css";
import HomePage from "./pages/HomePage";
import TodoPage from "./pages/TodoPage";
import ListPage from "./pages/ListPage";

function App() {
  return (
    <>
      {/* <HomePage /> */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/lists" element={<ListPage />} />
        <Route path="/todos/:listId" element={<TodoPage />} />
      </Routes>
    </>
  );
}

export default App;
