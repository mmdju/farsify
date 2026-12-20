# Voice Call

A voice-call room card with generative gradient avatars: pressing join pops your orb into the row while the others spring aside, a sound wave marks whoever is speaking, and mute, more-options and leave buttons appear once you are in.

- **Category:** Cards & Surfaces
- **Interaction:** Click / Keyboard
- **Dependencies:** `@outpacelabs/avatars`, `lucide-react`, `motion`
- **Live preview:** [https://farsifyui.ir/components/voice-call](https://farsifyui.ir/components/voice-call)
- **Install ID:** `voice-call`

## Install

```bash
npx shadcn@latest add @farsify/voice-call
```

This component renders its avatars with `@outpacelabs/avatars`; the shadcn CLI installs it from `meta.json`, or run `npm install @outpacelabs/avatars` yourself.

Or copy `components/voice-call/voice-call.tsx` and `components/voice-call/voice-call.css` from this repository into your project.

## Usage

```tsx
"use client";

import { VoiceCall } from "@/components/farsify/voice-call";

export function TeamCall() {
  return <VoiceCall />;
}

// ---------- نمونه‌های بیشتر ----------
export function CustomRoom() {
  return (
    <VoiceCall
      title="ویس کال تیم طراحی"
      participants={[
        { name: "آیدا", hue: 268 },
        { name: "رضا", hue: 168 },
        { name: "نگار", hue: 322 },
      ]}
      youName="ممد"
      joinLabel="بپر داخل"
      leaveLabel="قطع کن"
      width={380}
      radius={28}
      speakerIntervalMs={2200}
      onMoreClick={() => console.log("open options")}
      onJoinedChange={(joined) => console.log("joined", joined)}
    />
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `title` | `string` | `'Voice call'` | — | Text shown in the card header. |
| `participants` | `VoiceCallParticipant[]` | — | — | The other people in the room; each has a `name` and an optional `hue` in degrees for its gradient. Without one, hues cycle through a fallback palette. Defaults to two sample participants. |
| `youName` | `string` | `'You'` | — | Name shown under the avatar that joins the room when you press join. |
| `joinLabel` | `string` | `'Join voice call'` | — | Label of the main button before joining. |
| `leaveLabel` | `string` | `'Leave'` | — | Label of the main button while joined. |
| `width` | `number` | `340` | — | Card width in pixels, clamped to at least 240; the card still shrinks to fit its container. |
| `radius` | `number` | `24` | — | Corner radius of the card in pixels, clamped to at least 0. |
| `speakerIntervalMs` | `number` | `1700` | — | Milliseconds between the speaking marker moving to another participant; values below 300 are clamped to 300. |
| `defaultJoined` | `boolean` | `false` | — | Whether the room starts with you already joined. Changing it after mount does not change the current state. |
| `showMoreButton` | `boolean` | `true` | — | Whether the round more-options button appears beside the mute and leave buttons while joined. |
| `onJoinedChange` | `(joined: boolean) => void` | — | — | Called with the new joined state whenever you press join or leave. |
| `onMutedChange` | `(muted: boolean) => void` | — | — | Called with the new muted state whenever mute is toggled, including being reset to `false` on leave. |
| `onMoreClick` | `() => void` | — | — | Called when the more-options button is pressed, so you can open your own menu. |
| `className` | `string` | — | — | Extra class for the root card. |

## Tips

- Pass `participants` as any number of `{ name, hue? }` entries; the row wraps onto another line when the orbs no longer fit, and `youName` joins with the fixed peach hue.
- Use `onJoinedChange` and `onMutedChange` to mirror the call state in a parent, or set `defaultJoined` to start with the room already joined.
- Wire `onMoreClick` to open your own options menu; the button is rendered whenever you are joined and `showMoreButton` is on.
- `width` is clamped to at least 240 and `radius` to at least 0, while the card stays fluid inside narrow containers such as a 390px screen.
- Keep `speakerIntervalMs` at or above 300; while muted, the speaking marker skips your avatar and returns to the first participant if it was on you.
- With `prefers-reduced-motion`, the layout spring, avatar scale and wave animations are replaced by instant changes; labels default to Persian and can be overridden with `title`, `youName`, `joinLabel` and `leaveLabel`.
