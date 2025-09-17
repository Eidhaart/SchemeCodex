"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./page.module.css";

const MARINE_BASE = "/Marine.png";
const MARINE_ACCENT = "/Pauldrons.png";
const MARINE_LENS = "/Lenses.png";

export default function Home() {
  const [baseColor, setBaseColor] = useState("#3498db");
  const [accentColor, setAccentColor] = useState("#ffd24a");
  const [lensColor, setLensColor] = useState("#ff3b3b");

  const width = 800,
    height = 1120;

  const vars = {
    "--base": baseColor,
    "--accent": accentColor,
    "--lens": lensColor,
  };

  return (
    <div className={styles.page}>
      <h1>Scheme Codex</h1>

      <div className={styles.frame} style={{ width, height, ...vars }}>
        {/* GROUP 1: Base */}
        <div className={styles.group} style={{ zIndex: 1 }}>
          <Image
            src={MARINE_BASE}
            alt="Marine base"
            width={width}
            height={height}
            priority
            draggable={false}
            className={styles.img}
          />
          <div
            className={`${styles.tint} ${styles.multiply}`}
            style={{
              backgroundColor: "var(--base)",
              WebkitMaskImage: `url(${MARINE_BASE})`,
              maskImage: `url(${MARINE_BASE})`,
            }}
          />
        </div>

        {/* GROUP 2: Pauldrons */}
        <div className={styles.group} style={{ zIndex: 2 }}>
          <Image
            src={MARINE_ACCENT}
            alt="Pauldrons"
            width={width}
            height={height}
            draggable={false}
            className={styles.img}
          />
          <div
            className={`${styles.tint} ${styles.multiply}`}
            style={{
              backgroundColor: "var(--accent)",
              WebkitMaskImage: `url(${MARINE_ACCENT})`,
              maskImage: `url(${MARINE_ACCENT})`,
            }}
          />
        </div>

        {/* GROUP 3: Lenses */}
        <div className={styles.group} style={{ zIndex: 3 }}>
          <Image
            src={MARINE_LENS}
            alt="Lenses"
            width={width}
            height={height}
            draggable={false}
            className={styles.img}
          />
          <div
            className={`${styles.tint} ${styles.screen}`} /* screen looks good for glow; swap to multiply if you prefer */
            style={{
              backgroundColor: "var(--lens)",
              WebkitMaskImage: `url(${MARINE_LENS})`,
              maskImage: `url(${MARINE_LENS})`,
            }}
          />
        </div>
      </div>

      <div className={styles.controls}>
        <label>
          Base:&nbsp;
          <input
            type="color"
            value={baseColor}
            onChange={(e) => setBaseColor(e.target.value)}
          />
        </label>
        <label>
          Pauldrons:&nbsp;
          <input
            type="color"
            value={accentColor}
            onChange={(e) => setAccentColor(e.target.value)}
          />
        </label>
        <label>
          Lenses:&nbsp;
          <input
            type="color"
            value={lensColor}
            onChange={(e) => setLensColor(e.target.value)}
          />
        </label>
      </div>
    </div>
  );
}
