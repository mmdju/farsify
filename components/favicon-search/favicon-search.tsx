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

export interface FaviconSearchProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string, domain: string | null) => void;
  faviconSrc?: (domain: string, size: number) => string;
  placeholder?: string;
  ariaLabel?: string;
  clearable?: boolean;
  faviconSize?: 16 | 32 | 64 | 128;
  debounce?: number;
  className?: string;
  inputClassName?: string;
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
    faviconSrc,
    placeholder = "آدرس سایت رو بنویس…",
    ariaLabel = "جست‌وجوی آدرس سایت",
    clearable = true,
    faviconSize = 64,
    debounce = 350,
    className,
    inputClassName,
  },
  ref,
) {
  const reduce = useReducedMotion();
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const value = isControlled ? controlledValue : internalValue;

  const rootRef = React.useRef<HTMLDivElement>(null);
  const [domain, setDomain] = React.useState<string | null>(null);
  const [faviconReady, setFaviconReady] = React.useState(false);
  const [faviconError, setFaviconError] = React.useState(false);
  const previousDomain = React.useRef<string | null>(null);

  React.useEffect(() => {
    const id = window.setTimeout(() => {
      const next = extractDomain(value);
      if (next === previousDomain.current) return;
      previousDomain.current = next;
      setFaviconReady(false);
      setFaviconError(false);
      setDomain(next);
    }, debounce);
    return () => window.clearTimeout(id);
  }, [value, debounce]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") onSearch?.(value, extractDomain(value));
  };

  const handleClear = () => {
    if (!isControlled) setInternalValue("");
    onChange?.("");
    previousDomain.current = null;
    setDomain(null);
    setFaviconReady(false);
    setFaviconError(false);
    rootRef.current?.querySelector("input")?.focus();
  };

  const srcFor = (name: string) =>
    faviconSrc ? faviconSrc(name, faviconSize) : getFaviconUrl(name, faviconSize);

  const showFavicon = Boolean(domain) && faviconReady && !faviconError;
  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 400, damping: 28 };

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative flex w-full max-w-md items-center",
        className,
      )}
    >
      <span className="pointer-events-none absolute start-3.5 flex size-5 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {showFavicon ? (
            <motion.img
              key={`favicon-${domain}`}
              src={srcFor(domain as string)}
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
              className="size-5 rounded-sm object-contain"
              initial={{ opacity: 0, scale: 0.5, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.5, filter: "blur(4px)" }}
              transition={spring}
              onLoad={() => setFaviconReady(true)}
              onError={() => setFaviconError(true)}
            />
          ) : (
            <motion.span
              key="search-icon"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={spring}
              className="flex items-center justify-center text-muted-foreground"
            >
              {domain && !faviconError ? (
                <Globe className="size-[18px]" />
              ) : (
                <Search className="size-[18px]" />
              )}
            </motion.span>
          )}
        </AnimatePresence>

        {domain && !faviconReady && !faviconError ? (
          <img
            src={srcFor(domain)}
            alt=""
            aria-hidden="true"
            className="sr-only"
            onLoad={() => setFaviconReady(true)}
            onError={() => setFaviconError(true)}
          />
        ) : null}
      </span>

      <input
        ref={ref}
        type="text"
        inputMode="url"
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={cn(
          "flex w-full rounded-xl border border-border bg-background py-2.5 ps-11 pe-11 text-sm text-foreground",
          "placeholder:text-muted-foreground",
          "outline-none ring-offset-2 ring-offset-background",
          "transition-[box-shadow,border-color] duration-200",
          "focus-visible:ring-2 focus-visible:ring-muted-foreground",
          "hover:border-muted-foreground/50",
          inputClassName,
        )}
      />

      <AnimatePresence initial={false}>
        {clearable && value.length > 0 ? (
          <motion.button
            type="button"
            onClick={handleClear}
            aria-label="پاک کردن آدرس"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={spring}
            className="absolute end-3 flex size-5 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-foreground"
          >
            <X className="size-3.5" aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </div>
  );
});

FaviconSearch.displayName = "FaviconSearch";

export { extractDomain, getFaviconUrl };
