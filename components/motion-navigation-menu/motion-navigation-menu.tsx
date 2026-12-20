"use client";

import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Transition,
} from "motion/react";
import { ChevronDownIcon } from "lucide-react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ContentRecord = {
  children: React.ReactNode;
  className?: string;
  highlightClassName?: string;
  innerClassName?: string;
};

type MotionNavigationMenuContextValue = {
  activeValue: string;
  direction: number;
  spring: Transition;
  viewport: boolean;
  viewportX: number | null;
  openValue: (value: string) => void;
  closeMenu: () => void;
  registerContent: (value: string, content: ContentRecord) => () => void;
  updateViewportPosition: () => void;
  focusContent: (value: string, edge: "first" | "last") => void;
  consumeFocusSuppression: () => boolean;
};

type MotionNavigationMenuItemContextValue = {
  value?: string;
};

type HighlightBounds = {
  top: number;
  left: number;
  width: number;
  height: number;
};

type HighlightContextValue = {
  setNode: (node: HTMLElement | null) => void;
};

const MotionNavigationMenuContext =
  React.createContext<MotionNavigationMenuContextValue | null>(null);

const MotionNavigationMenuItemContext =
  React.createContext<MotionNavigationMenuItemContextValue | null>(null);

const HighlightContext = React.createContext<HighlightContextValue | null>(
  null,
);

const HIGHLIGHT_SPRING: Transition = {
  type: "spring",
  stiffness: 1250,
  damping: 40,
  mass: 0.5,
};

const contentVariants = {
  initial: (direction: number) => ({ x: `${100 * direction}%`, opacity: 0 }),
  active: { x: "0%", opacity: 1 },
  exit: (direction: number) => ({ x: `${-100 * direction}%`, opacity: 0 }),
};

export type MotionNavigationMenuProps = Omit<
  React.ComponentPropsWithRef<"nav">,
  "onValueChange"
> & {
  viewport?: boolean;
  viewportClassName?: string;
  springBounce?: number;
  springStiffness?: number;
  springDamping?: number;
  value?: string;
  onValueChange?: (value: string) => void;
};

function findTrigger(root: HTMLElement, value: string) {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      '[data-slot="navigation-menu-trigger"]',
    ),
  ).find((trigger) => trigger.dataset.value === value);
}

function findClippingBoundary(element: HTMLElement): DOMRect {
  let ancestor = element.parentElement;

  while (ancestor && ancestor !== document.body) {
    const style = window.getComputedStyle(ancestor);
    const overflow = style.overflow + style.overflowX;
    if (/hidden|clip|scroll|auto/.test(overflow)) {
      return ancestor.getBoundingClientRect();
    }
    ancestor = ancestor.parentElement;
  }

  return document.documentElement.getBoundingClientRect();
}

