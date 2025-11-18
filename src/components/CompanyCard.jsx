import React, { useState, useRef, useEffect } from "react";

export default function CompanyCard({ company }) {
  const [open, setOpen] = useState(false);
  const contentRef = useRef(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (contentRef.current) {
      setHeight(open ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [open]);

  return (
    <article className="card">
      <div className="card-top">
        <h3 className="company-name">{company.name}</h3>
        <button className="view-btn" onClick={() => setOpen((s) => !s)}>
          {open ? "Hide" : "View More"}
        </button>
      </div>

      {/* animated details */}
      <div
        className="details-wrapper"
        style={{ maxHeight: height }}
        aria-hidden={!open}
      >
        <div ref={contentRef} className="details-content">
          <p><strong>Category:</strong> {company.category}</p>
          <p><strong>Industry:</strong> {company.industry}</p>
          <p><strong>Location:</strong> {company.location}</p>
          <p><strong>Employees:</strong> {company.employees}</p>
          <p className="desc">{company.details}</p>
        </div>
      </div>
    </article>
  );
}
