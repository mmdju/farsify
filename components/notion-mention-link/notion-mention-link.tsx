"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
} from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type NotionMentionLinkMetadata = {
  url: string;
  title: string;
  description?: string;
  siteName: string;
  domain: string;
  image?: string;
  favicon?: string;
};

export type NotionMentionLinkProps = Omit<
  ComponentPropsWithRef<"a">,
  "children" | "href"
> & {
  url: string;
  endpoint?: string;
  metadata?: NotionMentionLinkMetadata;
  prefetch?: "mount" | "hover";
  openDelay?: number;
  closeDelay?: number;
  previewWidth?: number;
  previewHeight?: number;
  align?: "start" | "end";
  showPreview?: boolean;
  invalidLabel?: string;
  previewClassName?: string;
  placement?: "auto" | "top" | "bottom";
  showFavicon?: boolean;
  showSiteName?: boolean;
  underline?: boolean;
  onOpenChange?: (open: boolean) => void;
  autoPreview?: boolean;
};

type Status = "idle" | "loading" | "ready" | "error" | "invalid";

const metadataCache = new Map<string, NotionMentionLinkMetadata>();

function normalizeUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";

  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function isValidWebsiteUrl(value: string) {
  if (!value || /\s/.test(value)) return false;

  try {
    const parsed = new URL(value);
    const labels = parsed.hostname.split(".");

    return (
      ["http:", "https:"].includes(parsed.protocol) &&
      labels.length >= 2 &&
      labels.every((label) =>
        /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(label),
      )
    );
  } catch {
    return false;
  }
}

function getDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function getFallbackMetadata(url: string): NotionMentionLinkMetadata {
  const domain = getDomain(url);

  return {
    url,
    title: domain,
    siteName: domain.split(".")[0] || domain,
    domain,
  };
}

function proxyAsset(endpoint: string | undefined, url?: string) {
  if (!url) return undefined;
  if (!endpoint) return url;

  const params = new URLSearchParams({ asset: "1", url });
  return `${endpoint}${endpoint.includes("?") ? "&" : "?"}${params.toString()}`;
}

function SiteIcon({
  src,
  label,
  large = false,
}: {
  src?: string;
  label: string;
  large?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded bg-foreground font-semibold text-background",
          large ? "size-6 text-[10px]" : "size-[22px] text-[9px]",
        )}
        aria-hidden="true"
      >
        {label.charAt(0)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      onError={() => setFailed(true)}
      className={cn(
        "shrink-0 rounded object-cover",
        large ? "size-6" : "size-[22px]",
      )}
    />
  );
}

