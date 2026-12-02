"use client";

import { useEffect, useRef, useState } from "react";
import { DICT, SECTIONS, SONG } from "@/lib/demo";
import { useSectionPlayer } from "@/hooks/useSectionPlayer";

const STEPS = [
  "Reading video details",
  "Finding Japanese lyrics",
  "Splitting into sections",
  "Translating to English",
];
const SPEEDS = [0.75, 1, 1.25];
const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function LyricsApp() {
  const [url, setUrl] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const [step, setStep] = useState(0);
  const [showRo, setShowRo] = useState(true);
  const [showEn, setShowEn] = useState(true);
  const [showSung, setShowSung] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const resultRef = useRef<HTMLDivElement>(null);
  const p = useSectionPlayer(SECTIONS);

  // Fake "AI is working" progress. Replace with a fetch to /api/lyrics.
  useEffect(() => {
    if (phase !== "loading") return;
    const id = setTimeout(() => {
      if (step < STEPS.length - 1) setStep((s) => s + 1);
      else setPhase("done");
    }, 700);
    return () => clearTimeout(id);
  }, [phase, step]);

  useEffect(() => {
    if (phase === "done")
      resultRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [phase]);

  // Keep the active section in view when it changes
  useEffect(() => {
    if (p.cur >= 0)
      document
        .getElementById(`s${p.cur}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [p.cur]);

  // Close the word sheet on outside click or Escape
  useEffect(() => {
    if (!selected) return;
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest(".sheet") && !t.closest(".w")) setSelected(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const start = () => {
    setStep(0);
    setPhase("loading");
  };

  const submit = () => {
    if (!/youtu\.?be/.test(url.trim())) return setInvalid(true);
    setInvalid(false);
    start();
  };

  const toggleSaved = (w: string) =>
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(w)) next.delete(w);
      else next.add(w);
      return next;
    });

  const sec = p.cur >= 0 ? SECTIONS[p.cur] : null;
  const shown = sec ? Math.min(p.pos, sec.duration) : 0;
  const entry = selected
    ? (DICT[selected] ?? {
        reading: "",
        pos: "word",
        meaning: "No dictionary entry yet",
      })
    : null;
  const cls = [
    "app",
    !showRo && "no-ro",
    !showEn && "no-en",
    !showSung && "no-sung",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls}>
      <main>
        <div className="brand">
          <span className="logo">歌</span> Utamaru
        </div>
        <h1>Learn Japanese through songs</h1>
        <p className="sub">
          Paste a YouTube link. We find the lyrics, split them into sections and
          translate them.
        </p>

        <section className="card">
          <div className="input-row">
            <input
              type="url"
              inputMode="url"
              autoComplete="off"
              value={url}
              placeholder={
                invalid
                  ? "Please paste a YouTube link"
                  : "https://youtube.com/watch?v=…"
              }
              style={invalid ? { borderColor: "var(--accent)" } : undefined}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
            />
            <button
              className="btn"
              disabled={phase === "loading"}
              onClick={submit}
            >
              Find lyrics
            </button>
          </div>
          <div className="hint">
            No link handy?{" "}
            <button
              onClick={() => {
                setUrl("https://youtu.be/demo");
                start();
              }}
            >
              Try a demo song
            </button>
          </div>
          {phase !== "idle" && (
            <ul className="steps">
              {STEPS.map((t, i) => (
                <li
                  key={t}
                  className={
                    phase === "done" || i < step
                      ? "done"
                      : i === step
                        ? "on"
                        : ""
                  }
                >
                  {t}
                </li>
              ))}
            </ul>
          )}
        </section>

        {phase === "done" && (
          <div ref={resultRef}>
            <div className="song">
              <div className="thumb">♪</div>
              <div>
                <h2>
                  {SONG.title}{" "}
                  <small style={{ fontWeight: 400 }}>· {SONG.subtitle}</small>
                </h2>
                <p>
                  {SONG.artist} · {SONG.length}
                </p>
                <span className="ai">
                  AI-matched lyrics · review before learning
                </span>
              </div>
            </div>

            <div className="toggles" role="group" aria-label="Display options">
              <button
                className="chip"
                aria-pressed={showRo}
                onClick={() => setShowRo(!showRo)}
              >
                Rōmaji
              </button>
              <button
                className="chip"
                aria-pressed={showEn}
                onClick={() => setShowEn(!showEn)}
              >
                Translation
              </button>
              <button
                className="chip"
                aria-pressed={showSung}
                onClick={() => setShowSung(!showSung)}
              >
                Sung colors
              </button>
              <button
                className="chip"
                aria-pressed={p.auto}
                onClick={() => p.setAuto(!p.auto)}
              >
                Auto-play next
              </button>
            </div>

            <p className="tip">
              👆 Tap any word for its meaning.{" "}
              <b style={{ color: "var(--sung)" }}>Colored</b> words have already
              been sung.
            </p>

            {SECTIONS.map((s, i) => {
              const active = i === p.cur;
              const f =
                i < p.cur
                  ? 1
                  : i > p.cur
                    ? -1
                    : Math.min(p.pos / s.duration, 1);
              const total = s.lines.reduce(
                (a, l) => a + l.tokens.join("").length,
                0,
              );
              let acc = 0;
              return (
                <article
                  key={s.name}
                  id={`s${i}`}
                  className={`card sec${active ? " active" : ""}`}
                >
                  <div className="sec-h">
                    <div className="tag">
                      {s.name}
                      <span className="time">
                        {fmt(s.start)}–{fmt(s.start + s.duration)}
                      </span>
                    </div>
                    <button
                      className="play"
                      aria-label={`Play ${s.name}`}
                      onClick={() => p.toggleSection(i)}
                    >
                      {active && p.playing ? "❚❚" : "▶"}
                    </button>
                  </div>
                  {s.lines.map((l, j) => {
                    const now =
                      active &&
                      j ===
                        Math.min(
                          s.lines.length - 1,
                          Math.floor(f * s.lines.length),
                        );
                    return (
                      <div key={l.jp} className={`line${now ? " now" : ""}`}>
                        <div className="jp" lang="ja">
                          {l.tokens.map((w, k) => {
                            const a = acc / total;
                            acc += w.length;
                            const b = acc / total;
                            const wc = [
                              "w",
                              f >= b - 1e-9 && "sung",
                              active && f >= a && f < b && "cur",
                              saved.has(w) && "saved",
                              selected === w && "sel",
                            ]
                              .filter(Boolean)
                              .join(" ");
                            return (
                              <span
                                key={k}
                                className={wc}
                                role="button"
                                tabIndex={0}
                                onClick={() => setSelected(w)}
                                onKeyDown={(e) =>
                                  e.key === "Enter" && setSelected(w)
                                }
                              >
                                {w}
                              </span>
                            );
                          })}
                        </div>
                        <div className="ro">{l.romaji}</div>
                        <div className="en">{l.en}</div>
                      </div>
                    );
                  })}
                </article>
              );
            })}
            <p className="note">
              Demo lyrics are original sample text. In the live site, the player
              is the embedded YouTube video.
            </p>
          </div>
        )}
      </main>

      {selected && entry && (
        <div className="sheet" role="dialog" aria-label="Word meaning">
          <div className="sheet-in">
            <button
              className="x"
              aria-label="Close"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>
            <div className="sw" lang="ja">
              {selected}
            </div>
            <div className="sr">{entry.reading}</div>
            <span className="pos">{entry.pos}</span>
            <p className="sm">{entry.meaning}</p>
            <button className="btn save" onClick={() => toggleSaved(selected)}>
              {saved.has(selected) ? "★ Saved" : "☆ Save word"}
            </button>
          </div>
        </div>
      )}

      {sec && (
        <div className="player">
          <div className="player-in">
            <div className="np">
              <b>{sec.name}</b>
              <span>
                {fmt(sec.start + shown)} / {fmt(sec.start + sec.duration)}
              </span>
            </div>
            <div
              className="bar"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                p.seek(((e.clientX - r.left) / r.width) * sec.duration);
              }}
            >
              <i style={{ width: `${(shown / sec.duration) * 100}%` }} />
            </div>
            <div className="ctrl">
              <button
                className="opt"
                aria-pressed={p.loop}
                onClick={() => p.setLoop(!p.loop)}
              >
                ↻ Loop
              </button>
              <button
                aria-label="Previous section"
                onClick={() => p.playSection(Math.max(0, p.cur - 1))}
              >
                ⏮
              </button>
              <button
                className="main"
                aria-label="Play or pause"
                onClick={p.toggle}
              >
                {p.playing ? "❚❚" : "▶"}
              </button>
              <button
                aria-label="Next section"
                onClick={() =>
                  p.playSection(Math.min(SECTIONS.length - 1, p.cur + 1))
                }
              >
                ⏭
              </button>
              <button
                className="opt"
                aria-label="Playback speed"
                onClick={() =>
                  p.setSpeed(
                    SPEEDS[(SPEEDS.indexOf(p.speed) + 1) % SPEEDS.length],
                  )
                }
              >
                {p.speed}×
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
