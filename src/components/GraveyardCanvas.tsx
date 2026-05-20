"use client";

import { useState, useRef } from "react";

interface TombstoneData {
  id: number;
  name: string;
  born: string;
  died: string;
  cause: string;
  epitaph: string;
}

// ── Template banks ────────────────────────────────────────────────────────────

const CAUSES = [
  "Sponsor departed for a senior role elsewhere.",
  "Three stakeholders, two roadmaps, one timeline, zero agreement.",
  "Scope expanded until forward motion became geometrically impossible.",
  "A reorg arrived before the first sprint review.",
  "The vendor sunset the integration it was built on.",
  "Budget was reallocated to a higher-priority initiative.",
  "The champion left. The replacement had different priorities.",
  "Two teams were asked to share ownership. Neither did.",
  "The proof of concept was approved. The full build never was.",
  "Technical debt from the legacy system proved insurmountable.",
  "The business case was approved the same week the market shifted.",
  "It required buy-in from six teams. Five said yes.",
  "The data it needed never arrived in a usable format.",
  "Leadership changed. So did the strategy.",
  "The pilot launched. The scale-up was always next quarter.",
];

const EPITAPHS = [
  "It worked great in the sandbox.",
  "It had beautiful wireframes.",
  "The demo went well.",
  "Everyone agreed it was a great idea.",
  "The requirements were almost finalized.",
  "Phase two was going to fix everything.",
  "The ROI was definitely there.",
  "We still have the Confluence page.",
  "The kickoff was excellent.",
  "At least we learned a lot.",
  "It's still running in production, technically.",
  "The pilot results were promising.",
  "We just needed a little more time.",
  "Someone said they'd circle back.",
  "The steering committee loved the deck.",
];

// ── Deterministic hash so same inputs → same tombstone ────────────────────────

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function generateTombstone(
  name: string,
  description: string
): Omit<TombstoneData, "id"> {
  const seed = hashStr(name + description);
  const bornYear = 2015 + (seed % 9);               // 2015–2023
  const diedYear = Math.min(bornYear + (seed % 3), 2024); // 0–2 yrs later
  const cause = CAUSES[(seed >> 4) % CAUSES.length];
  const epitaph = EPITAPHS[(seed >> 8) % EPITAPHS.length];
  return {
    name,
    born: String(bornYear),
    died: String(diedYear),
    cause,
    epitaph,
  };
}

// ── Seed stones ───────────────────────────────────────────────────────────────

const SEEDS: Omit<TombstoneData, "id">[] = [
  {
    name: "The AI-Powered Inventory Dashboard",
    born: "2022",
    died: "2022",
    cause: "Sponsor left for a role at corporate.",
    epitaph: "It worked great in the sandbox.",
  },
  {
    name: "Project Unified Data Lake",
    born: "2019",
    died: "2021",
    cause: "Three teams, three schemas, zero consensus.",
    epitaph: "The data was always there. We just couldn't agree on what it meant.",
  },
  {
    name: "The Customer 360 Portal",
    born: "2020",
    died: "2021",
    cause: "Sales wanted one thing. Marketing wanted another. Engineering wanted to go home.",
    epitaph: "It had beautiful wireframes.",
  },
];

// ── Tombstone card ────────────────────────────────────────────────────────────

