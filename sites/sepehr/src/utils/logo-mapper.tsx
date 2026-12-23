import type { ComponentType } from "react";
import { IconCode } from "@tabler/icons-react";
import {
  AzureLogo,
  CSSIcon,
  CypressLogo,
  ExpressIcon,
  GraphQLLogo,
  HTMLIcon,
  JavascriptLogo,
  JestLogo,
  MarkdownLogo,
  MongoDBIcon,
  MotionLogo,
  NextLogo,
  NodeLogo,
  NuxtLogo,
  ReactLogo,
  ReduxLogo,
  SCSSIcon,
  StyledComponentsLogo,
  TailwindLogo,
  ThreeJSLogo,
  TypescriptLogo,
  ViteLogo,
  VueLogo,
  WebRTCLogo,
  WebpackLogo,
} from "@/icons/stack";

type Logo = ComponentType<{ className?: string }>;

const MAP: Record<string, Logo> = {
  react: ReactLogo,
  "next.js": NextLogo,
  nextjs: NextLogo,
  "tailwind css": TailwindLogo,
  tailwind: TailwindLogo,
  vue: VueLogo,
  "nuxt.js": NuxtLogo,
  nuxtjs: NuxtLogo,
  html5: HTMLIcon,
  css3: CSSIcon,
  typescript: TypescriptLogo,
  redux: ReduxLogo,
  graphql: GraphQLLogo,
  jest: JestLogo,
  cypress: CypressLogo,
  javascript: JavascriptLogo,
  azure: AzureLogo,
  webrtc: WebRTCLogo,
  webpack: WebpackLogo,
  sass: SCSSIcon,
  scss: SCSSIcon,
  express: ExpressIcon,
  "node.js": NodeLogo,
  nodejs: NodeLogo,
  mongodb: MongoDBIcon,
  "three.js": ThreeJSLogo,
  threejs: ThreeJSLogo,
  "styled components": StyledComponentsLogo,
  vite: ViteLogo,
  motion: MotionLogo,
  mdx: MarkdownLogo,
  markdown: MarkdownLogo,
};

export function getLogoForTechnology(name: string) {
  const Logo = MAP[name.toLowerCase()] ?? IconCode;
  return <Logo className="h-4 w-4 shrink-0" />;
}
