import React, { useState, useEffect, useRef } from "react";
import { getCrowdRoadNameFunctions } from "../../api/saga";
import zIndex from "@mui/material/styles/zIndex";

/**
 * SearchableDropdown
 *
 * Props:
 * - selectedValue  : string | null   — controlled value dari parent
 * - onSelect       : (value) => void — callback ke parent saat user pilih
 * - placeholder    : string          — teks placeholder (default "Select road name")
 * - title          : string | node   — label / icon di kiri (opsional)
 * - disabled       : boolean
 */
const SearchableDropdown = ({
  selectedValue,
  onSelect,
  placeholder = "Select road name",
  title,
  disabled = false,
}) => {
  const [options, setOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef(null);
  const searchRef = useRef(null);

  // ── Fetch road names dari API ──────────────────────────────────────────────
  useEffect(() => {
    const fetchRoadNames = async () => {
      setIsLoading(true);
      try {
        const result = await getCrowdRoadNameFunctions();
        const names = result?.data?.road_names ?? [];
        setOptions(names.map((name) => ({ value: name, label: name })));
      } catch (error) {
        console.error("Error fetching road names:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRoadNames();
  }, []);

  // ── Tutup dropdown kalau klik di luar ─────────────────────────────────────
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ── Focus search input saat dropdown buka ─────────────────────────────────
  useEffect(() => {
    if (isOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [isOpen]);

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelect = (value) => {
    onSelect(value);
    setIsOpen(false);
    setSearch("");
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onSelect(null);
  };

  const displayLabel =
    options.find((o) => o.value === selectedValue)?.label ?? null;

  return (
    <div ref={containerRef} style={styles.wrapper}>
      {/* ── Trigger button ── */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        style={{
          ...styles.trigger,
          ...(disabled ? styles.triggerDisabled : {}),
          ...(isOpen ? styles.triggerOpen : {}),
        }}
      >
        {/* Icon / title di kiri */}
        {title && <span style={styles.titleSlot}>{title}</span>}

        {/* Label atau placeholder */}
        <span
          style={{
            ...styles.triggerText,
            color: displayLabel ? "#111827" : "#9ca3af",
          }}
        >
          {isLoading ? "Loading..." : displayLabel || placeholder}
        </span>

        {/* Clear button kalau sudah ada pilihan */}
        {selectedValue && !disabled && (
          <span
            role="button"
            onClick={handleClear}
            style={styles.clearBtn}
            title="Clear"
          >
            ✕
          </span>
        )}

        {/* Chevron */}
        <span
          style={{
            ...styles.chevron,
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          ▾
        </span>
      </button>

      {/* ── Dropdown panel ── */}
      {isOpen && (
        <div style={styles.panel}>
          {/* Search input */}
          <div style={styles.searchWrapper}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search road name..."
              style={styles.searchInput}
            />
            {search && (
              <span
                role="button"
                onClick={() => setSearch("")}
                style={styles.clearSearch}
              >
                ✕
              </span>
            )}
          </div>

          {/* List */}
          <ul style={styles.list}>
            {isLoading ? (
              <li style={styles.stateItem}>Loading road names...</li>
            ) : filteredOptions.length === 0 ? (
              <li style={styles.stateItem}>No results found</li>
            ) : (
              filteredOptions.map((opt) => (
                <li
                  key={opt.value}
                  onClick={() => handleSelect(opt.value)}
                  style={{
                    ...styles.item,
                    ...(opt.value === selectedValue ? styles.itemActive : {}),
                  }}
                  onMouseEnter={(e) => {
                    if (opt.value !== selectedValue)
                      e.currentTarget.style.backgroundColor = "#f3f4f6";
                  }}
                  onMouseLeave={(e) => {
                    if (opt.value !== selectedValue)
                      e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  {opt.label}
                  {opt.value === selectedValue && (
                    <span style={styles.checkmark}>✓</span>
                  )}
                </li>
              ))
            )}
          </ul>

          {/* Footer count */}
          {!isLoading && (
            <div style={styles.footer}>
              {filteredOptions.length} of {options.length} roads
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  wrapper: {
    position: "absolute",
    top: "210px",
    left: "25px",
    zIndex: 10,
    minWidth: "420px",
  },
  trigger: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "14px 18px",
    backgroundColor: "#ffffff",
    border: "none",
    borderRadius: "12px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.18)",
    cursor: "pointer",
    fontSize: "15px",
    width: "100%",
    textAlign: "left",
    transition: "box-shadow 0.15s",
    outline: "none",
  },
  triggerOpen: {
    borderColor: "#6b7280",
    boxShadow: "0 0 0 2px rgba(107,114,128,0.15)",
  },
  triggerDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
    backgroundColor: "#f9fafb",
  },
  titleSlot: {
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
  },
  triggerText: {
    flex: 1,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontSize: "13px",
  },
  clearBtn: {
    flexShrink: 0,
    color: "#9ca3af",
    fontSize: "11px",
    cursor: "pointer",
    padding: "0 2px",
    lineHeight: 1,
    "&:hover": { color: "#374151" },
  },
  chevron: {
    flexShrink: 0,
    color: "#6b7280",
    fontSize: "12px",
    transition: "transform 0.2s",
    lineHeight: 1,
  },
  panel: {
    position: "absolute",
    top: "calc(100% + 4px)",
    left: 0,
    right: 0,
    backgroundColor: "#ffffff",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
    zIndex: 1000,
    overflow: "hidden",
    minWidth: "240px",
  },
  searchWrapper: {
    display: "flex",
    alignItems: "center",
    padding: "8px 10px",
    borderBottom: "1px solid #f3f4f6",
    gap: "6px",
  },
  searchIcon: {
    fontSize: "12px",
    flexShrink: 0,
  },
  searchInput: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: "13px",
    backgroundColor: "transparent",
    color: "#111827",
  },
  clearSearch: {
    fontSize: "11px",
    color: "#9ca3af",
    cursor: "pointer",
    flexShrink: 0,
  },
  list: {
    listStyle: "none",
    margin: 0,
    padding: "4px 0",
    maxHeight: "240px",
    overflowY: "auto",
  },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "7px 12px",
    fontSize: "13px",
    color: "#374151",
    cursor: "pointer",
    backgroundColor: "transparent",
    transition: "background-color 0.1s",
  },
  itemActive: {
    backgroundColor: "#f0fdf4",
    color: "#15803d",
    fontWeight: 500,
  },
  checkmark: {
    color: "#16a34a",
    fontSize: "12px",
    flexShrink: 0,
  },
  stateItem: {
    padding: "12px",
    fontSize: "13px",
    color: "#9ca3af",
    textAlign: "center",
  },
  footer: {
    padding: "6px 12px",
    fontSize: "11px",
    color: "#9ca3af",
    borderTop: "1px solid #f3f4f6",
    textAlign: "right",
  },
};

export default SearchableDropdown;
