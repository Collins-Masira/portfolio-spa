import { useState } from "react";

function SearchBar({ searchTerm, setSearchTerm }) {
  const [focused, setFocused] = useState(false);

  function clearSearch() {
    setSearchTerm("");
  }

  return (
    <div className="search">
      <input
        type="text"
        placeholder="Search projects..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={focused ? "active-input" : ""}
      />

      {searchTerm && (
        <button className="clear-btn" onClick={clearSearch}>
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;