import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { MotionConfig } from "motion/react";
import App from "./App";
import { ThemeProvider } from "@/lib/theme";

/** Renders one route to HTML for the build; the browser hydrates it. */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </MotionConfig>
      </ThemeProvider>
    </StrictMode>,
  );
}

/* the build script reads these from the compiled bundle */
export { prerenderPaths } from "@/lib/routes";
export { pageMeta } from "@/lib/meta";
export { siteUrl } from "@/data/site";
