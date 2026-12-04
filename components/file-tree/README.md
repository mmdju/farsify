# File Tree

An animated file explorer with spring folder expand/collapse, a hover highlight that glides between rows, and automatic file-type icons.

- **Category:** Navigation
- **Interaction:** Click / Hover / Keyboard
- **Dependencies:** `clsx`, `lucide-react`, `motion`, `tailwind-merge`
- **Live preview:** [https://farsifyui.ir/components/file-tree](https://farsifyui.ir/components/file-tree)
- **Install ID:** `file-tree`

## Install

```bash
npx shadcn@latest add @farsify/file-tree
```

Or copy `components/file-tree/file-tree.tsx` from this repository into your project.

## Usage

```tsx
"use client";

import { FileTree, type FileTreeElement } from "@/components/farsify/file-tree";

const files: FileTreeElement[] = [
  {
    id: "app",
    name: "app",
    type: "folder",
    children: [
      { id: "page", name: "page.tsx" },
      { id: "layout", name: "layout.tsx" },
    ],
  },
  {
    id: "content",
    name: "محتوا",
    type: "folder",
    children: [{ id: "about", name: "درباره.md" }],
  },
  { id: "package", name: "package.json" },
];

export function ProjectFiles() {
  return (
    <FileTree
      elements={files}
      defaultOpenIds={["app", "content"]}
      defaultSelectedId="about"
      onSelect={(node) => console.log(node.id)}
    />
  );
}

// ---------- نمونه‌های بیشتر ----------
export function CompactFiles() {
  return (
    <FileTree
      elements={files}
      size="sm"
      rowPadding={6}
      showIcons={false}
      showGuides={false}
      indentSize={16}
    />
  );
}

```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `elements` | `FileTreeElement[]` | `—` | — | Tree nodes to render; `id` must be unique and `name` is the visible label. |
| `className` | `string` | `—` | — | Extra class for the root box. |
| `highlightColor` | `string` | `"#22c55e"` | — | Base color for nodes marked `highlight`, mixed with the theme foreground to stay readable in both themes. |
| `indentSize` | `number` | `24` | — | Horizontal indent per nesting level, in pixels. |
| `rowPadding` | `number` | `8` | — | Padding inside each row, in pixels. |
| `corner` | `number` | `12` | — | Corner radius of the root frame, in pixels. |
| `size` | `"sm" \| "md" \| "lg"` (`sm` · `md` · `lg`) | `"md"` | — | Text and icon size of the rows. |
| `showIcons` | `boolean` | `true` | — | Renders the file and folder icons. |
| `showGuides` | `boolean` | `true` | — | Draw the vertical guide line for each nesting level. |
| `defaultOpenIds` | `string[]` | `[]` | — | Folder ids that start expanded. |
| `selectedId` | `string` | `—` | — | Id of the selected file; controlled mode. |
| `defaultSelectedId` | `string` | `—` | — | File selected on first render, uncontrolled mode. |
| `onSelect` | `(node: FileTreeElement) => void` | `—` | — | Called when a file is selected. |
| `surfaceColor` | `string` | `theme` | — | Frame surface; follows the theme when omitted. |
| `textColor` | `string` | `theme` | — | File name color; follows the theme when omitted. |
| `autoPreview` | `boolean` | `false` | — | Site preview only: opens and closes the folders in order. |

## Tips

- Folders start closed: pass folder ids through `defaultOpenIds`, or set `defaultOpen` on a single node.
- Highlighted names are mixed with the theme foreground, so a medium color such as the default green reads on both a light and a dark plate.
- The component draws the tree only; put it inside a fixed-height scrollable parent when the list can outgrow the layout.
- File names are truncated with an ellipsis, so long paths never widen the column.
- The automatic icon comes from the file extension; pass `icon` on a node to use your own component instead.
- Every file is a button: control the choice with `selectedId` or start from `defaultSelectedId` and read selections from `onSelect`.
- `rowPadding` and `size` build the row height; for a compact tree use `sm` with little padding.
- With `showGuides={false}` the vertical lines disappear and the tree reads flatter.