function MotionNavigationMenu({
  className,
  children,
  viewport = true,
  viewportClassName,
  springBounce = 0,
  springStiffness = 350,
  springDamping = 32,
  value,
  onValueChange,
  onPointerLeave,
  onKeyDown,
  onBlur,
  ref,
  ...props
}: MotionNavigationMenuProps) {
  const rootRef = React.useRef<HTMLElement | null>(null);
  const frameRef = React.useRef<number | null>(null);
  const lastActiveValueRef = React.useRef(value ?? "");
  const suppressFocusOpenRef = React.useRef(false);
  const isControlled = value !== undefined;
  const reduceMotion = useReducedMotion();
  const [internalValue, setInternalValue] = React.useState("");
  const [direction, setDirection] = React.useState(1);
  const [viewportX, setViewportX] = React.useState<number | null>(null);
  const [contentByValue, setContentByValue] = React.useState<
    Record<string, ContentRecord>
  >({});

  const activeValue = value ?? internalValue;

  const spring = React.useMemo<Transition>(
    () =>
      reduceMotion
        ? { duration: 0 }
        : {
            type: "spring",
            bounce: springBounce,
            stiffness: springStiffness,
            damping: springDamping,
          },
    [reduceMotion, springBounce, springStiffness, springDamping],
  );

  const updateViewportPosition = React.useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      const root = rootRef.current;

      if (!root) {
        return;
      }

      const rootRect = root.getBoundingClientRect();
      const activeTrigger = root.querySelector<HTMLElement>(
        '[data-slot="navigation-menu-trigger"][data-state="open"]',
      );

      if (!activeTrigger) {
        setViewportX(rootRect.width / 2);
        return;
      }

      const triggerRect = activeTrigger.getBoundingClientRect();
      const idealX = triggerRect.left - rootRect.left + triggerRect.width / 2;

      const measureEl = root.querySelector<HTMLElement>(
        '[data-slot="navigation-menu-measure"]',
      );
      const viewportEl = root.querySelector<HTMLElement>(
        '[data-slot="navigation-menu-viewport"]',
      );
      const contentWidth =
        (measureEl ? measureEl.offsetWidth : 0) ||
        (viewportEl ? viewportEl.offsetWidth : 0);
      const half = contentWidth / 2;

      if (contentWidth > 0) {
        const boundary = findClippingBoundary(root);

        const margin = 8;
        const dropLeft = rootRect.left + idealX - half;
        const dropRight = rootRect.left + idealX + half;

        let adjustment = 0;
        if (dropLeft < boundary.left + margin) {
          adjustment = boundary.left + margin - dropLeft;
        } else if (dropRight > boundary.right - margin) {
          adjustment = boundary.right - margin - dropRight;
        }

        setViewportX(idealX + adjustment);
      } else {
        setViewportX(idealX);
      }
    });
  }, []);

  const setRootRef = React.useCallback(
    (node: HTMLElement | null) => {
      rootRef.current = node;

      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );

  const resolveDirection = React.useCallback(
    (previousValue: string, nextValue: string) => {
      const root = rootRef.current;
      if (!root || !previousValue || !nextValue) {
        return null;
      }

      const previousTrigger = findTrigger(root, previousValue);
      const nextTrigger = findTrigger(root, nextValue);
      if (!previousTrigger || !nextTrigger) {
        return null;
      }

      const previousRect = previousTrigger.getBoundingClientRect();
      const nextRect = nextTrigger.getBoundingClientRect();
      const previousCenter = previousRect.left + previousRect.width / 2;
      const nextCenter = nextRect.left + nextRect.width / 2;

      if (previousCenter === nextCenter) {
        return null;
      }

      return nextCenter > previousCenter ? 1 : -1;
    },
    [],
  );

  const commitValue = React.useCallback(
    (nextValue: string) => {
      if (!isControlled) {
        setInternalValue(nextValue);
      }
      onValueChange?.(nextValue);
    },
    [isControlled, onValueChange],
  );

  const openValue = React.useCallback(
    (nextValue: string) => {
      if (!nextValue || nextValue === lastActiveValueRef.current) {
        return;
      }

      const nextDirection = resolveDirection(
        lastActiveValueRef.current,
        nextValue,
      );
      if (nextDirection !== null) {
        setDirection(nextDirection);
      }

      lastActiveValueRef.current = nextValue;
      commitValue(nextValue);
      updateViewportPosition();
    },
    [commitValue, resolveDirection, updateViewportPosition],
  );

  const closeMenu = React.useCallback(() => {
    if (!lastActiveValueRef.current) {
      return;
    }

    lastActiveValueRef.current = "";
    commitValue("");
    updateViewportPosition();
  }, [commitValue, updateViewportPosition]);

  const registerContent = React.useCallback(
    (itemValue: string, content: ContentRecord) => {
      setContentByValue((current) => {
        const previous = current[itemValue];

        if (
          previous?.children === content.children &&
          previous?.className === content.className &&
          previous?.highlightClassName === content.highlightClassName &&
          previous?.innerClassName === content.innerClassName
        ) {
          return current;
        }

        return { ...current, [itemValue]: content };
      });

      return () => {
        setContentByValue((current) => {
          if (!current[itemValue]) {
            return current;
          }

          const next = { ...current };
          delete next[itemValue];
          return next;
        });
      };
    },
    [],
  );

  const focusContent = React.useCallback(
    (itemValue: string, edge: "first" | "last") => {
      let attempts = 0;

      const attempt = () => {
        const root = rootRef.current;
        if (!root) {
          return;
        }

        const panel = Array.from(
          root.querySelectorAll<HTMLElement>(
            '[data-slot="navigation-menu-content"]',
          ),
        ).find((element) => element.dataset.value === itemValue);

        const focusable = panel
          ? Array.from(
              panel.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
              ),
            )
          : [];

        if (focusable.length > 0) {
          const target =
            edge === "first" ? focusable[0] : focusable[focusable.length - 1];
          target.focus({ preventScroll: true });
          return;
        }

        attempts += 1;
        if (attempts < 12) {
          requestAnimationFrame(attempt);
        }
      };

      requestAnimationFrame(attempt);
    },
    [],
  );

  const consumeFocusSuppression = React.useCallback(() => {
    if (!suppressFocusOpenRef.current) {
      return false;
    }
    suppressFocusOpenRef.current = false;
    return true;
  }, []);

  React.useLayoutEffect(() => {
    if (value === undefined || value === lastActiveValueRef.current) {
      return;
    }

    if (!value) {
      lastActiveValueRef.current = "";
      return;
    }

    const nextDirection = resolveDirection(lastActiveValueRef.current, value);
    if (nextDirection !== null) {
      setDirection(nextDirection);
    }
    lastActiveValueRef.current = value;
  }, [value, resolveDirection]);

  React.useLayoutEffect(() => {
    if (!viewport) {
      return;
    }
    updateViewportPosition();
  }, [activeValue, viewport, updateViewportPosition]);

  React.useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root || !viewport) {
      return () => {
        if (frameRef.current !== null) {
          cancelAnimationFrame(frameRef.current);
        }
      };
    }

    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateViewportPosition);
    observer?.observe(root);
    window.addEventListener("resize", updateViewportPosition);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateViewportPosition);

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [updateViewportPosition, viewport]);

  React.useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        rootRef.current &&
        event.target instanceof Node &&
        !rootRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [closeMenu]);

  const contextValue = React.useMemo(
    () => ({
      activeValue,
      direction,
      spring,
      viewport,
      viewportX,
      openValue,
      closeMenu,
      registerContent,
      updateViewportPosition,
      focusContent,
      consumeFocusSuppression,
    }),
    [
      activeValue,
      closeMenu,
      consumeFocusSuppression,
      direction,
      focusContent,
      openValue,
      registerContent,
      spring,
      updateViewportPosition,
      viewport,
      viewportX,
    ],
  );

  return (
    <MotionNavigationMenuContext.Provider value={contextValue}>
      <nav
        {...props}
        ref={setRootRef}
        data-slot="navigation-menu"
        data-viewport={viewport}
        className={cn(
          "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
          className,
        )}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          if (!event.defaultPrevented && event.pointerType !== "touch") {
            closeMenu();
          }
        }}
        onBlur={(event) => {
          onBlur?.(event);
          const nextTarget = event.relatedTarget;
          if (
            nextTarget instanceof Node &&
            rootRef.current?.contains(nextTarget)
          ) {
            return;
          }
          closeMenu();
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented || event.key !== "Escape") {
            return;
          }

          const target = event.target;
          const focusWasInContent =
            target instanceof Element &&
            target.closest('[data-slot="navigation-menu-content"]') !== null;
          const closingValue = lastActiveValueRef.current || activeValue;
          closeMenu();

          if (!focusWasInContent || !closingValue) {
            return;
          }

          requestAnimationFrame(() => {
            const root = rootRef.current;
            if (!root) {
              return;
            }
            const trigger = findTrigger(root, closingValue);
            if (!trigger) {
              return;
            }
            suppressFocusOpenRef.current = true;
            trigger.focus({ preventScroll: true });
            window.setTimeout(() => {
              suppressFocusOpenRef.current = false;
            }, 0);
          });
        }}
      >
        {children}
        {viewport && (
          <MotionNavigationMenuViewport
            className={viewportClassName}
            contentByValue={contentByValue}
          />
        )}
      </nav>
    </MotionNavigationMenuContext.Provider>
  );
}

