import { useState } from "react";

export default function SearchList() {
  const names = [
    "Veena Warkey",
    "Jay Warkey",
    "Vijay Warkey",
    "Bharati Battul",
    "Richa Bamb",
    "Priyanka Sawant",
    "Ganesh Battul",
  ];

 const [query, setQuery] = useState("");

  // Filter names case-insensitive
  const filtered = names.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  // Highlight all occurrences of query in name
  const highlightMatch = (name) => {
    if (!query) return name;

    const regex = new RegExp(`(${query})`, "gi"); // global, case-insensitive
    const parts = name.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <span key={index} className="bg-yellow-200 font-bold">
          {part}
        </span>
      ) : (
        <span key={index}>{part}</span>
      )
    );
  };

  return (
    <div className="max-w-md mx-auto bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Live Search</h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search names..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 w-full rounded mb-2"
      />

      {/* Result Count */}
      {filtered.length > 0 ? (
        <p className="text-sm mb-2">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</p>
      ) : (
        <p className="text-sm mb-2 text-red-500 font-semibold">No matches found</p>
      )}

      {/* Filtered List */}
      <ul className="space-y-1">
        {filtered.map((name, index) => (
          <li key={index}>{highlightMatch(name)}</li>
        ))}
      </ul>
    </div>
  );
}
