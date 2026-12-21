# Label Input

A floating-label field whose label doubles as its placeholder until focus or text lifts it into a notch in the top edge, with a small hop, a darker outline and the top line parting from its middle; password fields add a blurred eye toggle and preview mode keeps a showcase field quiet on touch.

- **Category:** Fields & Pickers
- **Interaction:** Click / Keyboard
- **Dependencies:** `lucide-react`
- **Live preview:** [https://farsifyui.ir/components/label-input](https://farsifyui.ir/components/label-input)
- **Install ID:** `label-input`

## Install

```bash
npx shadcn@latest add @farsify/label-input
```

Or copy `components/label-input/label-input.tsx` and `components/label-input/label-input.css` from this repository into your project.

## Usage

```tsx
"use client";

import { LabelInput } from "@/components/farsify/label-input";

export function EmailField() {
  return <LabelInput type="email" name="email" autoComplete="email" />;
}

export function PasswordField() {
  return (
    <LabelInput
      type="password"
      name="password"
      autoComplete="current-password"
      corner={20}
      width={300}
      onChange={(value) => console.log(value)}
      onRevealChange={(shown) => console.log(shown)}
    />
  );
}
```

## Props

| Prop | Type | Default | Required | Description |
| --- | --- | --- | --- | --- |
| `type` | `"text" \| "email" \| "password"` | `'email'` | — | Which field the input is: `email`, `password` or `text`; it picks the input's HTML type, its default label and whether the reveal eye appears. |
| `label` | `string` | `'Email'` | — | Floating label shown inside the field and lifted into the top edge; defaults to the matching label for `type` (Email, Password or Text). |
| `name` | `string` | — | — | Form field name; in showcase mode the input is named `search-preview` instead. |
| `id` | `string` | — | — | Input id and the label's `htmlFor` target; generated when omitted. |
| `value` | `string` | — | — | Controlled text value; without it the field keeps its own state. |
| `defaultValue` | `string` | — | — | Starting text when uncontrolled; changing it after mount does not change the current value. |
| `onChange` | `(value: string) => void` | — | — | Called with the field's next text on every keystroke. |
| `onFocus` | `() => void` | — | — | Called when the field receives focus. |
| `onBlur` | `() => void` | — | — | Called when the field loses focus. |
| `onRevealChange` | `(shown: boolean) => void` | — | — | Called when the eye button switches the password between masked and visible. |
| `required` | `boolean` | `false` | — | Marks the input as required for form validation and assistive technology. |
| `disabled` | `boolean` | `false` | — | Disables typing, focus and the eye button, and dims the field. |
| `readOnly` | `boolean` | `false` | — | Makes the text read-only while keeping the field focusable and the label lifting. |
| `autoComplete` | `string` | `'off'` | — | Autocompletion hint for real forms; showcase mode always forces `off` and adds ignore markers for password managers. |
| `corner` | `number` | `20` | — | Field corner radius in pixels, clamped between 0 and 26 so half the height is a pill. |
| `width` | `number` | `280` | — | Field width in pixels, clamped between 200 and 480; the height stays 52. |
| `showcase` | `boolean` | `false` | — | Preview mode: keeps the field a plain text input, disables autofill hints, masks a password with text security, and suppresses the on-screen keyboard on coarse pointers. |
| `showPasswordLabel` | `string` | `'Show password'` | — | Accessible label of the eye button while the password is masked. |
| `hidePasswordLabel` | `string` | `'Hide password'` | — | Accessible label of the eye button while the password is visible. |
| `className` | `string` | — | — | Extra class for the root wrapper. |

## Tips

- Use `type="password"` for a secret field: the label defaults to the matching password word, an eye button appears at the end side, and the input switches between masked and visible without losing focus.
- Pass `label` to override the default text for the chosen type; labels with Persian or Arabic script are animated word by word so letters keep joining, while Latin labels hop letter by letter.
- `corner` runs from 0 to 26 px — half the 52 px height is a pill — and `width` clamps between 200 and 480 px while height stays 52 px.
- Without `value` the field keeps its own text from `defaultValue`; pass `value` and `onChange` to control it. Changing `type` clears the internal text and hides the password so an email is never left inside a password field.
- Showcase mode is for previews and feeds: it keeps the input as `text`, masks a hidden password with `-webkit-text-security`, adds password-manager ignore attributes and suppresses the touch keyboard on coarse pointers; leave it off for real forms.
- `disabled` dims the field and blocks typing, focus and the eye button; `readOnly` keeps focus and the lifted label but blocks edits; `required` sets the native validation attribute.
- Set `autoComplete` for real forms (for example `current-password` or `email`); showcase mode always forces it off. `id` and `name` pass through to the input when you need external labels or form submission.
- `onChange` receives the next string on every keystroke; `onFocus`, `onBlur` and `onRevealChange(shown)` let a parent follow interaction and password visibility.
- The outline starts as a grey hairline, gets a step darker once filled and becomes full ink with a 1.5 px stroke on focus; the gap only opens once the label lifts, and the label is linked to the input with `htmlFor` while the SVG ring is hidden from assistive technology.
- With `prefers-reduced-motion` the hop and blur reveal are disabled and transitions shorten; the eye button keeps a visible ring-token focus outline for keyboard use.

## Design notes

- **One thing moves.** The outline is always whole: focus only changes its ink and opens the gap. The label is the event, and the line makes room for it — drawing the outline out of the notch on every focus would make a field that is focused dozens of times a day feel like it is performing. The gap is two short paths across the notch, each running from the middle to one side; a dash pattern of `1 2` on a `pathLength` of 1 with a negative offset retracts them from the middle outward, so the top edge parts under the label rather than fading.
- **Geometry.** The box is 52 px tall and 280 px wide by default, with `corner` clamped between 0 and 26 px (half the height is a pill) and `width` clamped between 200 and 480 px. The stroke is inset by 0.75 px so half of a 1 px hairline sits inside the box and none is clipped by the SVG edge. The label starts at `max(14, corner + 4)` from the start edge so it never opens inside a corner curve; the notch starts at `max(corner * 0.6, label start - 5)`, and its end is the measured label width times the lifted scale 0.78 plus 5 px. For tiny radii at or below the inset, the paths fall back to square corners. The label width is measured with `offsetWidth` in a layout effect and watched with a `ResizeObserver` so a late webfont or label change reopens the notch to fit.
- **Mirrored for RTL.** The root sets `dir="rtl"`. The SVG ring is flipped with `scaleX(-1)`, which keeps the path maths in one coordinate system while mirroring the notch and arcs; the label is anchored to the right at the same inset, scales around `right center`, and the input uses the same start padding. The password eye sits on the inline end, 10 px from the left edge in RTL, with 48 px of end padding reserved for it. Persian or Arabic labels are split by word and joined with real spaces so the letters keep their joining shapes; Latin labels keep the letter-by-letter hop.
- **The lift and the hop.** At rest the label is centred in the field with `translateY(-50%)`; lifting moves it up by 26 px (half the height) so its centre lands on the top edge and scales it to 0.78 around its start edge, with a 420 ms cubic-bezier(0.22, 1, 0.36, 1) transform. On focus each part hops 3 px up at 38% and settles over 460 ms, 24 ms apart. Line-height is 1.5 and tracking is zero for Persian legibility; the lifted label uses the muted ink token, the resting label a lighter local mix, and focus brings both the label and the 1.5 px stroke to full foreground ink. Emptying the field while blurred settles the label back and closes the gap.
- **Outline states.** The hairline at rest is a local mix of foreground into the card (40%), the focused stroke is full foreground at 1.5 px, and a filled blurred field steps darker (52%) before focus — the intermediate state the design notes call for. Stroke and width transition over 220 ms; the gap's dash offset takes 420 ms on the same easing as the label lift, so the line parts in step with the word.
- **Input, masking and showcase.** The input covers the box with transparent background and inherits the UI font, 16 px text, zero tracking and foreground ink. Password mode switches the native type between `password` and `text` in real use; the eye toggle also flips a `data-flip` 0/1 attribute so the field plays a 260 ms blur-and-opacity reveal, with two keyframe names so a second press restarts it. Showcase mode is for previews and feeds: it forces the input type to `text`, masks a hidden secret with `-webkit-text-security: disc`, names the field `search-preview`, adds `data-1p-ignore`, `data-lpignore`, `data-bwignore` and `data-form-type="other"` against password managers, and on coarse pointers sets `inputMode="none"` so tapping the field does not throw up a mobile keyboard. Real forms keep the real types and can pass `autoComplete` (showcase always forces it off).
- **The eye button and focus.** Two lucide icons share one grid cell and trade places with opacity, a 0.7 scale and a 2 px blur over 220 ms. Pressing the button prevents the pointer default on pointer-down so focus stays in the input — the eye toggles what is typed, not where you are — and it has its own ring-token `:focus-visible` outline for keyboard users. Its label switches between the show and hide strings, which default to Persian copy and can be overridden.
- **Form state.** Without `value` the field owns its text from `defaultValue` and clears it (and hides the password) whenever `type` changes, so an email is never left in a password field; with `value` the parent owns the text and receives every keystroke through `onChange`. `required`, `disabled` and `readOnly` map to the native attributes; disabling dims the whole field to 55% opacity and disables the eye. `id` drives both the input and its `label`'s `htmlFor`, generated with `useId` when omitted, while `name`, `onFocus`, `onBlur` and `onRevealChange` cover form submission and parent feedback.
- **Theme tokens.** The stylesheet reads the project's semantic tokens: foreground maps the ink and fill-on values, card maps the slab colour, muted-foreground maps the lifted ink level, and `--ring` supplies the eye's focus outline; the UI font is inherited. Everything else lives in local `--lbi-*` variables on the root — the resting label mix, the two edge mixes and the focus ring alias — so nothing leaks out. The field has no fill, only its outline, and the 1 px hairline uses the card colour in its mix so it reads on both light and dark grounds.
- **Motion and accessibility.** `prefers-reduced-motion` turns off the label hop and field blur animations and shortens transitions to 160 ms; the eye's transitions shrink to 1 ms and its press scale is removed. The label is a real `<label>` linked to the input, the SVG ring is `aria-hidden`, and the eye is a native button. The component file is comment-free; these notes carry the reasoning behind its numbers and curves.
