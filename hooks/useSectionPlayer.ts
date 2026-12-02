"use client";

import { useEffect, useState } from "react";
import type { Section } from "@/lib/types";

// Simulated player. To go live, replace the interval with YouTube IFrame API calls:
// playSection -> player.seekTo(section.start); pos <- player.getCurrentTime() - section.start
export function useSectionPlayer(sections: Section[]) {
  const [cur, setCur] = useState(-1);
  const [pos, setPos] = useState(0); // seconds into the current section
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const [auto, setAuto] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Clock
  useEffect(() => {
    if (!playing || cur < 0) return;
    const id = setInterval(() => setPos((p) => p + 0.1 * speed), 100);
    return () => clearInterval(id);
  }, [playing, cur, speed]);

  // Section end: loop, auto-advance, or stop
  useEffect(() => {
    if (!playing || cur < 0) return;
    const d = sections[cur].duration;
    if (pos < d) return;
    if (loop) setPos(0);
    else if (auto && cur < sections.length - 1) {
      setCur(cur + 1);
      setPos(0);
    } else {
      setPlaying(false);
      setPos(d);
    }
  }, [pos, playing, cur, loop, auto, sections]);

  const playSection = (i: number) => {
    setCur(i);
    setPos(0);
    setPlaying(true);
  };

  const toggle = () => {
    if (cur < 0) return playSection(0);
    if (!playing && pos >= sections[cur].duration) setPos(0);
    setPlaying((p) => !p);
  };

  const toggleSection = (i: number) => (i === cur ? toggle() : playSection(i));

  const seek = (seconds: number) => {
    if (cur < 0) return;
    setPos(Math.max(0, Math.min(seconds, sections[cur].duration)));
  };

  return {
    cur,
    pos,
    playing,
    loop,
    auto,
    speed,
    setLoop,
    setAuto,
    setSpeed,
    playSection,
    toggle,
    toggleSection,
    seek,
  };
}
