import type { Config } from "tailwindcss";
import designTokens from "./tokens/design-tokens.json" assert { type: "json" };
import type { PartialDesignTokens } from "@/types/design-tokens";

const t = (designTokens as any).tokens as PartialDesignTokens & {
  typography?: any;
};
const layout = (designTokens as any).layout ?? {};

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: (t as any)?.colors?.primary?.hex ?? "#FFD54F",
        "primary-dark": (t as any)?.colors?.primary_dark?.hex ?? "#FFCA28",
        "bg-start": (t as any)?.colors?.bg_start?.hex ?? "#F7F9FB",
        "bg-end": (t as any)?.colors?.bg_end?.hex ?? "#FFF8E5",
        "text-primary": (t as any)?.colors?.text_primary?.hex ?? "#1F2933",
        "text-secondary": (t as any)?.colors?.text_secondary?.hex ?? "#6B7280",
        muted: (t as any)?.colors?.muted?.hex ?? "#9CA3AF",
        error: (t as any)?.colors?.error?.hex ?? "#E85959",
        success: (t as any)?.colors?.success?.hex ?? "#2F9E44",
        border: (t as any)?.colors?.border?.rgba ?? "rgba(16,24,40,0.06)",
        // aliases from tailwindExampleMapping for convenience
        "son-primary": (t as any)?.colors?.primary?.hex ?? "#FFD54F",
        "son-primary-dark": (t as any)?.colors?.primary_dark?.hex ?? "#FFCA28",
        "son-bg-start": (t as any)?.colors?.bg_start?.hex ?? "#F7F9FB",
        "son-bg-end": (t as any)?.colors?.bg_end?.hex ?? "#FFF8E5",
        "son-text": (t as any)?.colors?.text_primary?.hex ?? "#1F2933",
        "son-muted": (t as any)?.colors?.muted?.hex ?? "#9CA3AF",
      },
      borderRadius: {
        sm: `${(t as any)?.radii?.sm ?? 8}px`,
        md: `${(t as any)?.radii?.md ?? 12}px`,
        lg: `${(t as any)?.radii?.lg ?? 16}px`,
        xl: `${(t as any)?.radii?.xl ?? 24}px`,
        pill: `${(t as any)?.radii?.pill ?? 9999}px`,
      },
      boxShadow: {
        card: (t as any)?.shadows?.card ?? "0px 4px 12px rgba(16,24,40,0.08)",
        elevation1:
          (t as any)?.shadows?.elevation_1 ?? "0px 1px 3px rgba(16,24,40,0.05)",
        elevation2:
          (t as any)?.shadows?.elevation_2 ??
          "0px 8px 24px rgba(16,24,40,0.08)",
      },
      spacing: Object.fromEntries(
        Object.entries((t as any)?.spacing ?? {}).map(([k, v]) => [k, `${v}px`])
      ),
      fontFamily: {
        sans: ((t as any)?.typography?.fontStack ?? "Inter, system-ui")
          .split(",")
          .map((s: string) => s.trim()),
      },
      fontSize: {
        h1: `${(t as any)?.typography?.scale?.h1?.sizeRem ?? 2.25}rem`,
        h2: `${(t as any)?.typography?.scale?.h2?.sizeRem ?? 1.75}rem`,
        h3: `${(t as any)?.typography?.scale?.h3?.sizeRem ?? 1.25}rem`,
        body: `${(t as any)?.typography?.scale?.body?.sizeRem ?? 1}rem`,
        small: `${(t as any)?.typography?.scale?.small?.sizeRem ?? 0.875}rem`,
      },
      lineHeight: {
        h1: (t as any)?.typography?.scale?.h1?.lineHeight ?? 1.2,
        h2: (t as any)?.typography?.scale?.h2?.lineHeight ?? 1.25,
        h3: (t as any)?.typography?.scale?.h3?.lineHeight ?? 1.3,
        body: (t as any)?.typography?.scale?.body?.lineHeight ?? 1.45,
        small: (t as any)?.typography?.scale?.small?.lineHeight ?? 1.4,
      },
      letterSpacing: {
        h1: (t as any)?.typography?.scale?.h1?.letterSpacing ?? "-0.02em",
      },
      backgroundImage: {
        "left-pane-gradient": `linear-gradient(180deg, ${
          (t as any)?.colors?.bg_start?.hex ?? "#F7F9FB"
        } 0%, ${(t as any)?.colors?.bg_end?.hex ?? "#FFF8E5"} 100%)`,
      },
      container: {
        center: true,
        screens: {
          xs: `${(layout as any)?.breakpointsPx?.xs ?? 360}px`,
          sm: `${(layout as any)?.breakpointsPx?.sm ?? 640}px`,
          md: `${(layout as any)?.breakpointsPx?.md ?? 920}px`,
          lg: `${(layout as any)?.breakpointsPx?.lg ?? 1200}px`,
          xl: `${(layout as any)?.breakpointsPx?.xl ?? 1440}px`,
        },
        padding: {
          DEFAULT: `${
            (layout as any)?.splitScreen?.leftPane?.padding?.desktop ?? 48
          }px`,
          sm: `${
            (layout as any)?.splitScreen?.leftPane?.padding?.mobile ?? 24
          }px`,
        },
      },
    },
  },
  plugins: [],
};
export default config;
