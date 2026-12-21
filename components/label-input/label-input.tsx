"use client";

import {
  Fragment,
  type CSSProperties,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Eye, EyeOff } from "lucide-react";

import "./label-input.css";

export type LabelInputType = "text" | "email" | "password";

export type LabelInputProps = {
  type?: LabelInputType;
  label?: string;
  name?: string;
  id?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onRevealChange?: (shown: boolean) => void;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  autoComplete?: string;
  corner?: number;
  width?: number;
  showcase?: boolean;
  showPasswordLabel?: string;
  hidePasswordLabel?: string;
  className?: string;
};

const DEFAULT_LABELS: Record<LabelInputType, string> = {
  text: "متن",
  email: "ایمیل",
  password: "رمز عبور",
};
const H = 52;
const S = 0.78;
const IN = 0.75;
const DEFAULT_CORNER = 20;
const DEFAULT_WIDTH = 280;
const MIN_WIDTH = 200;
const MAX_WIDTH = 480;

const clamp = (v: number, a: number, b: number) =>
  Math.min(b, Math.max(a, v));

export function LabelInput({
  type = "email",
  label: labelProp,
  name,
  id,
  value,
  defaultValue = "",
  onChange,
  onFocus,
  onBlur,
  onRevealChange,
  required = false,
  disabled = false,
  readOnly = false,
  autoComplete = "off",
  corner = DEFAULT_CORNER,
  width = DEFAULT_WIDTH,
  showcase = false,
  showPasswordLabel = "نمایش رمز عبور",
  hidePasswordLabel = "پنهان‌کردن رمز عبور",
  className,
}: LabelInputProps = {}) {
  const resolvedType: LabelInputType =
    type === "password" || type === "text" ? type : "email";
  const label = labelProp ?? DEFAULT_LABELS[resolvedType];
  const secret = resolvedType === "password";
  const r = clamp(Number.isFinite(corner) ? corner : DEFAULT_CORNER, 0, H / 2);
  const boxW = clamp(
    Number.isFinite(width) ? width : DEFAULT_WIDTH,
    MIN_WIDTH,
    MAX_WIDTH,
  );
  const quiet =
    showcase &&
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  const inputId = id ?? `lbi-${useId().replace(/:/g, "")}`;
  const [focus, setFocus] = useState(false);
  const [inner, setInner] = useState(defaultValue);
  const [show, setShow] = useState(false);
  const [flip, setFlip] = useState(0);
  const input = useRef<HTMLInputElement | null>(null);
  const lab = useRef<HTMLLabelElement | null>(null);
  const [lw, setLw] = useState(40);
  const current = value !== undefined ? value : inner;

  useLayoutEffect(() => {
    if (lab.current) setLw(lab.current.offsetWidth);
  }, [label]);

  useEffect(() => {
    const el = lab.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => setLw(el.offsetWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [label]);

  const prevType = useRef(resolvedType);
  useEffect(() => {
    if (prevType.current === resolvedType) return;
    prevType.current = resolvedType;
    if (value === undefined) setInner("");
    setShow(false);
  }, [resolvedType, value]);

  useEffect(() => {
    if (disabled) setFocus(false);
  }, [disabled]);

  const up = focus || current.length > 0;

  const lx = Math.max(14, r + 4);
  const x0 = Math.max(r * 0.6, lx - 5);
  const maxX1 = Math.max(x0 + 1, boxW - Math.max(r, 14) - 5);
  const x1 = Math.min(lx + lw * S + 5, maxX1);
  const a = Math.max(0, r - IN);
  const R = boxW - IN;
  const B = H - IN;
  const mid = boxW / 2;
  const rounded = r > IN;
  const nm = (x0 + x1) / 2;
  const gapL = `M${nm},${IN} L${x0},${IN}`;
  const gapR = `M${nm},${IN} L${x1},${IN}`;
  const right = rounded
    ? `M${x1},${IN} L${boxW - r},${IN} A${a},${a} 0 0 1 ${R},${r} L${R},${H - r} A${a},${a} 0 0 1 ${boxW - r},${B} L${mid},${B}`
    : `M${x1},${IN} L${R},${IN} L${R},${B} L${mid},${B}`;
  const left = rounded
    ? `M${x0},${IN} L${r},${IN} A${a},${a} 0 0 0 ${IN},${r} L${IN},${H - r} A${a},${a} 0 0 0 ${r},${B} L${mid},${B}`
    : `M${x0},${IN} L${IN},${IN} L${IN},${B} L${mid},${B}`;

  const isPersian = /[\u0600-\u06FF]/.test(label);
  const parts = isPersian
    ? label.split(/\s+/).filter(Boolean)
    : Array.from(label);

  const change = (next: string) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  const reveal = () => {
    if (disabled) return;
    const next = !show;
    setShow(next);
    setFlip((f) => f + 1);
    onRevealChange?.(next);
  };

  const inputType = showcase
    ? "text"
    : secret && !show
      ? "password"
      : secret
        ? "text"
        : resolvedType;

  return (
    <div
      className={className ? `lbi ${className}` : "lbi"}
      dir="rtl"
      data-up={up}
      data-focus={focus}
      data-filled={current.length > 0}
      data-disabled={disabled || undefined}
    >
      <div
        className="lbi-box"
        style={
          {
            width: boxW,
            height: H,
            borderRadius: r,
            "--lbi-x": `${lx}px`,
          } as CSSProperties
        }
      >
        <svg
          className="lbi-ring"
          width={boxW}
          height={H}
          viewBox={`0 0 ${boxW} ${H}`}
          aria-hidden="true"
        >
          <path d={right} />
          <path d={left} />
          <path className="lbi-gap" d={gapL} pathLength={1} />
          <path className="lbi-gap" d={gapR} pathLength={1} />
        </svg>

        <label className="lbi-label" htmlFor={inputId} ref={lab}>
          {parts.map((part, i) => (
            <Fragment key={i}>
              {isPersian && i > 0 ? " " : null}
              <span style={{ "--i": i } as CSSProperties}>{part}</span>
            </Fragment>
          ))}
        </label>

        <input
          ref={input}
          id={inputId}
          className="lbi-field"
          data-flip={flip % 2}
          type={inputType}
          name={showcase ? "search-preview" : name}
          data-1p-ignore={showcase || undefined}
          data-lpignore={showcase ? "true" : undefined}
          data-bwignore={showcase || undefined}
          data-form-type={showcase ? "other" : undefined}
          autoCorrect="off"
          autoCapitalize="off"
          autoComplete={showcase ? "off" : autoComplete}
          value={current}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          onChange={(e) => change(e.target.value)}
          onFocus={() => {
            setFocus(true);
            onFocus?.();
          }}
          onBlur={() => {
            setFocus(false);
            onBlur?.();
          }}
          spellCheck={false}
          inputMode={quiet ? "none" : undefined}
          style={
            {
              paddingInlineEnd: secret ? 48 : lx,
              ...(showcase && secret && !show
                ? { WebkitTextSecurity: "disc" }
                : {}),
            } as CSSProperties
          }
        />

        {secret && (
          <button
            className="lbi-eye"
            type="button"
            data-show={show}
            disabled={disabled}
            onPointerDown={(e) => {
              if (!disabled) e.preventDefault();
            }}
            onClick={reveal}
            aria-label={show ? hidePasswordLabel : showPasswordLabel}
          >
            <Eye size={16} strokeWidth={2} aria-hidden="true" />
            <EyeOff size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