export function NotionMentionLink({
  url,
  endpoint,
  metadata: suppliedMetadata,
  prefetch = "mount",
  openDelay = 180,
  closeDelay = 120,
  previewWidth = 310,
  previewHeight = 140,
  align = "start",
  showPreview = true,
  invalidLabel = "یه آدرس معتبر بذار.",
  previewClassName,
  placement = "auto",
  showFavicon = true,
  showSiteName = true,
  underline = true,
  onOpenChange,
  autoPreview = false,
  className,
  target = "_blank",
  rel = "noopener noreferrer",
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ref,
  ...props
}: NotionMentionLinkProps) {
  const normalizedUrl = useMemo(() => normalizeUrl(url), [url]);
  const isValid = useMemo(() => isValidWebsiteUrl(normalizedUrl), [normalizedUrl]);
  const fallback = useMemo(
    () => getFallbackMetadata(normalizedUrl),
    [normalizedUrl],
  );

  const [loadedMetadata, setLoadedMetadata] = useState<
    NotionMentionLinkMetadata | undefined
  >(() => suppliedMetadata ?? metadataCache.get(normalizedUrl));
  const [status, setStatus] = useState<Status>(
    !isValid
      ? "invalid"
      : suppliedMetadata || metadataCache.has(normalizedUrl) || !endpoint
        ? "ready"
        : "idle",
  );
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState<{
    left: number;
    top: number;
    width: number;
    dir: "rtl" | "ltr";
  } | null>(null);

  const requestRef = useRef<AbortController | null>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const previewId = useId();
  const reduceMotion = useReducedMotion();
  const current = suppliedMetadata ?? loadedMetadata ?? fallback;

  const loadMetadata = useCallback(async () => {
    if (!isValid) {
      setStatus("invalid");
      return;
    }

    if (!endpoint || suppliedMetadata) {
      setStatus("ready");
      return;
    }

    const cached = metadataCache.get(normalizedUrl);
    if (cached) {
      setLoadedMetadata(cached);
      setStatus("ready");
      return;
    }

    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setStatus("loading");

    try {
      const separator = endpoint.includes("?") ? "&" : "?";
      const response = await fetch(
        `${endpoint}${separator}${new URLSearchParams({ url: normalizedUrl }).toString()}`,
        { signal: controller.signal },
      );

      if (!response.ok) throw new Error("Preview request failed");

      const data = (await response.json()) as NotionMentionLinkMetadata;
      metadataCache.set(normalizedUrl, data);
      setLoadedMetadata(data);
      setStatus("ready");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("error");
    }
  }, [endpoint, isValid, normalizedUrl, suppliedMetadata]);

  useEffect(() => {
    requestRef.current?.abort();
    setLoadedMetadata(suppliedMetadata ?? metadataCache.get(normalizedUrl));
    setStatus(
      !isValid
        ? "invalid"
        : suppliedMetadata || metadataCache.has(normalizedUrl) || !endpoint
          ? "ready"
          : "idle",
    );
  }, [endpoint, isValid, normalizedUrl, suppliedMetadata]);

  useEffect(() => {
    if (prefetch === "mount") void loadMetadata();

    return () => {
      requestRef.current?.abort();
    };
  }, [loadMetadata, prefetch]);

  useEffect(() => {
    if (!showPreview) setOpen(false);
  }, [showPreview]);

  useEffect(() => {
    if (!open || status !== "idle") return;
    void loadMetadata();
  }, [loadMetadata, open, status]);

  const clearTimers = useCallback(() => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
  }, []);

  const hinted = useRef(false);

  const show = useCallback(() => {
    if (!showPreview || !isValid) return;
    hinted.current = true;
    clearTimeout(closeTimer.current);
    clearTimeout(openTimer.current);
    openTimer.current = setTimeout(() => setOpen(true), Math.max(0, openDelay));
  }, [isValid, openDelay, showPreview]);

  const hide = useCallback(() => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), Math.max(0, closeDelay));
  }, [closeDelay]);

  useEffect(() => clearTimers, [clearTimers]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      clearTimers();
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [clearTimers, open]);

  useEffect(() => {
    if (!autoPreview || !showPreview || !isValid) return undefined;
    let alive = true;
    let timer = 0;
    const at = (ms: number, fn: () => void) => {
      timer = window.setTimeout(() => {
        if (alive) fn();
      }, ms);
    };
    const loop = () => {
      if (hinted.current) return;
      setOpen(true);
      at(3200, () => {
        if (hinted.current) return;
        setOpen(false);
        at(900, loop);
      });
    };
    at(700, loop);
    return () => {
      alive = false;
      window.clearTimeout(timer);
      setOpen(false);
    };
  }, [autoPreview, isValid, showPreview]);

  const place = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const rect = wrap.getBoundingClientRect();
    const width = Math.min(Math.max(200, previewWidth), window.innerWidth - 24);
    const height = cardRef.current?.offsetHeight ?? 200;
    const rtl = getComputedStyle(wrap).direction === "rtl";
    const atStart = align === "start";
    const edge = rtl
      ? atStart
        ? rect.right - width
        : rect.left
      : atStart
        ? rect.left
        : rect.right - width;

    const left = Math.max(12, Math.min(edge, window.innerWidth - width - 12));
    const below = rect.bottom + 8;
    const above = rect.top - 8 - height;
    const roomBelow = below + height <= window.innerHeight - 12;
    const roomAbove = above >= 12;

    let top =
      placement === "top"
        ? above
        : placement === "bottom"
          ? below
          : roomBelow
            ? below
            : above;

    if (!roomAbove && top === above) top = below;
    if (top + height > window.innerHeight - 12) {
      top = roomAbove ? above : Math.max(12, window.innerHeight - height - 12);
    }
    top = Math.max(12, top);

    setBox({ left, top, width, dir: rtl ? "rtl" : "ltr" });
  }, [align, placement, previewWidth]);

  useIsomorphicLayoutEffect(() => {
    if (!open) {
      setBox(null);
      return;
    }
    place();
  }, [open, place, status]);

  useIsomorphicLayoutEffect(() => {
    if (!open) return undefined;
    const card = cardRef.current;
    if (!card) return undefined;
    const observer = new ResizeObserver(() => place());
    observer.observe(card);
    return () => observer.disconnect();
  }, [open, place]);

  useEffect(() => {
    if (!open) return undefined;
    const onShift = () => place();
    window.addEventListener("scroll", onShift, true);
    window.addEventListener("resize", onShift);
    return () => {
      window.removeEventListener("scroll", onShift, true);
      window.removeEventListener("resize", onShift);
    };
  }, [open, place]);

  const openCallback = useRef(onOpenChange);
  openCallback.current = onOpenChange;
  useEffect(() => {
    openCallback.current?.(open);
  }, [open]);

  if (!isValid || status === "invalid") {
    return (
      <span
        role="status"
        className="inline-flex min-h-7 items-center text-sm text-red-500"
      >
        {invalidLabel}
      </span>
    );
  }

  const faviconUrl = proxyAsset(endpoint, current.favicon);
  const imageUrl = proxyAsset(endpoint, current.image);
  const bare = !imageUrl && !current.description && current.title === current.domain;
  const sameName = current.siteName.trim() === current.title.trim();

  const mention = (
    <a
      ref={ref}
      href={normalizedUrl}
      target={target}
      rel={rel}
      className={cn(
        "inline-flex max-w-full items-baseline gap-1.5 rounded-[5px] px-1 py-0.5 text-[15px] leading-6 text-foreground outline-none transition-colors duration-100 motion-reduce:transition-none",
        "hover:bg-accent focus-visible:bg-accent focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-muted-foreground",
        underline
          ? "underline decoration-foreground/35 underline-offset-[3px]"
          : "no-underline",
        className,
      )}
      onMouseEnter={(event) => {
        show();
        onMouseEnter?.(event);
      }}
      onMouseLeave={onMouseLeave}
      onFocus={(event) => {
        show();
        onFocus?.(event);
      }}
      onBlur={(event) => {
        hide();
        onBlur?.(event);
      }}
      {...props}
      aria-describedby={open ? previewId : props["aria-describedby"]}
    >
      {showFavicon ? (
        <span className="inline-flex self-center">
          <SiteIcon src={faviconUrl} label={current.siteName} />
        </span>
      ) : null}
      {showSiteName && !sameName && !bare ? (
        <span className="min-w-0 truncate text-muted-foreground">
          {current.siteName}
        </span>
      ) : null}
      <span
        className={cn(
          "min-w-0 truncate font-medium",
          underline
            ? "underline decoration-foreground/35 underline-offset-[3px]"
            : "no-underline",
        )}
      >
        {current.title}
      </span>
    </a>
  );

  if (!showPreview) return mention;

  return (
    <span
      ref={wrapRef}
      className="relative inline-flex max-w-full"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {mention}
      {open && typeof document !== "undefined"
        ? createPortal(
            <motion.div
              ref={cardRef}
              role="tooltip"
              id={previewId}
              dir={box?.dir}
              className="fixed z-50"
              style={{
                left: box?.left ?? 0,
                top: box?.top ?? 0,
                width: box?.width ?? previewWidth,
                visibility: box ? "visible" : "hidden",
              }}
              initial={reduceMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.15,
                ease: "easeOut",
              }}
              onMouseEnter={() => clearTimeout(closeTimer.current)}
              onMouseLeave={hide}
            >
              <div
                className={cn(
                  "max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-xl border border-border bg-accent text-start shadow-lg",
                  previewClassName,
                )}
              >
                {status === "loading" || status === "idle" ? (
                  <div className="flex flex-col gap-3 p-5" aria-hidden="true">
                    <div className="h-4 w-4/5 animate-pulse rounded bg-muted motion-reduce:animate-none" />
                    <div className="h-3 w-full animate-pulse rounded bg-muted motion-reduce:animate-none" />
                    <div className="h-3 w-2/3 animate-pulse rounded bg-muted motion-reduce:animate-none" />
                  </div>
                ) : bare ? (
                  <div className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-muted-foreground">
                    {showFavicon ? (
                      <SiteIcon src={faviconUrl} label={current.siteName} large />
                    ) : null}
                    <span className="truncate">{current.domain}</span>
                  </div>
                ) : (
                  <>
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt=""
                        aria-hidden="true"
                        onLoad={place}
                        className="block w-full bg-muted object-cover"
                        style={{ height: previewHeight }}
                      />
                    ) : null}

                    <div className="flex flex-col gap-2 px-5 pb-5 pt-4">
                      <strong className="line-clamp-2 text-lg font-semibold leading-6 text-foreground">
                        {current.title}
                      </strong>

                      {status === "error" ? (
                        <span className="text-sm leading-5 text-muted-foreground">
                          پیش‌نمایش نیومد؛ خود لینک سالمه.
                        </span>
                      ) : current.description ? (
                        <span className="line-clamp-3 text-sm leading-5 text-foreground">
                          {current.description}
                        </span>
                      ) : null}

                      <span className="mt-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        {showFavicon ? (
                          <SiteIcon src={faviconUrl} label={current.siteName} large />
                        ) : null}
                        <span className="truncate">{current.domain}</span>
                      </span>
                    </div>
                  </>
                )}
              </div>
            </motion.div>,
            document.body,
          )
        : null}
    </span>
  );
}

export default NotionMentionLink;
