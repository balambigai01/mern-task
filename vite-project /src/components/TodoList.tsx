import TodoItem from "./TodoItem";

type Todo = {
  _id: string;
  title: string;
  dueDate: string;
  completed: boolean;
};

type TodoListProps = {
  todos: Todo[];
  refresh: () => void;
};

const TodoList = ({ todos, refresh }:TodoListProps) => {
  return (
    <div className="w-full flex flex-col gap-4">
      {todos.map((todo) => (
        <TodoItem key={todo._id} todo={todo} refresh={refresh} />
      ))}
    </div>
  );
};

export default TodoList;

