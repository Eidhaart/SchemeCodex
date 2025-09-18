"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./page.module.css";
import PaintModal from "./components/PaintModal";

const MARINE_BASE = "/Marine.png";
const MARINE_ACCENT = "/Pauldrons.png";
const MARINE_LENS = "/Lenses.png";

export default function Home() {
  const [baseColor, setBaseColor] = useState("#3498db");
  const [accentColor, setAccentColor] = useState("#ffd24a");
  const [lensColor, setLensColor] = useState("#ff3b3b");
  const [show, setShow] = useState(false);
  const [picked, setPicked] = useState(null);
  const [colorType, setColorType] = useState("base"); // "base", "accent", or "lens"

  const vars = {
    "--base": baseColor,
    "--accent": accentColor,
    "--lens": lensColor,
  };

  return (
    <div className={styles.page}>
      <h1>Scheme Codex</h1>

      <PaintModal
        isOpen={show}
        onClose={() => setShow(false)}
        onSelect={(p) => {
          setPicked(p);
          if (colorType === "base") {
            setBaseColor(p.hex);
          } else if (colorType === "accent") {
            setAccentColor(p.hex);
          } else if (colorType === "lens") {
            setLensColor(p.hex);
          }
          setShow(false);
        }}
      />

      <div className={styles.frame} style={{ ...vars }}>
        {/* GROUP 1: Base */}
        <div className={styles.group} style={{ zIndex: 1 }}>
          <Image
            src={MARINE_BASE}
            alt="Marine base"
            fill
            priority
            sizes="20vw"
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
            fill
            priority
            sizes="20vw"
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
            fill
            priority
            sizes="20vw"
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
        <div className={styles.baseArmor}>
          <label>
            Base:&nbsp;
            <div>
              {" "}
              <button
                onClick={() => {
                  setShow(true);
                  setColorType("base");
                }}
              >
                Pick a color
              </button>
            </div>
          </label>

          <label>
            Pauldrons:&nbsp;
            <div>
              {" "}
              <button
                onClick={() => {
                  setShow(true);
                  setColorType("accent");
                }}
              >
                Pick a color
              </button>
            </div>
          </label>
          <label>
            Lenses:&nbsp;
            <div>
              {" "}
              <button
                onClick={() => {
                  setShow(true);
                  setColorType("lens");
                }}
              >
                Pick a color
              </button>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}
