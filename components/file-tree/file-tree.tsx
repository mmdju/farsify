"use client";

import * as React from "react";
import {
  File,
  FileCode,
  FileCog,
  FileImage,
  FileJson,
  FileText,
  Folder,
  FolderOpen,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type FileTreeElement = {
  id: string;
  name: string;
  type?: "folder" | "file";
  children?: FileTreeElement[];
  icon?: React.ComponentType<{ className?: string }>;
  highlight?: boolean;
  defaultOpen?: boolean;
};

type HighlightBounds = {
  top: number;
  left: number;
  width: number;
  height: number;
};

type FileTreeCtx = {
  highlightColor: string;
  indentSize: number;
  showIcons: boolean;
  defaultOpenIds: Set<string>;
  reduce: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  highlightBounds: HighlightBounds | null;
  setHighlightBounds: React.Dispatch<
    React.SetStateAction<HighlightBounds | null>
  >;
};

const FileTreeContext = React.createContext<FileTreeCtx | null>(null);

function useFileTree() {
  const context = React.useContext(FileTreeContext);
  if (!context) {
    throw new Error("File tree parts must be used within <FileTree />");
  }
  return context;
}

type FolderCtx = {
  isOpen: boolean;
  toggle: () => void;
};

const FolderContext = React.createContext<FolderCtx | null>(null);

function useFolder() {
  const context = React.useContext(FolderContext);
  if (!context) {
    throw new Error("Folder parts must be used within a folder node");
  }
  return context;
}

const EXT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  tsx: FileCode,
  ts: FileCode,
  jsx: FileCode,
  js: FileCode,
  json: FileJson,
  md: FileText,
  mdx: FileText,
  png: FileImage,
  jpg: FileImage,
  jpeg: FileImage,
  svg: FileImage,
  webp: FileImage,
  config: FileCog,
  toml: FileCog,
  yaml: FileCog,
  yml: FileCog,
  env: FileCog,
};

function resolveFileIcon(
  name: string,
  custom?: React.ComponentType<{ className?: string }>,
): React.ComponentType<{ className?: string }> {
  if (custom) return custom;
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  return EXT_ICONS[ext] ?? File;
}

function highlightStyle(color: string, active?: boolean) {
  if (!active) return undefined;
  return { color: `color-mix(in oklab, ${color} 62%, var(--foreground))` };
}

function FileTreeHoverHighlight({ className }: { className?: string }) {
  const { highlightBounds, reduce } = useFileTree();

  return (
    <AnimatePresence>
      {highlightBounds ? (
        <motion.div
          aria-hidden="true"
          className={className}
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            top: highlightBounds.top,
            left: highlightBounds.left,
            width: highlightBounds.width,
            height: highlightBounds.height,
          }}
          exit={{ opacity: 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 500, damping: 40 }
          }
          style={{ position: "absolute", pointerEvents: "none", zIndex: 0 }}
        />
      ) : null}
    </AnimatePresence>
  );
}

function useHighlightTarget() {
  const { containerRef, setHighlightBounds } = useFileTree();
  const ref = React.useRef<HTMLDivElement>(null);

  const onMouseEnter = React.useCallback(() => {
    const element = ref.current;
    const container = containerRef.current;
    if (!element || !container) return;

    const containerRect = container.getBoundingClientRect();
    const elementRect = element.getBoundingClientRect();

    setHighlightBounds({
      top: elementRect.top - containerRect.top,
      left: elementRect.left - containerRect.left,
      width: elementRect.width,
      height: elementRect.height,
    });
  }, [containerRef, setHighlightBounds]);

  return { ref, onMouseEnter };
}

