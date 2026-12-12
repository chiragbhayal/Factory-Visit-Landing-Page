import React, { useEffect, useRef, useState } from "react";
import * as Select from "@radix-ui/react-select";

function Chevron({ up = false }) {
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
      <path d={up ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} />
    </svg>
  );
}

export default function SelectField({
  id,
  value,
  options,
  onChange,
  required = false,
  clearable = false,
  disabled = false,
  invalid = false,
  describedBy,
  placeholder = "Select an option",
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const searchRef = useRef(null);
  const items = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
  const visibleItems = items.filter((option) =>
    option.label.toLowerCase().includes(search.trim().toLowerCase()),
  );

  useEffect(() => {
    if (!open) return undefined;
    const focusTimer = window.setTimeout(() => searchRef.current?.focus(), 0);
    return () => window.clearTimeout(focusTimer);
  }, [open]);

  return (
    <Select.Root
      name={id}
      value={value}
      onValueChange={(next) => onChange(next === "__clear__" ? "" : next)}
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setSearch("");
      }}
      required={required}
      disabled={disabled}
    >
      <Select.Trigger
        id={id}
        className="dropdown-trigger"
        aria-invalid={invalid}
        aria-describedby={describedBy}
        aria-required={required}
      >
        <Select.Value placeholder={placeholder} />
        <Select.Icon className="dropdown-chevron">
          <Chevron />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          className="dropdown-menu"
          position="popper"
          side="bottom"
          align="start"
          sideOffset={7}
          collisionPadding={16}
        >
          <div className="dropdown-search-wrap">
            <input
              ref={searchRef}
              className="dropdown-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key.length === 1 || ["Backspace", "Delete"].includes(event.key)) {
                  event.stopPropagation();
                }
              }}
              placeholder="Search..."
              aria-label={`Search ${id} options`}
              autoComplete="off"
            />
          </div>
          <Select.ScrollUpButton className="dropdown-scroll">
            <Chevron up />
          </Select.ScrollUpButton>
          <Select.Viewport className="dropdown-options">
            {clearable && !search && (
              <Select.Item
                value="__clear__"
                className="dropdown-option dropdown-clear"
              >
                <Select.ItemText>Clear selection</Select.ItemText>
              </Select.Item>
            )}
            {visibleItems.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                className="dropdown-option"
              >
                <Select.ItemText>{option.label}</Select.ItemText>
                <Select.ItemIndicator className="dropdown-check">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </Select.ItemIndicator>
              </Select.Item>
            ))}
            {visibleItems.length === 0 && (
              <div className="dropdown-empty" role="status">
                No matching options
              </div>
            )}
          </Select.Viewport>
          <Select.ScrollDownButton className="dropdown-scroll">
            <Chevron />
          </Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
