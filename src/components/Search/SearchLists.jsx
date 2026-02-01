import React, { useState } from "react";

const getHighlightedText = (text, highlight) => {
  if (!highlight.trim()) return text;
  const parts = text.split(new RegExp(`(${highlight})`, "gi"));
  return (
    <span>
      {parts.map((part, i) =>
        part.toLowerCase() === highlight.toLowerCase()
          ? <b key={i} className="text-blue-600">{part}</b>
          : part
      )}
    </span>
  );
};

const SearchList = () => {
  const [query, setQuery] = useState("");   // ✅ initialize with empty string

  const names = ["Siva", "Rajesh", "Patnam", "React", "JavaScript", "Python"];

  const filtered = names.filter(name =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h3>Live Search</h3>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>Results: {filtered.length}</p>
      <ul>
        {filtered.map((name, i) => (
          <li key={i}>{getHighlightedText(name, query)}</li>
        ))}
      </ul>
    </div>
  );
};

export default SearchList;