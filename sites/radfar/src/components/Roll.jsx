/**
 * "Roll" text: on hover/focus of the closest link or button, the label slides up and
 * its duplicate slides in from below. Pure CSS effect; this component only emits
 * the markup the stylesheet expects.
 */
export function Roll({ text, children }) {
  const label = text ?? children;
  return (
    <span className="roll" data-text={label}>
      <span className="roll__t">{children ?? label}</span>
    </span>
  );
}