function HighlightGroup({
  children,
  className,
  containerClassName,
  transition = HIGHLIGHT_SPRING,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  transition?: Transition;
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [target, setTarget] = React.useState<HTMLElement | null>(null);
  const [bounds, setBounds] = React.useState<HighlightBounds | null>(null);
  const activeTransition = reduceMotion ? { duration: 0 } : transition;

  const setNode = React.useCallback((node: HTMLElement | null) => {
    setTarget(node);
  }, []);

  React.useLayoutEffect(() => {
    const container = containerRef.current;

    if (!target || !container) {
      setBounds(null);
      return;
    }

    const update = () => {
      const currentContainer = containerRef.current;
      if (!currentContainer || !target.isConnected) {
        return;
      }

      const containerRect = currentContainer.getBoundingClientRect();
      const rect = target.getBoundingClientRect();
      const nextBounds: HighlightBounds = {
        top: rect.top - containerRect.top,
        left: rect.left - containerRect.left,
        width: rect.width,
        height: rect.height,
      };

      setBounds((previous) =>
        previous &&
        previous.top === nextBounds.top &&
        previous.left === nextBounds.left &&
        previous.width === nextBounds.width &&
        previous.height === nextBounds.height
          ? previous
          : nextBounds,
      );
    };

    update();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(update);
    observer.observe(container);
    observer.observe(target);

    return () => observer.disconnect();
  }, [target]);

  const contextValue = React.useMemo(() => ({ setNode }), [setNode]);

  return (
    <div
      ref={containerRef}
      className={cn("relative", containerClassName)}
      onPointerLeave={() => setTarget(null)}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget;
        if (
          nextTarget instanceof Node &&
          event.currentTarget.contains(nextTarget)
        ) {
          return;
        }
        setTarget(null);
      }}
    >
      <AnimatePresence initial={false}>
        {bounds && target && (
          <motion.div
            key="highlight"
            initial={{ ...bounds, opacity: 0 }}
            animate={{ ...bounds, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={activeTransition}
            className={cn(
              "pointer-events-none absolute z-0",
              className,
            )}
          />
        )}
      </AnimatePresence>
      <HighlightContext.Provider value={contextValue}>
        {children}
      </HighlightContext.Provider>
    </div>
  );
}

export type MotionNavigationMenuListProps = React.ComponentPropsWithRef<"ul"> & {
  highlightClassName?: string;
};

function MotionNavigationMenuList({
  className,
  highlightClassName,
  ...props
}: MotionNavigationMenuListProps) {
  return (
    <HighlightGroup
      containerClassName="relative"
      className={cn("bg-accent rounded-md", highlightClassName)}
      transition={HIGHLIGHT_SPRING}
    >
      <ul
        {...props}
        data-slot="navigation-menu-list"
        className={cn(
          "group relative z-10 flex flex-1 list-none items-center justify-center gap-1",
          className,
        )}
      />
    </HighlightGroup>
  );
}

export type MotionNavigationMenuItemProps = React.ComponentPropsWithRef<"li"> & {
  value?: string;
};

function MotionNavigationMenuItem({
  className,
  value,
  ...props
}: MotionNavigationMenuItemProps) {
  const itemContextValue = React.useMemo(() => ({ value }), [value]);

  return (
    <MotionNavigationMenuItemContext.Provider value={itemContextValue}>
      <li
        {...props}
        data-slot="navigation-menu-item"
        data-value={value}
        className={cn("relative", className)}
      />
    </MotionNavigationMenuItemContext.Provider>
  );
}

const motionNavigationMenuTriggerStyle = () =>
  "group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium hover:text-accent-foreground focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=open]:text-accent-foreground focus-visible:ring-ring/50 outline-none transition-colors focus-visible:ring-[3px] focus-visible:outline-1";

export type MotionNavigationMenuTriggerProps =
  React.ComponentPropsWithRef<"button">;

function MotionNavigationMenuTrigger({
  className,
  children,
  onPointerEnter,
  onFocus,
  onClick,
  onKeyDown,
  ...props
}: MotionNavigationMenuTriggerProps) {
  const context = React.useContext(MotionNavigationMenuContext);
  const itemContext = React.useContext(MotionNavigationMenuItemContext);
  const highlight = React.useContext(HighlightContext);
  const reduceMotion = useReducedMotion();
  const value = itemContext?.value;
  const isOpen = !!value && context?.activeValue === value;
  const chevronTransition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 400, damping: 20 };

  return (
    <button
      {...props}
      type="button"
      data-slot="navigation-menu-trigger"
      data-value={value}
      data-state={isOpen ? "open" : "closed"}
      aria-expanded={isOpen}
      className={cn(motionNavigationMenuTriggerStyle(), "group", className)}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (event.defaultPrevented) {
          return;
        }
        if (event.pointerType !== "touch" && value) {
          context?.openValue(value);
        }
        if (event.pointerType !== "touch") {
          highlight?.setNode(event.currentTarget);
        }
      }}
      onFocus={(event) => {
        onFocus?.(event);
        highlight?.setNode(event.currentTarget);
        if (value && !context?.consumeFocusSuppression()) {
          context?.openValue(value);
        }
      }}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && value) {
          context?.openValue(value);
        }
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          event.defaultPrevented ||
          !value ||
          (event.key !== "ArrowDown" && event.key !== "ArrowUp")
        ) {
          return;
        }
        event.preventDefault();
        context?.openValue(value);
        context?.focusContent(
          value,
          event.key === "ArrowDown" ? "first" : "last",
        );
      }}
    >
      {children}
      <motion.span
        aria-hidden="true"
        animate={{
          rotate: isOpen ? 180 : 0,
          y: isOpen ? 1 : 0,
        }}
        transition={chevronTransition}
        className="relative top-0 ms-1.5 inline-flex"
      >
        <ChevronDownIcon className="size-3.5" aria-hidden="true" />
      </motion.span>
    </button>
  );
}

