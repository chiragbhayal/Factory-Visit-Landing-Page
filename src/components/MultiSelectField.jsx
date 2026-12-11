import React, { useEffect, useRef, useState } from "react";

function Chevron() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function MultiSelectField({
  id,
  value = [],
  options = [],
  onChange,
  required = false,
  invalid = false,
  describedBy,
  placeholder = "Select options",
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef(null);
  const searchRef = useRef(null);

  const items = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
  const selectedSet = new Set(Array.isArray(value) ? value : []);
  const selectedLabels = items
    .filter((item) => selectedSet.has(item.value))
    .map((item) => item.label);

  const visibleItems = items.filter((option) =>
    option.label.toLowerCase().includes(search.trim().toLowerCase()),
  );

  useEffect(() => {
    if (!open) return undefined;
    const focusTimer = window.setTimeout(() => searchRef.current?.focus(), 0);

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false);
        setSearch("");
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const toggleOption = (optionValue) => {
    const next = new Set(selectedSet);
    if (next.has(optionValue)) {
      next.delete(optionValue);
    } else {
      next.add(optionValue);
    }
    const ordered = items
      .map((item) => item.value)
      .filter((val) => next.has(val));
    onChange(ordered);
  };

  return (
    <div className="multi-select-wrap" ref={containerRef}>
      <button
        type="button"
        id={id}
        className="dropdown-trigger"
        data-state={open ? "open" : "closed"}
        data-placeholder={selectedLabels.length === 0 ? "" : undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        aria-required={required}
        onClick={() => {
          setOpen((prev) => {
            if (prev) setSearch("");
            return !prev;
          });
        }}
      >
        <span className="multi-select-value">
          {selectedLabels.length > 0 ? selectedLabels.join(", ") : placeholder}
        </span>
        <span className="dropdown-chevron">
          <Chevron />
        </span>
      </button>

      {open && (
        <div
          className="dropdown-menu multi-select-menu"
          role="listbox"
          aria-multiselectable="true"
        >
          <div className="dropdown-search-wrap">
            <input
              ref={searchRef}
              type="text"
              className="dropdown-search"
              placeholder="Search..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="dropdown-options">
            {visibleItems.length > 0 ? (
              visibleItems.map((option) => {
                const checked = selectedSet.has(option.value);
                return (
                  <label
                    key={option.value}
                    className={`multi-select-option${checked ? " checked" : ""}`}
                  >
                    <input
                      type="checkbox"
                      className="multi-select-checkbox"
                      checked={checked}
                      onChange={() => toggleOption(option.value)}
                    />
                    <span>{option.label}</span>
                  </label>
                );
              })
            ) : (
              <div className="multi-select-empty">No matching products</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
