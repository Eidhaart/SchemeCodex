"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./PaintModal.module.css";

import PAINTS from "../paints.js";

export default function PaintModal({
  isOpen,
  onClose,
  onSelect,
  initialManufacturer = "All",
}) {
  const dialogRef = useRef(null);
  const [manufacturer, setManufacturer] = useState(initialManufacturer);

  // Close on ESC
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  // Outside click
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen, onClose]);

  const manufacturers = useMemo(() => ["All", ...Object.keys(PAINTS)], []);
  const items = useMemo(() => {
    if (manufacturer === "All") return Object.values(PAINTS).flat();
    return PAINTS[manufacturer] || [];
  }, [manufacturer]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} aria-hidden={!isOpen}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label="Choose a paint color"
        ref={dialogRef}
      >
        <button className={styles.close} onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className={styles.header}>
          <select
            className={styles.select}
            value={manufacturer}
            onChange={(e) => setManufacturer(e.target.value)}
            aria-label="Manufacturer"
          >
            {manufacturers.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.grid}>
          {items.map((p) => (
            <button
              key={`${p.manufacturer}-${p.name}`}
              className={styles.tile}
              onClick={() => {
                onSelect(p);
                onClose();
              }}
              title={`${p.name} • ${p.manufacturer} • ${p.hex}`}
            >
              <div
                className={styles.swatch}
                style={{ "--color": p.hex }}
                aria-hidden
              />
              <div className={styles.label}>
                <div className={styles.name}>{p.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
