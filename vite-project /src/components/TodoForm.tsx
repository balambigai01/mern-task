import React, { useState } from "react";

type TodoFormProps = {
  refresh: () => void;
};
const TodoForm = ({ refresh }:TodoFormProps) => {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = async (e:React.FormEvent) => {
    e.preventDefault();

    await fetch("http://localhost:8000/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, dueDate })
    });

    setTitle("");
    setDueDate("");
    refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className=" w-full flex gap-3 mb-6 bg-white p-4 shadow-md rounded-xl"
    >
      <input
        className="border p-2 rounded flex-1 text-black"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        className="border p-2 rounded text-black"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Add
      </button>
    </form>
  );
};

export default TodoForm;
