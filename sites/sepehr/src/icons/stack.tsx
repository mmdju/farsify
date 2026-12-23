import type { ComponentType } from "react";
import {
  IconBrandAzure,
  IconBrandCss3,
  IconBrandCypress,
  IconBrandFramerMotion,
  IconBrandGraphql,
  IconBrandHtml5,
  IconBrandJavascript,
  IconBrandMongodb,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandNuxt,
  IconBrandReact,
  IconBrandRedux,
  IconBrandSass,
  IconBrandTailwind,
  IconBrandThreejs,
  IconBrandTypescript,
  IconBrandVite,
  IconBrandVue,
  IconBox,
  IconBroadcast,
  IconMarkdown,
  IconPalette,
  IconServer,
  IconTestPipe,
} from "@tabler/icons-react";

/** turn a tabler icon into a small coloured brand glyph */
function brand(
  Icon: ComponentType<{ className?: string; stroke?: number; color?: string }>,
  color: string,
) {
  return function Brand({ className = "h-4 w-4" }: { className?: string }) {
    return <Icon className={className} stroke={1.6} color={color} />;
  };
}

export const ReactLogo = brand(IconBrandReact, "#61dafb");
export const NextLogo = brand(IconBrandNextjs, "#8a8a8a");
export const TailwindLogo = brand(IconBrandTailwind, "#38bdf8");
export const VueLogo = brand(IconBrandVue, "#41b883");
export const NuxtLogo = brand(IconBrandNuxt, "#059669");
export const HTMLIcon = brand(IconBrandHtml5, "#e34f26");
export const CSSIcon = brand(IconBrandCss3, "#1572b6");
export const TypescriptLogo = brand(IconBrandTypescript, "#3178c6");
export const ReduxLogo = brand(IconBrandRedux, "#764abc");
export const GraphQLLogo = brand(IconBrandGraphql, "#e10098");
export const JestLogo = brand(IconTestPipe, "#ef4444");
export const CypressLogo = brand(IconBrandCypress, "#69d3a7");
export const JavascriptLogo = brand(IconBrandJavascript, "#ca8a04");
export const AzureLogo = brand(IconBrandAzure, "#0078d4");
export const WebRTCLogo = brand(IconBroadcast, "#0f9b8e");
export const WebpackLogo = brand(IconBox, "#8dd6f9");
export const SCSSIcon = brand(IconBrandSass, "#cc6699");
export const ExpressIcon = brand(IconServer, "#5fa04e");
export const NodeLogo = brand(IconBrandNodejs, "#5fa04e");
export const MongoDBIcon = brand(IconBrandMongodb, "#47a248");
export const ThreeJSLogo = brand(IconBrandThreejs, "#8a8a8a");
export const StyledComponentsLogo = brand(IconPalette, "#db7093");
export const ViteLogo = brand(IconBrandVite, "#646cff");
export const MotionLogo = brand(IconBrandFramerMotion, "#7c5cff");
export const MarkdownLogo = brand(IconMarkdown, "#94a3b8");

