import React from "react";

export default function Pagination({ page, setPage, totalPages }) {
  return (
    <div className="pagination">
      <button onClick={() => setPage(1)} disabled={page === 1}>First</button>
      <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>

      <div className="page-info">
        Page{" "}
        <input
          type="number"
          value={page}
          min={1}
          max={totalPages}
          onChange={(e) => {
            let v = Number(e.target.value) || 1;
            if (v < 1) v = 1;
            if (v > totalPages) v = totalPages;
            setPage(v);
          }}
        />{" "}
        of {totalPages}
      </div>

      <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
      <button onClick={() => setPage(totalPages)} disabled={page === totalPages}>Last</button>
    </div>
  );
}
