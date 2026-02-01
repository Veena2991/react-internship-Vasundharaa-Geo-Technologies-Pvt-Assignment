export default function TaskList({ tasks, setTasks }) {
  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  return (
    <ul className="space-y-2 mt-4">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex justify-between items-center border p-2 rounded"
        >
          <span
            onClick={() => toggleTask(task.id)}
            className={`cursor-pointer ${
              task.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {task.text}
            <span className="ml-2 text-xs text-blue-500">
              ({task.priority})
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
