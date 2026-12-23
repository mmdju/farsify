import { useEffect, useState } from "react";
import { IconMoon, IconSun } from "@tabler/icons-react";
import { ui } from "@/data/site";
import { useTheme } from "@/lib/theme";

export function ModeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  /* The saved theme is only known in the browser, so the label catches up after
   * mount; the server always writes the light label. */
  const [label, setLabel] = useState<string>(ui.a11y.darkMode);
  useEffect(() => setLabel(dark ? ui.a11y.lightMode : ui.a11y.darkMode), [dark]);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="relative flex size-10 items-center justify-center rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800"
    >
      <IconSun
        className="absolute size-4 text-neutral-700 transition-all duration-300 dark:rotate-90 dark:opacity-0"
        stroke={1.7}
      />
      <IconMoon
        className="absolute size-4 -rotate-90 text-neutral-700 opacity-0 transition-all duration-300 dark:rotate-0 dark:text-neutral-200 dark:opacity-100"
        stroke={1.7}
      />
    </button>
  );
}
