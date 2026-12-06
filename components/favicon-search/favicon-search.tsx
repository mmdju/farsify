"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Globe, Search, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function extractDomain(input: string): string | null {
  if (!input.trim()) return null;
  try {
    const raw = input.includes("://") ? input : `https://${input}`;
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./, "");
    if (host.includes(".") && host.split(".").every(Boolean)) return host;
    return null;
  } catch {
    const cleaned = input.trim().replace(/^www\./, "");
    if (cleaned.includes(".") && cleaned.split(".").every(Boolean)) {
      return cleaned;
    }
    return null;
  }
}

function getFaviconUrl(domain: string, size = 64): string {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=${size}`;
}

function getFaviconCandidates(domain: string, size: number): string[] {
  return [
    getFaviconUrl(domain, size),
    `https://icons.duckduckgo.com/ip3/${encodeURIComponent(domain)}.ico`,
    `https://${domain}/favicon.ico`,
  ];
}

const SIZES = {
  sm: { height: 38, pad: 36, text: 13, icon: 16 },
  md: { height: 46, pad: 42, text: 14, icon: 18 },
  lg: { height: 54, pad: 48, text: 15, icon: 20 },
} as const;

export interface FaviconSearchProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string, domain: string | null) => void;
  onDomainChange?: (domain: string | null) => void;
  faviconSrc?: (domain: string, size: number) => string;
  placeholder?: string;
  ariaLabel?: string;
  clearable?: boolean;
  faviconSize?: 16 | 32 | 64 | 128;
  debounce?: number;
  size?: "sm" | "md" | "lg";
  corner?: number;
  surfaceColor?: string;
  textColor?: string;
  borderColor?: string;
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
  autoPreview?: boolean;
}

export const FaviconSearch = React.forwardRef<
  HTMLInputElement,
  FaviconSearchProps