function FolderIcon({
  closeIcon,
  openIcon,
}: {
  closeIcon: React.ReactNode;
  openIcon: React.ReactNode;
}) {
  const { isOpen } = useFolder();
  const { reduce } = useFileTree();

  return (
    <span className="relative inline-flex size-[1.125rem] shrink-0">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={isOpen ? "open" : "close"}
          className="inline-flex"
          initial={reduce ? false : { scale: 0.5, opacity: 0, rotate: -15 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={
            reduce
              ? { opacity: 0 }
              : { scale: 0.5, opacity: 0, rotate: 15 }
          }
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 500, damping: 30, mass: 0.8 }
          }
        >
          {isOpen ? openIcon : closeIcon}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function FolderContent({ children }: { children: React.ReactNode }) {
  const { isOpen } = useFolder();
  const { reduce } = useFileTree();

  return (
    <AnimatePresence initial={false}>
      {isOpen ? (
        <motion.div
          initial={reduce ? false : { height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 500, damping: 40 }
          }
          style={{ overflow: "hidden" }}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function FileTreeFile({ node }: { node: FileTreeElement }) {
  const { highlightColor, showIcons } = useFileTree();
  const Icon = resolveFileIcon(node.name, node.icon);
  const highlightTarget = useHighlightTarget();

  return (
    <div
      ref={highlightTarget.ref}
      className="relative z-10"
      onMouseEnter={highlightTarget.onMouseEnter}
    >
      <div
        className="pointer-events-none flex items-center gap-2 rounded-lg p-2"
        style={highlightStyle(highlightColor, node.highlight)}
      >
        {showIcons ? (
          <span
            className="inline-flex shrink-0 text-muted-foreground"
            style={highlightStyle(highlightColor, node.highlight)}
          >
            <Icon className="size-4.5" />
          </span>
        ) : null}
        <span className="min-w-0 truncate text-sm">{node.name}</span>
      </div>
    </div>
  );
}

function FileTreeFolder({ node }: { node: FileTreeElement }) {
  const { defaultOpenIds, highlightColor, indentSize, showIcons } =
    useFileTree();
  const highlightTarget = useHighlightTarget();
  const [isOpen, setIsOpen] = React.useState(
    node.defaultOpen ?? defaultOpenIds.has(node.id),
  );
  const toggle = React.useCallback(() => setIsOpen((open) => !open), []);

  return (
    <FolderContext.Provider value={{ isOpen, toggle }}>
      <div data-value={node.id} className="relative z-10">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={toggle}
          className="w-full rounded-lg text-start outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-muted-foreground"
        >
          <div
            ref={highlightTarget.ref}
            onMouseEnter={highlightTarget.onMouseEnter}
          >
            <div
              className="pointer-events-none flex items-center gap-2 p-2"
              style={highlightStyle(highlightColor, node.highlight)}
            >
              {showIcons ? (
                <span
                  className="inline-flex shrink-0 text-muted-foreground"
                  style={highlightStyle(highlightColor, node.highlight)}
                >
                  <FolderIcon
                    closeIcon={<Folder className="size-4.5" />}
                    openIcon={<FolderOpen className="size-4.5" />}
                  />
                </span>
              ) : null}
              <span className="min-w-0 truncate text-sm">{node.name}</span>
            </div>
          </div>
        </button>
        <div
          className="relative ms-6 before:absolute before:inset-y-0 before:-start-2 before:w-px before:bg-border"
          style={indentSize !== 24 ? { marginInlineStart: indentSize } : undefined}
        >
          <FolderContent>
            {(node.children ?? []).map((child) => (
              <FileTreeNode key={child.id} node={child} />
            ))}
          </FolderContent>
        </div>
      </div>
    </FolderContext.Provider>
  );
}

function FileTreeNode({ node }: { node: FileTreeElement }) {
  if (node.type === "folder") {
    return <FileTreeFolder node={node} />;
  }
  return <FileTreeFile node={node} />;
}

export type FileTreeProps = {
  elements: FileTreeElement[];
  className?: string;
  highlightColor?: string;
  indentSize?: number;
  showIcons?: boolean;
  defaultOpenIds?: string[];
};

const NO_OPEN_IDS: string[] = [];

export function FileTree({
  elements,
  className,
  highlightColor = "#22c55e",
  indentSize = 24,
  showIcons = true,
  defaultOpenIds = NO_OPEN_IDS,
}: FileTreeProps) {
  const reduce = Boolean(useReducedMotion());
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [highlightBounds, setHighlightBounds] =
    React.useState<HighlightBounds | null>(null);
  const defaultOpenIdSet = React.useMemo(
    () => new Set(defaultOpenIds),
    [defaultOpenIds],
  );

  return (
    <FileTreeContext.Provider
      value={{
        highlightColor,
        indentSize,
        showIcons,
        defaultOpenIds: defaultOpenIdSet,
        reduce,
        containerRef,
        highlightBounds,
        setHighlightBounds,
      }}
    >
      <div
        className={cn(
          "overflow-hidden rounded-xl border border-border bg-accent",
          className,
        )}
      >
        <div
          ref={containerRef}
          className="relative isolate w-full p-2"
          onMouseLeave={() => setHighlightBounds(null)}
        >
          <FileTreeHoverHighlight className="rounded-lg border border-border bg-foreground/10" />
          {elements.map((node) => (
            <FileTreeNode key={node.id} node={node} />
          ))}
        </div>
      </div>
    </FileTreeContext.Provider>
  );
}
