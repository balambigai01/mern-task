import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

type Todo = {
  _id: string;
  title: string;
  dueDate: string;
  completed: boolean;
};

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const fetchTodos = async () => {
    const res = await fetch("http://localhost:8000/api/todos");
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    const loadTodos = async () => {
      await fetchTodos();
    };

    loadTodos();
  }, []);

  const filteredTodos = todos
    .filter((t) =>
      filter === "completed" ? t.completed :
      filter === "pending" ? !t.completed :
      true
    )
    .filter((t) =>
      t.title.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <div className="p-8  mx-auto min-h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-3xl font-bold text-center mb-4">MERN Todo App</h1>

      <input
        type="text"
        className="border p-2 rounded w-full mb-3 "
        placeholder="Search tasks..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex gap-2 mb-3">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      <TodoForm refresh={fetchTodos} />

      <TodoList todos={filteredTodos} refresh={fetchTodos} />
    </div>
  );
};

export default App;