>(function FaviconSearch(
  {
    value: controlledValue,
    defaultValue = "",
    onChange,
    onSearch,
    onDomainChange,
    faviconSrc,
    placeholder = "آدرس سایت رو بنویس…",
    ariaLabel = "جست‌وجوی آدرس سایت",
    clearable = true,
    faviconSize = 64,
    debounce = 350,
    size = "md",
    corner = 12,
    surfaceColor,
    textColor,
    borderColor,
    disabled = false,
    className,
    inputClassName,
    autoPreview = false,
  },
  ref,
) {
  const reduce = useReducedMotion();
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const value = isControlled ? controlledValue : internalValue;
  const metrics = SIZES[size] ?? SIZES.md;

  const rootRef = React.useRef<HTMLDivElement>(null);
  const [domain, setDomain] = React.useState<string | null>(null);
  const [faviconReady, setFaviconReady] = React.useState(false);
  const [faviconError, setFaviconError] = React.useState(false);
  const [attempt, setAttempt] = React.useState(0);
  const previousDomain = React.useRef<string | null>(null);
  const domainCallback = React.useRef(onDomainChange);
  domainCallback.current = onDomainChange;

  React.useEffect(() => {
    const id = window.setTimeout(() => {
      const next = extractDomain(value);
      if (next === previousDomain.current) return;
      previousDomain.current = next;
      setFaviconReady(false);
      setFaviconError(false);
      setAttempt(0);
      setDomain(next);
      domainCallback.current?.(next);
    }, debounce);
    return () => window.clearTimeout(id);
  }, [value, debounce]);

  const setValue = (next: string) => {
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  const resetDomain = () => {
    const hadDomain = previousDomain.current !== null;
    previousDomain.current = null;
    setDomain(null);
    setFaviconReady(false);
    setFaviconError(false);
    setAttempt(0);
    if (hadDomain) domainCallback.current?.(null);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") onSearch?.(value, extractDomain(value));
  };

  const handleClear = () => {
    setValue("");
    resetDomain();
    rootRef.current?.querySelector("input")?.focus();
  };

  const held = React.useRef(false);
  const tour = React.useRef({ type: setValue, clear: resetDomain });
  tour.current = {
    type: (next: string) => {
      setValue(next);
    },
    clear: () => {
      setValue("");
      resetDomain();
    },
  };

  React.useEffect(() => {
    if (!autoPreview || disabled) return undefined;
    let alive = true;
    let timer = 0;
    let typed = 0;
    const address = "digikala.com";
    const at = (ms: number, fn: () => void) => {
      timer = window.setTimeout(() => {
        if (alive) fn();
      }, ms);
    };
    const step = (fn: () => void) => {
      if (held.current) {
        at(400, () => step(fn));
        return;
      }
      fn();
    };
    const type = () => {
      typed += 1;
      tour.current.type(address.slice(0, typed));
      if (typed < address.length) at(95, () => step(type));
      else at(2600, () => step(again));
    };
    const again = () => {
      tour.current.clear();
      typed = 0;
      at(700, () => step(type));
    };
    at(700, () => step(type));
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [autoPreview, disabled]);

  const sources = domain
    ? faviconSrc
      ? [faviconSrc(domain, faviconSize)]
      : getFaviconCandidates(domain, faviconSize)
    : [];
  const src = sources[Math.min(attempt, Math.max(0, sources.length - 1))];

  const showFavicon = Boolean(domain) && faviconReady && !faviconError;
  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 400, damping: 28 };
  const iconBox = metrics.icon + 2;

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative flex w-full max-w-md items-center",
        disabled && "opacity-60",
        className,
      )}
      onPointerDown={() => {
        held.current = true;
      }}
      onKeyDown={() => {
        held.current = true;
      }}
    >
      <span
        className="pointer-events-none absolute flex items-center justify-center"
        style={{ insetInlineStart: 12, width: iconBox, height: iconBox }}
      >
        <span
          aria-hidden="true"
          className="flex items-center justify-center text-muted-foreground"
          style={{
            position: "absolute",
            opacity: showFavicon ? 0 : 1,
            transform: showFavicon ? "scale(0.7)" : "scale(1)",
            filter: showFavicon ? "blur(2px)" : "none",
            transition: reduce
              ? "none"
              : "opacity 140ms ease, transform 140ms ease, filter 140ms ease",
          }}
        >
          {domain && !faviconError ? (
            <Globe style={{ width: metrics.icon, height: metrics.icon }} />
          ) : (
            <Search style={{ width: metrics.icon, height: metrics.icon }} />
          )}
        </span>

        {domain && src ? (
          <img
            src={src}
            alt=""
            aria-hidden="true"
            width={metrics.icon}
            height={metrics.icon}
            style={{
              width: metrics.icon,
              height: metrics.icon,
              borderRadius: 4,
              objectFit: "contain",
              opacity: showFavicon ? 1 : 0,
              transform: showFavicon ? "scale(1)" : "scale(0.5)",
              filter: showFavicon ? "blur(0px)" : "blur(4px)",
              transition: reduce
                ? "none"
                : "opacity 160ms ease, transform 160ms ease, filter 160ms ease",
            }}
            onLoad={() => {
              setFaviconReady(true);
              setFaviconError(false);
            }}
            onError={() => {
              if (attempt < sources.length - 1) {
                setFaviconReady(false);
                setAttempt(attempt + 1);
              } else {
                setFaviconError(true);
                setFaviconReady(false);
              }
            }}
          />
        ) : null}
      </span>

      <input
        ref={ref}
        type="text"
        inputMode="url"
        autoComplete="off"
        spellCheck={false}
        disabled={disabled}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => {
          held.current = true;
        }}
        onBlur={() => {
          held.current = false;
        }}
        placeholder={placeholder}
        aria-label={ariaLabel}
        style={{
          height: metrics.height,
          paddingInlineStart: metrics.pad,
          paddingInlineEnd: metrics.pad,
          fontSize: metrics.text,
          borderRadius: corner,
          ...(surfaceColor ? { backgroundColor: surfaceColor } : {}),
          ...(textColor ? { color: textColor } : {}),
          ...(borderColor ? { borderColor } : {}),
        }}
        className={cn(
          "flex w-full border border-border bg-card text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_10px_28px_-22px_rgb(0_0_0/0.28)]",
          "placeholder:text-muted-foreground",
          "outline-none ring-offset-2 ring-offset-background",
          "transition-[box-shadow,border-color] duration-200",
          "focus-visible:ring-2 focus-visible:ring-ring",
          "hover:border-muted-foreground/40",
          "dark:shadow-none",
          disabled && "cursor-not-allowed",
          inputClassName,
        )}
      />

      <AnimatePresence initial={false}>
        {clearable && value.length > 0 && !disabled ? (
          <motion.button
            type="button"
            onClick={handleClear}
            aria-label="پاک کردن آدرس"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={spring}
            className="absolute flex items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            style={{
              insetInlineEnd: 12,
              width: iconBox,
              height: iconBox,
            }}
          >
            <X style={{ width: metrics.icon - 4, height: metrics.icon - 4 }} aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </div>
  );
});

FaviconSearch.displayName = "FaviconSearch";

export { extractDomain, getFaviconUrl };

export default FaviconSearch;
