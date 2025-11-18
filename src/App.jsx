import React, { useEffect, useMemo, useState } from "react";
import FilterBar from "./components/FilterBar";
import CompanyCard from "./components/CompanyCard";
import Pagination from "./components/Pagination";

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  // filters
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [page, setPage] = useState(1);

  const PAGE_SIZE = 6;

  useEffect(() => {
    setLoading(true);
    fetch("/data/companies.json")
      .then((r) => r.json())
      .then((data) => {
        setCompanies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // derived filter lists
  const categories = useMemo(() => {
    return [...new Set(companies.map((c) => c.category))].filter(Boolean);
  }, [companies]);

  const locations = useMemo(() => {
    return [...new Set(companies.map((c) => c.location))].filter(Boolean);
  }, [companies]);

  // filtered list
  const filtered = useMemo(() => {
    let out = companies;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      out = out.filter((c) => c.name.toLowerCase().includes(q));
    }
    if (category) out = out.filter((c) => c.category === category);
    if (location) out = out.filter((c) => c.location === location);
    return out;
  }, [companies, query, category, location]);

  // pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages]);

  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  return (
    <div className="app">
      <header className="header">
        <h1>Companies Directory</h1>
        <p className="subtitle">Search, filter by category/location, pagination & animated details</p>
      </header>

      <main className="main">
        <FilterBar
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          categories={categories}
          location={location}
          setLocation={setLocation}
          locations={locations}
          onClear={() => {
            setQuery("");
            setCategory("");
            setLocation("");
            setPage(1);
          }}
        />

        {loading ? (
          <div className="loading">Loading companies...</div>
        ) : filtered.length === 0 ? (
          <div className="empty">No companies match your filters.</div>
        ) : (
          <>
            <section className="grid">
              {pageItems.map((c) => (
                <CompanyCard key={c.id} company={c} />
              ))}
            </section>

            <Pagination
              page={page}
              setPage={setPage}
              totalPages={totalPages}
            />
          </>
        )}
      </main>

    </div>
  );
}