function Tombstone({
  stone,
  onRemove,
}: {
  stone: TombstoneData;
  onRemove: (id: number) => void;
}) {
  return (
    <div
      className="group"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "0 14px 0",
        animation: "dropIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        position: "relative",
      }}
    >
      {/* Remove button */}
      <button
        onClick={() => onRemove(stone.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{
          position: "absolute",
          top: "-10px",
          right: "-4px",
          zIndex: 10,
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          background: "#2a2825",
          border: "1px solid #5c5750",
          color: "#8a8278",
          fontSize: "13px",
          lineHeight: 1,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
        }}
        title="Remove"
        aria-label={`Remove ${stone.name}`}
      >
        ×
      </button>

      {/* Stone body */}
      <div
        style={{
          width: "172px",
          minHeight: "230px",
          borderRadius: "50% 50% 4px 4px / 30% 30% 4px 4px",
          background:
            "linear-gradient(175deg, #3d3a35 0%, #2d2b27 55%, #1e1c18 100%)",
          position: "relative",
          padding: "28px 18px 22px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          overflow: "hidden",
          boxShadow:
            "inset 0 -6px 12px rgba(0,0,0,0.45), inset 2px 0 6px rgba(0,0,0,0.2), 2px 6px 16px rgba(0,0,0,0.6)",
        }}
      >
        {/* Weathering texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,255,255,0.012) 20px, rgba(255,255,255,0.012) 21px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "repeating-linear-gradient(90deg, transparent, transparent 38px, rgba(0,0,0,0.06) 38px, rgba(0,0,0,0.06) 39px)",
            pointerEvents: "none",
          }}
        />
        {/* Moss tint */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "40px",
            background:
              "linear-gradient(0deg, rgba(35, 52, 24, 0.38) 0%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Content */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              fontFamily: "'Special Elite', serif",
              fontSize: "10px",
              color: "#8a8278",
              letterSpacing: "4px",
              marginBottom: "10px",
              opacity: 0.9,
            }}
          >
            R·I·P
          </div>
          <div
            style={{
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontSize: "13px",
              fontWeight: 400,
              color: "#c9c0b0",
              lineHeight: 1.35,
              marginBottom: "7px",
            }}
          >
            {stone.name}
          </div>
          <div
            style={{
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontSize: "11px",
              color: "#8a8278",
              marginBottom: "10px",
              letterSpacing: "0.5px",
            }}
          >
            {stone.born} – {stone.died}
          </div>
          <div
            style={{
              width: "44px",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, #5c5750, transparent)",
              margin: "0 auto 10px",
            }}
          />
          <div
            style={{
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontStyle: "italic",
              fontSize: "11.5px",
              color: "#a89f90",
              lineHeight: 1.45,
              marginBottom: "10px",
            }}
          >
            {stone.cause}
          </div>
          <div
            style={{
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontSize: "10.5px",
              color: "#7a7268",
              fontStyle: "italic",
              lineHeight: 1.4,
            }}
          >
            &ldquo;{stone.epitaph}&rdquo;
          </div>
        </div>
      </div>

      {/* Flat base */}
      <div
        style={{
          width: "204px",
          height: "18px",
          background: "linear-gradient(0deg, #161410, #2a2825)",
          borderRadius: "2px 2px 3px 3px",
          boxShadow: "1px 3px 8px rgba(0,0,0,0.6)",
        }}
      />
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function GraveyardCanvas() {
  const [tombstones, setTombstones] = useState<TombstoneData[]>(() =>
    SEEDS.slice(0, 3).map((s, i) => ({ ...s, id: i + 1 }))
  );
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const nextId = useRef(100);
  const nameRef = useRef<HTMLInputElement>(null);

  function engrave() {
    const name = projectName.trim();
    if (!name) {
      nameRef.current?.focus();
      return;
    }
    const stone = generateTombstone(name, description.trim());
    setTombstones((prev) => [...prev, { ...stone, id: nextId.current++ }]);
    setProjectName("");
    setDescription("");
    nameRef.current?.focus();
  }

  function handleNameKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") engrave();
  }

  function handleDescKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      engrave();
    }
  }

  function removeTombstone(id: number) {
    setTombstones((prev) => prev.filter((s) => s.id !== id));
  }

  function addSeed() {
    const seed = SEEDS[nextId.current % SEEDS.length];
    setTombstones((prev) => [...prev, { ...seed, id: nextId.current++ }]);
  }

  function clearAll() {
    setTombstones([]);
  }

  const showClosing = tombstones.length >= 5;

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#1e1c18",
    border: "1px solid #3d3a35",
    borderRadius: "4px",
    color: "#c9c0b0",
    fontFamily: "'Crimson Pro', Georgia, serif",
    fontSize: "15px",
    lineHeight: 1.5,
    padding: "10px 14px",
    outline: "none",
    boxSizing: "border-box",
    caretColor: "#b8924a",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--soil)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <header style={{ textAlign: "center", padding: "48px 24px 28px" }}>
        <div
          style={{
            fontFamily: "'Special Elite', serif",
            fontSize: "11px",
            letterSpacing: "5px",
            color: "#8a8278",
            textTransform: "uppercase",
            marginBottom: "14px",
          }}
        >
          A Meeting Icebreaker
        </div>
        <h1
          style={{
            fontFamily: "'UnifrakturMaguntia', cursive",
            fontSize: "clamp(38px, 7vw, 68px)",
            color: "#c9c0b0",
            fontWeight: 400,
            lineHeight: 1.1,
            margin: "0 0 14px",
            letterSpacing: "1px",
          }}
        >
          The Project Graveyard
        </h1>
        <p
          style={{
            fontFamily: "'Crimson Pro', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(14px, 2.2vw, 18px)",
            color: "#8a8278",
            fontWeight: 300,
            margin: "0 auto 24px",
            maxWidth: "520px",
            lineHeight: 1.5,
          }}
        >
          In memoriam — tools, dashboards, and initiatives we have loved and lost
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            maxWidth: "400px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              flex: 1,
              height: "1px",
              background: "linear-gradient(90deg, transparent, #5c5750)",
            }}
          />
          <span style={{ color: "#5c5750", fontSize: "14px", letterSpacing: "6px" }}>
            ✦ ✦ ✦
          </span>
          <div
            style={{
              flex: 1,
              height: "1px",
              background: "linear-gradient(90deg, #5c5750, transparent)",
            }}
          />
        </div>
      </header>

      {/* Input area */}
      <section
        style={{
          maxWidth: "680px",
          width: "100%",
          margin: "0 auto",
          padding: "0 24px 36px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {/* Project name */}
        <div>
          <label
            style={{
              display: "block",
              fontFamily: "'Special Elite', serif",
              fontSize: "10px",
              letterSpacing: "3px",
              color: "#5c5750",
              textTransform: "uppercase",
              marginBottom: "5px",
            }}
          >
            Project Name
          </label>
          <input
            ref={nameRef}
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            onKeyDown={handleNameKey}
            placeholder="e.g. The Customer 360 Portal"
            style={inputStyle}
          />
        </div>

        {/* Description */}
        <div>
          <label
            style={{
              display: "block",
              fontFamily: "'Special Elite', serif",
              fontSize: "10px",
              letterSpacing: "3px",
              color: "#5c5750",
              textTransform: "uppercase",
              marginBottom: "5px",
            }}
          >
            Description{" "}
            <span style={{ color: "#3d3a35", letterSpacing: "1px", textTransform: "none" }}>
              — optional, shapes the epitaph
            </span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onKeyDown={handleDescKey}
            placeholder="e.g. A reporting portal three teams were supposed to share, but couldn't agree on the schema…"
            rows={3}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={engrave}
            disabled={!projectName.trim()}
            style={{
              fontFamily: "'Special Elite', serif",
              fontSize: "12px",
              letterSpacing: "2px",
              background: !projectName.trim() ? "#2a2825" : "#3d3a35",
              color: !projectName.trim() ? "#5c5750" : "#c9c0b0",
              border: `1px solid ${!projectName.trim() ? "#2a2825" : "#5c5750"}`,
              borderRadius: "3px",
              padding: "10px 22px",
              cursor: !projectName.trim() ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              textTransform: "uppercase",
            }}
          >
            Engrave It
          </button>

          <button
            onClick={addSeed}
            style={{
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontStyle: "italic",
              fontSize: "14px",
              background: "transparent",
              color: "#8a8278",
              border: "1px solid #3d3a35",
              borderRadius: "3px",
              padding: "10px 16px",
              cursor: "pointer",
            }}
          >
            Add a seed tombstone
          </button>

          <button
            onClick={clearAll}
            style={{
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontStyle: "italic",
              fontSize: "14px",
              background: "transparent",
              color: "#5c5750",
              border: "1px solid #2a2825",
              borderRadius: "3px",
              padding: "10px 16px",
              cursor: "pointer",
            }}
          >
            Clear the grounds
          </button>
        </div>
      </section>

      {/* Tombstone grid */}
      <section
        style={{
          flex: 1,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "flex-end",
          padding: "20px 32px 0",
          gap: "8px 0",
          minHeight: "300px",
        }}
      >
        {tombstones.map((stone) => (
          <Tombstone key={stone.id} stone={stone} onRemove={removeTombstone} />
        ))}

        {tombstones.length === 0 && (
          <div
            style={{
              alignSelf: "center",
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontStyle: "italic",
              fontSize: "16px",
              color: "#3d3a35",
              textAlign: "center",
              padding: "60px 0",
            }}
          >
            The grounds are clear. Name a fallen project to begin.
          </div>
        )}
      </section>

      {/* Ground bar */}
      <div style={{ width: "100%", marginTop: "28px", position: "relative" }}>
        <svg
          viewBox="0 0 1200 24"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: "24px" }}
        >
          <path
            d="M0,18 C60,8 100,22 160,14 C220,6 270,20 340,16 C410,12 460,22 520,14 C580,6 640,20 700,15 C760,10 820,22 880,16 C940,10 1000,20 1060,14 C1120,8 1160,18 1200,12 L1200,24 L0,24 Z"
            fill="#1a1713"
          />
        </svg>
        <div
          style={{
            background: "linear-gradient(180deg, #1a1713 0%, #141210 100%)",
            padding: "20px 32px 36px",
            textAlign: "center",
          }}
        >
          {showClosing && (
            <p
              style={{
                fontFamily: "'Crimson Pro', Georgia, serif",
                fontStyle: "italic",
                fontSize: "clamp(14px, 2vw, 17px)",
                color: "#5c5750",
                maxWidth: "480px",
                margin: "0 auto",
                lineHeight: 1.6,
                animation: "fadeIn 1.2s ease both",
              }}
            >
              That&rsquo;s the plot we&rsquo;re working next to today. Let&rsquo;s try not to end up here.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
