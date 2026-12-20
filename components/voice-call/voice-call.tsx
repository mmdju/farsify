"use client";

import { useEffect, useRef, useState } from "react";
import { GradientAvatar } from "@outpacelabs/avatars";
import { Ellipsis, Mic, MicOff } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import "./voice-call.css";

export interface VoiceCallParticipant {
  name: string;
  hue?: number;
}

export interface VoiceCallProps {
  title?: string;
  participants?: VoiceCallParticipant[];
  youName?: string;
  joinLabel?: string;
  leaveLabel?: string;
  width?: number;
  radius?: number;
  speakerIntervalMs?: number;
  defaultJoined?: boolean;
  showMoreButton?: boolean;
  onJoinedChange?: (joined: boolean) => void;
  onMutedChange?: (muted: boolean) => void;
  onMoreClick?: () => void;
  className?: string;
}

function family(hue: number): string[] {
  return [hsl(hue, 88, 64), hsl(hue + 34, 84, 58), hsl(hue - 20, 90, 68)];
}

function hsl(h: number, s: number, l: number): string {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n: number) => {
    const k = (n + ((h % 360) + 360) / 30) % 12;
    const v = l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(255 * v)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

const DEFAULT_PARTICIPANTS: VoiceCallParticipant[] = [
  { name: "آیدا", hue: 268 },
  { name: "رضا", hue: 168 },
];
const YOU_HUE = 22;
const HUES = [268, 168, 28, 322, 200, 88];

export function VoiceCall({
  title = "ویس کال",
  participants = DEFAULT_PARTICIPANTS,
  youName = "تو",
  joinLabel = "بیا توی ویس کال",
  leaveLabel = "بیا بیرون",
  width = 340,
  radius = 24,
  speakerIntervalMs = 1700,
  defaultJoined = false,
  showMoreButton = true,
  onJoinedChange,
  onMutedChange,
  onMoreClick,
  className,
}: VoiceCallProps) {
  const [joined, setJoined] = useState(defaultJoined);
  const [talking, setTalking] = useState(0);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const reduceMotion = useReducedMotion();
  const count = participants.length;
  const people = joined
    ? [...participants, { name: youName, hue: YOU_HUE }]
    : participants;
  const cardWidth = Number.isFinite(width) ? Math.max(240, width) : 340;
  const cornerRadius = Number.isFinite(radius) ? Math.max(0, radius) : 24;

  useEffect(() => {
    if (!joined) {
      setTalking(0);
      setMuted(false);
      return;
    }
    const id = window.setInterval(
      () =>
        setTalking((t) => {
          let n = (t + 1 + Math.floor(Math.random() * 2)) % (count + 1);
          if (mutedRef.current && n === count) n = 0;
          return n;
        }),
      Math.max(300, speakerIntervalMs),
    );
    return () => window.clearInterval(id);
  }, [joined, count, speakerIntervalMs]);

  useEffect(() => {
    if (muted && talking === count) setTalking(0);
  }, [muted, talking, count]);

  useEffect(() => {
    if (talking > count) setTalking(0);
  }, [talking, count]);

  return (
    <div
      className={className ? `hdl ${className}` : "hdl"}
      data-live={joined || undefined}
      style={{ maxWidth: cardWidth, borderRadius: cornerRadius }}
    >
      <div className="hdl-head">
        <span className="hdl-title">{title}</span>
      </div>
      <div className="hdl-room">
        <AnimatePresence initial={false} mode="popLayout">
          {people.map((p, i) => {
            const isYou = joined && i === count;
            return (
              <motion.div
                key={p.name}
                layout
                layoutDependency={joined}
                className="hdl-person"
                data-talking={(joined && talking === i) || undefined}
                data-muted={(isYou && muted) || undefined}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  reduceMotion
                    ? { opacity: 0, transition: { duration: 0 } }
                    : {
                        opacity: 0,
                        scale: 0.4,
                        transition: { duration: 0.16 },
                      }
                }
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 500, damping: 18 }
                }
              >
                <span className="hdl-orb">
                  <GradientAvatar
                    seed={p.name}
                    size={64}
                    radius={0}
                    colors={family(p.hue ?? HUES[i % HUES.length])}
                  />
                  <span className="hdl-wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </span>
                <span className="hdl-name">{p.name}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <div className="hdl-keys">
        {joined && (
          <button
            type="button"
            className="hdl-go hdl-mute"
            data-muted={muted || undefined}
            aria-pressed={muted}
            aria-label={muted ? "صدا رو روشن کن" : "صدا رو قطع کن"}
            title={muted ? "صدا رو روشن کن" : "صدا رو قطع کن"}
            onClick={() => {
              const next = !muted;
              setMuted(next);
              onMutedChange?.(next);
            }}
          >
            <span key={muted ? "u" : "m"}>
              {muted ? (
                <MicOff size={20} strokeWidth={2.5} aria-hidden="true" />
              ) : (
                <Mic size={20} strokeWidth={2.5} aria-hidden="true" />
              )}
            </span>
          </button>
        )}
        {joined && showMoreButton && (
          <button
            type="button"
            className="hdl-go hdl-more"
            aria-label="گزینه‌های بیشتر"
            title="گزینه‌های بیشتر"
            onClick={onMoreClick}
          >
            <span>
              <Ellipsis size={22} strokeWidth={2.5} aria-hidden="true" />
            </span>
          </button>
        )}
        <button
          type="button"
          className="hdl-go"
          data-in={joined || undefined}
          aria-pressed={joined}
          onClick={() => {
            const next = !joined;
            setJoined(next);
            if (!next && muted) {
              setMuted(false);
              onMutedChange?.(false);
            }
            onJoinedChange?.(next);
          }}
        >
          <span key={joined ? "l" : "j"}>
            {joined ? leaveLabel : joinLabel}
          </span>
        </button>
      </div>
    </div>
  );
}
