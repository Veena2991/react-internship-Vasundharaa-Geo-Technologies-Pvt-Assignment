export default function FilterControls({ dispatch }) {
  return (
    <div className="flex gap-2 mt-3">
      {["all", "completed", "pending"].map((f) => (
        <button
          key={f}
          onClick={() =>
            dispatch({ type: "SET_FILTER", payload: f })
          }
          className="border px-2 py-1 rounded text-sm"
        >
          {f}
        </button>
      ))}
    </div>
  );
}
