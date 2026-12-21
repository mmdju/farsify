# Voice Call

A voice room card with gradient avatars: press join and your avatar pops into the row, a sound wave circles the active speaker, and mute and more buttons appear.

- **Category:** Cards & Surfaces
- **Interaction:** Click / Keyboard
- **Dependencies:** `lucide-react`, `motion`
- **Live preview:** [https://farsifyui.ir/components/voice-call](https://farsifyui.ir/components/voice-call)
- **Install ID:** `voice-call`

## Install

```bash
npx shadcn@latest add @farsify/voice-call
```

Or copy `components/voice-call/voice-call.tsx` and `components/voice-call/voice-call.css` from this repository into your project.

## Usage

```tsx
"use client";

import { VoiceCall } from "@/components/farsify/voice-call";

export function TeamCall() {
  return <VoiceCall />;
}

// ---------- نمونه‌های بیشتر ----------
<VoiceCall
  title="ویس کال تیم"
  participants={[
    { name: "آیدا", hue: 268 },
    { name: "رضا", hue: 168 },
    { name: "سارا", hue: 322 },
  ]}
  youName="تو"
  width={380}
  radius={28}
  speakerIntervalMs={2200}
  onJoinedChange={(joined) => console.log(joined)}
  onMutedChange={(muted) => console.log(muted)}
/>
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `title` | `string` | `'Voice call'` | — | Text of the card heading. |
| `participants` | `VoiceCallParticipant[]` | `[{"name":"Aida","hue":268},{"name":"Reza","hue":168}]` | — | The other people in the room; each has a `name` and an optional `hue` for its gradient. |
| `youName` | `string` | `'You'` | — | The name shown under your orb after joining. |
| `joinLabel` | `string` | `'Join voice call'` | — | Main button text before joining. |
| `leaveLabel` | `string` | `'Leave'` | — | Main button text after joining. |
| `width` | `number` | `340` | — | Card width in pixels; at least 240 and it narrows on narrower frames. |
| `radius` | `number` | `24` | — | Corner radius of the card in pixels. |
| `speakerIntervalMs` | `number` | `1700` | — | Interval between speaker marker moves in milliseconds; at least 300. |
| `defaultJoined` | `boolean` | `false` | — | Start already joined to the room; changing it after mount has no effect on the current state. |
| `showMoreButton` | `boolean` | `true` | — | Show the round more-options button next to mute and leave. |
| `onJoinedChange` | `(joined: boolean) => void` | — | — | Runs with the new state when joining or leaving. |
| `onMutedChange` | `(muted: boolean) => void` | — | — | Runs when mute is toggled, including when it resets on leaving. |
| `onMoreClick` | `() => void` | — | — | Called when the more-options button is pressed, so you can open your own menu. |
| `autoPreview` | `boolean` | `false` | — | Demo mode - joins, mutes and leaves on its own. Leave it off in normal use. |
| `className` | `string` | — | — | Extra class on the card. |

## Tips

- Pass any number of guests as `{ name, hue? }`; the row wraps to another line when space runs out.
- Each orb's gradient color is built from its `hue` in degrees; close numbers give similar colors.
- With `defaultJoined` you can show the room already full; connect `onJoinedChange` to keep it in sync with your app.
- Mute only affects your own orb, and when the speaker marker is on you it returns to the first person.
- Keep `speakerIntervalMs` at 300 or more; smaller values are clamped to 300.

