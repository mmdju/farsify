# File Tree

An animated file explorer with spring folder expand/collapse, a hover highlight that glides between rows, and automatic file-type icons.

- **Category:** Showcase
- **Interaction:** Click / Hover / Keyboard
- **Dependencies:** `motion`, `lucide-react`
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
    id: "src",
    name: "src",
    type: "folder",
    children: [
      {
        id: "src/components",
        name: "components",
        type: "folder",
        children: [
          { id: "src/components/button", name: "button.tsx" },
          { id: "src/components/card", name: "card.tsx", highlight: true },
        ],
      },
      { id: "src/app", name: "app.tsx" },
    ],
  },
  { id: "package", name: "package.json" },
  { id: "readme", name: "README.md" },
];

export function ProjectFiles() {
  return <FileTree elements={files} defaultOpenIds={["src", "src/components"]} />;
}

// ---------- examples ----------
export function QuietTree() {
  return (
    <FileTree
      elements={files}
      showIcons={false}
      indentSize={18}
      highlightColor="#e5484d"
    />
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `elements` | `FileTreeElement[]` | — | ✓ | Tree nodes to render; `id` must be unique and `name` is the visible label. |
| `className` | `string` | — | — | Extra class for the root box. |
| `highlightColor` | `string` | `"#22c55e"` | — | Base color for nodes marked `highlight`, mixed with the theme foreground to stay readable in both themes. |
| `indentSize` | `number` | `24` | — | Horizontal indent per nesting level, in pixels. |
| `showIcons` | `boolean` | `true` | — | Renders the file and folder icons. |
| `defaultOpenIds` | `string[]` | `[]` | — | Folder ids that start expanded. |

Each node takes `id`, `name`, an optional `type` (`"folder"` for a branch), `children`, a custom `icon`, `highlight` and `defaultOpen`.

## Tips

- Folders start closed: pass folder ids through `defaultOpenIds`, or set `defaultOpen` on a single node.
- Highlighted names are mixed with the theme foreground, so a medium color such as the default green reads on both a light and a dark plate.
- The component draws the tree only; put it inside a fixed-height scrollable parent when the list can outgrow the layout.
- File names are truncated with an ellipsis, so long paths never widen the column.
- The automatic icon comes from the file extension; pass `icon` on a node to use your own component instead.
