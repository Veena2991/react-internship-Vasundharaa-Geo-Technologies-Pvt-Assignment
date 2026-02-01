export default function TodoItem({ todo, dispatch }) {
  return (
    <div className="flex justify-between items-center mt-2">
      <span
        onClick={() =>
          dispatch({ type: "TOGGLE_TODO", payload: todo.id })
        }
        className={`cursor-pointer ${
          todo.completed ? "line-through text-gray-400" : ""
        }`}
      >
        {todo.text}
      </span>

      <button
        onClick={() =>
          dispatch({ type: "DELETE_TODO", payload: todo.id })
        }
        className="text-red-500"
      >
        ✕
      </button>
    </div>
  );
}
