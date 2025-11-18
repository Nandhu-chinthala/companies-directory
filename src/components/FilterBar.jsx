import React from "react";

export default function FilterBar({
  query,
  setQuery,
  category,
  setCategory,
  categories,
  location,
  setLocation,
  locations,
  onClear
}) {
  return (
    <div className="filter-bar">
      <input
        className="input"
        placeholder="Search by company name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)} className="select">
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select value={location} onChange={(e) => setLocation(e.target.value)} className="select">
        <option value="">All Locations</option>
        {locations.map((l) => (
          <option key={l} value={l}>
            {l}
          </option>
        ))}
      </select>

      <button className="clear-btn" onClick={onClear}>Clear</button>
    </div>
  );
}
