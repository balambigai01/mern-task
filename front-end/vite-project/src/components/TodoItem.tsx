import { useState } from "react";

type Todo = {
  _id: string;
  title: string;
  dueDate: string;
  completed: boolean;
};

type TodoItemProps = {
  todo: Todo;
  refresh: () => void;
};


const TodoItem = ({ todo, refresh }:TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [dueDate, setDueDate] = useState(todo.dueDate);

  const updateTask = async () => {
    await fetch(`http://localhost:8000/api/todos/${todo._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, dueDate })
    });
    setIsEditing(false);
    refresh();
  };

  const toggleComplete = async () => {
    await fetch(`http://localhost:8000/api/todos/${todo._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed })
    });
    refresh();
  };

  const deleteTask = async () => {
    await fetch(`http://localhost:8000/api/todos/${todo._id}`, {
      method: "DELETE"
    });
    refresh();
  };

  return (
   <div className=" w-full
      bg-white shadow-sm border rounded-xl p-4 mb-3 
      flex justify-between items-start 
      min-h-[130px]
      transition-all hover:shadow-md
    ">
      
      {/* LEFT SIDE */}
      <div className="flex-1">
        {isEditing ? (
          <div className="space-y-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-2 text-sm text-black"
            />

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full border rounded-lg p-2 text-sm text-black"
            />
          </div>
        ) : (
          <div>
            <p
              className={`text-lg font-medium ${
                todo.completed ? "text-gray-400" : "text-gray-800"
              }`}
            >
              {todo.title}
              </p>
              {todo.completed?<p className="text-black">completed</p>:""}
            <p className="text-sm text-gray-500 mt-1">
              Due: <span className="font-medium">{todo.dueDate}</span>
            </p>
          </div>
        )}
      </div>

      {/* RIGHT BUTTONS */}
      <div className="flex flex-col gap-2 ml-4">

        {isEditing ? (
          <>
            <button
              onClick={updateTask}
              className="bg-green-500 text-white px-3 py-1 rounded-md text-sm"
            >
              Save
            </button>

            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-300 px-3 py-1 rounded-md text-sm"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm"
            >
              Edit
            </button>

            <button
              onClick={toggleComplete}
              className="bg-yellow-400 text-white px-3 py-1 rounded-md text-sm"
            >
              {todo.completed ? "Undo" : "Done"}
            </button>

            <button
              onClick={deleteTask}
              className="bg-red-500 text-white px-3 py-1 rounded-md text-sm"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;