export type MotionNavigationMenuContentProps = {
  className?: string;
  highlightClassName?: string;
  innerClassName?: string;
  children?: React.ReactNode;
};

function MotionNavigationMenuContent({
  className,
  highlightClassName,
  innerClassName,
  children,
}: MotionNavigationMenuContentProps) {
  const context = React.useContext(MotionNavigationMenuContext);
  const itemContext = React.useContext(MotionNavigationMenuItemContext);
  const value = itemContext?.value;
  const isOpen = !!value && context?.activeValue === value;
  const registerContent = context?.registerContent;
  const usesViewport = context?.viewport;
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const [startOffset, setStartOffset] = React.useState(0);

  React.useLayoutEffect(() => {
    if (!registerContent || !value || !usesViewport) {
      return;
    }

    return registerContent(value, {
      children,
      className,
      highlightClassName,
      innerClassName,
    });
  }, [
    registerContent,
    usesViewport,
    value,
    children,
    className,
    highlightClassName,
    innerClassName,
  ]);

  React.useLayoutEffect(() => {
    if (!isOpen || usesViewport) {
      setStartOffset(0);
      return;
    }

    const panel = panelRef.current;
    const item = panel?.parentElement;

    if (!panel || !item) {
      return;
    }

    const update = () => {
      const currentPanel = panelRef.current;
      if (!currentPanel || !currentPanel.isConnected) {
        return;
      }

      const width = currentPanel.offsetWidth;
      if (width <= 0) {
        return;
      }

      const itemRect = item.getBoundingClientRect();
      const isRtl = window.getComputedStyle(item).direction === "rtl";
      const naturalLeft = isRtl ? itemRect.right - width : itemRect.left;
      const naturalRight = naturalLeft + width;
      const boundary = findClippingBoundary(item);
      const margin = 8;

      let shift = 0;
      if (naturalLeft < boundary.left + margin) {
        shift = boundary.left + margin - naturalLeft;
      } else if (naturalRight > boundary.right - margin) {
        shift = boundary.right - margin - naturalRight;
      }

      const nextOffset = isRtl ? -shift : shift;
      setStartOffset((previous) =>
        previous === nextOffset ? previous : nextOffset,
      );
    };

    update();
    window.addEventListener("resize", update);

    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(update);
    observer?.observe(panel);
    observer?.observe(item);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [isOpen, usesViewport, value]);

  if (!context || !value || usesViewport) {
    return null;
  }

  return (
    <AnimatePresence initial={false} custom={context.direction}>
      {isOpen && (
        <motion.div
          ref={panelRef}
          data-slot="navigation-menu-content"
          data-value={value}
          key={value}
          custom={context.direction}
          variants={contentVariants}
          initial="initial"
          animate="active"
          exit="exit"
          transition={context.spring}
          style={{ insetInlineStart: startOffset }}
          className="bg-popover/90 text-popover-foreground absolute top-full z-50 mt-1.5 rounded-md border shadow"
        >
          <div className={cn("p-2 pe-2.5", className)}>
            <MotionNavigationMenuContentInner
              highlightClassName={highlightClassName}
              innerClassName={innerClassName}
            >
              {children}
            </MotionNavigationMenuContentInner>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MotionNavigationMenuContentInner({
  highlightClassName,
  innerClassName,
  children,
}: {
  highlightClassName?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <HighlightGroup
      className={cn("bg-accent rounded-sm", highlightClassName)}
      transition={HIGHLIGHT_SPRING}
    >
      <div className={cn("relative z-10", innerClassName)}>{children}</div>
    </HighlightGroup>
  );
}

function MotionNavigationMenuViewport({
  className,
  contentByValue,
}: {
  className?: string;
  contentByValue?: Record<string, ContentRecord>;
}) {
  const context = React.useContext(MotionNavigationMenuContext);
  const measureRef = React.useRef<HTMLDivElement | null>(null);
  const [size, setSize] = React.useState({ width: 0, height: 0 });
  const [lastSize, setLastSize] = React.useState({ width: 0, height: 0 });
  const updateViewportPosition = context?.updateViewportPosition;
  const activeContent =
    context?.activeValue && contentByValue
      ? contentByValue[context.activeValue]
      : undefined;

  React.useLayoutEffect(() => {
    const node = measureRef.current;

    if (!node || !activeContent) {
      return;
    }

    const updateSize = () => {
      const rect = node.getBoundingClientRect();
      const nextSize = {
        width: rect.width,
        height: rect.height,
      };

      setSize(nextSize);

      if (nextSize.width > 0 || nextSize.height > 0) {
        setLastSize(nextSize);
      }

      updateViewportPosition?.();
    };

    updateSize();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(updateSize);
    observer.observe(node);

    return () => observer.disconnect();
  }, [activeContent, updateViewportPosition]);

  const width = size.width > 0 ? size.width : lastSize.width;
  const height = size.height > 0 ? size.height : lastSize.height;

  return (
    <motion.div
      className="absolute top-full isolate z-50 flex -translate-x-1/2 justify-center"
      initial={false}
      animate={{ left: context?.viewportX ?? "50%" }}
      transition={context?.spring}
    >
      <motion.div
        data-slot="navigation-menu-viewport"
        initial={false}
        animate={{
          width: activeContent ? width : 0,
          height: activeContent ? height : 0,
          opacity: activeContent ? 1 : 0,
          scale: activeContent ? 1 : 0.95,
        }}
        transition={context?.spring}
        className={cn(
          "bg-popover/90 text-popover-foreground relative mt-1.5 overflow-hidden rounded-md border shadow backdrop-blur-md",
          className,
        )}
      >
        <AnimatePresence
          mode="popLayout"
          initial={false}
          custom={context?.direction ?? 1}
        >
          {activeContent && context?.activeValue && (
            <motion.div
              data-slot="navigation-menu-content"
              data-value={context.activeValue}
              key={context.activeValue}
              custom={context.direction}
              variants={contentVariants}
              initial="initial"
              animate="active"
              exit="exit"
              transition={context.spring}
              className={cn("p-2 pe-2.5", activeContent.className)}
            >
              <MotionNavigationMenuContentInner
                highlightClassName={activeContent.highlightClassName}
                innerClassName={activeContent.innerClassName}
              >
                {activeContent.children}
              </MotionNavigationMenuContentInner>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div
        ref={measureRef}
        aria-hidden="true"
        data-slot="navigation-menu-measure"
        className="pointer-events-none invisible absolute top-1.5 start-0 w-max"
      >
        {activeContent && (
          <div className={cn("p-2 pe-2.5", activeContent.className)}>
            <MotionNavigationMenuContentInner
              highlightClassName={activeContent.highlightClassName}
              innerClassName={activeContent.innerClassName}
            >
              {activeContent.children}
            </MotionNavigationMenuContentInner>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export type MotionNavigationMenuLinkProps = React.ComponentPropsWithRef<"a">;

function MotionNavigationMenuLink({
  className,
  onPointerEnter,
  onFocus,
  onClick,
  ...props
}: MotionNavigationMenuLinkProps) {
  const context = React.useContext(MotionNavigationMenuContext);
  const highlight = React.useContext(HighlightContext);

  return (
    <a
      {...props}
      data-slot="navigation-menu-link"
      className={cn(
        "data-[active=true]:text-accent-foreground hover:text-accent-foreground focus:text-accent-foreground focus-visible:ring-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground flex flex-col gap-1 rounded-sm p-2 text-sm transition-colors outline-none focus-visible:ring-[3px] focus-visible:outline-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (event.pointerType !== "touch") {
          highlight?.setNode(event.currentTarget);
        }
      }}
      onFocus={(event) => {
        onFocus?.(event);
        highlight?.setNode(event.currentTarget);
      }}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          context?.closeMenu();
        }
      }}
    />
  );
}

export type MotionNavigationMenuIndicatorProps = {
  className?: string;
};

function MotionNavigationMenuIndicator({
  className,
}: MotionNavigationMenuIndicatorProps) {
  const context = React.useContext(MotionNavigationMenuContext);
  const localRef = React.useRef<HTMLLIElement | null>(null);
  const [left, setLeft] = React.useState<number | null>(null);
  const isOpen = Boolean(context?.activeValue);
  const activeValue = context?.activeValue;

  React.useLayoutEffect(() => {
    if (!isOpen) {
      return;
    }

    const node = localRef.current;
    const root = node?.closest<HTMLElement>('[data-slot="navigation-menu"]');
    const list = node?.closest<HTMLElement>(
      '[data-slot="navigation-menu-list"]',
    );

    if (!root || !list) {
      return;
    }

    const update = () => {
      const activeTrigger = root.querySelector<HTMLElement>(
        '[data-slot="navigation-menu-trigger"][data-state="open"]',
      );
      const triggerRect = activeTrigger?.getBoundingClientRect();
      if (!triggerRect) {
        setLeft(null);
        return;
      }
      const listRect = list.getBoundingClientRect();
      setLeft(triggerRect.left + triggerRect.width / 2 - listRect.left);
    };

    update();
    const frame = requestAnimationFrame(update);

    if (typeof ResizeObserver === "undefined") {
      return () => cancelAnimationFrame(frame);
    }

    const observer = new ResizeObserver(update);
    observer.observe(list);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [activeValue, isOpen]);

  return (
    <motion.li
      ref={localRef}
      aria-hidden="true"
      data-slot="navigation-menu-indicator"
      initial={false}
      animate={{
        left: left ?? "50%",
        opacity: isOpen && left !== null ? 1 : 0,
      }}
      transition={context?.spring}
      className={cn(
        "pointer-events-none absolute top-full z-10 flex h-1.5 -translate-x-1/2 items-end justify-center overflow-hidden",
        className,
      )}
    >
      <span className="bg-border relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm shadow-md" />
    </motion.li>
  );
}

export {
  MotionNavigationMenu,
  MotionNavigationMenuList,
  MotionNavigationMenuItem,
  MotionNavigationMenuContent,
  MotionNavigationMenuTrigger,
  MotionNavigationMenuLink,
  MotionNavigationMenuIndicator,
  motionNavigationMenuTriggerStyle,
};
