/**
 * Curated custom theme palettes. Pure data: this module is imported by the
 * Host boot transform (pre-paint color scheme) and the browser theme registry
 * (built-in themes), so it must stay Node-safe and free of DOM imports.
 *
 * Every theme overrides the same alias-token surface — backgrounds, borders,
 * brand, text labels, state colors, sidebar chrome, composer surfaces, and
 * interactive fills — as inline CSS variables on body, layered over the base
 * light/dark palettes from styles/design-platform.css.
 */
import type { ThemeDefinition, ThemeTokens } from './theme-settings.ts'

/** One curated palette before it is projected onto alias tokens. */
interface PaletteSeed {
  /** Base palette this theme builds on. */
  scheme: 'light' | 'dark'
  /** Optional canvas-texture noise opacity (0–1) for the theme. */
  texture?: number
  /** Background stack, base → overlay. */
  bg: { base: string; layer1: string; layer2: string; layer3: string; overlay: string }
  /** Border steps (l1 subtle → l3 strong). */
  border: { l1: string; l2: string; l3: string }
  /** Brand accent, its text variant, and the primary-button hover state. */
  brand: { primary: string; text: string; primaryHover: string; contrast: string }
  /** Text label stack (primary → caption). */
  label: { primary: string; secondary: string; tertiary: string; caption: string }
  /** Semantic state colors. */
  state: { success: string; error: string; warn: string; business: string }
  /** Sidebar column chrome. */
  sidebar: { fill: string; active: string; hover: string; accent: string }
  /** Composer/user-bubble surfaces. */
  bubble: { fill: string; highlight: string }
  /** Input, popover menu, and selector surfaces. */
  input: { major: string; menu: string; selector: string }
  /** Interactive hover/active fills. */
  interactive: { hover: string; solid: string; accent: string; active: string }
  /** Toast and tooltip surfaces. */
  toast: string
  tooltip: string
}

/**
 * Build a grain-noise texture as a self-contained SVG data URI. `feTurbulence`
 * produces the grain; the rect paints it at the given opacity so the theme
 * controls how present the canvas grain is without any external asset.
 * @param opacity - grain alpha (0–1); the art direction keeps it under ~0.06.
 * @returns a CSS `url(...)` value for `--dsw-theme-texture`.
 */
function noiseTexture(opacity: number): string {
  return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='${opacity}'/%3E%3C/svg%3E")`
}

/** Project one palette seed onto the alias-token dictionary every theme overrides. */
function buildTheme(id: string, seed: PaletteSeed): ThemeDefinition {
  const tokens: ThemeTokens = {
    '--dsw-alias-bg-base': seed.bg.base,
    '--dsw-alias-bg-layer-1': seed.bg.layer1,
    '--dsw-alias-bg-layer-2': seed.bg.layer2,
    '--dsw-alias-bg-layer-3': seed.bg.layer3,
    '--dsw-alias-bg-overlay': seed.bg.overlay,
    '--dsw-alias-border-l1': seed.border.l1,
    '--dsw-alias-border-l2': seed.border.l2,
    '--dsw-alias-border-l3': seed.border.l3,
    '--dsw-alias-brand-primary': seed.brand.primary,
    '--dsw-alias-brand-text': seed.brand.text,
    '--dsw-alias-button-primary-fill': seed.brand.primary,
    '--dsw-alias-button-primary-hover': seed.brand.primaryHover,
    '--dsw-alias-button-contrast-fill': seed.brand.contrast,
    '--dsw-alias-label-primary': seed.label.primary,
    '--dsw-alias-label-secondary': seed.label.secondary,
    '--dsw-alias-label-tertiary': seed.label.tertiary,
    '--dsw-alias-label-caption': seed.label.caption,
    '--dsw-alias-state-success-primary': seed.state.success,
    '--dsw-alias-state-error-primary': seed.state.error,
    '--dsw-alias-state-warn-primary': seed.state.warn,
    '--dsw-alias-state-business-primary': seed.state.business,
    '--dsw-specific-sidebar-fill': seed.sidebar.fill,
    '--dsw-specific-sidebar-nav-item-active': seed.sidebar.active,
    '--dsw-specific-sidebar-nav-item-hover': seed.sidebar.hover,
    '--dsw-specific-sidebar-nav-item-active-accent': seed.sidebar.accent,
    '--dsw-specific-bubble': seed.bubble.fill,
    '--dsw-specific-bubble-highlight': seed.bubble.highlight,
    '--dsw-specific-input-major': seed.input.major,
    '--dsw-specific-menu': seed.input.menu,
    '--dsw-specific-selector': seed.input.selector,
    '--dsw-alias-interactive-bg-hover': seed.interactive.hover,
    '--dsw-alias-interactive-bg-hover-solid': seed.interactive.solid,
    '--dsw-alias-interactive-bg-hover-accent': seed.interactive.accent,
    '--dsw-alias-interactive-bg-active': seed.interactive.active,
    '--dsw-alias-toast-bg': seed.toast,
    '--dsw-alias-tooltip-bg': seed.tooltip,
  }
  if (seed.texture !== undefined) tokens['--dsw-theme-texture'] = noiseTexture(seed.texture)
  return Object.freeze({ id, colorScheme: seed.scheme, tokens: Object.freeze(tokens) })
}

/** The curated custom themes, in presentation order. */
export const CUSTOM_THEMES: readonly ThemeDefinition[] = Object.freeze([
  buildTheme('aurora', {
    scheme: 'dark',
    // Deep indigo-black with violet light: an aurora sky at night.
    bg: { base: '#0a0c18', layer1: '#10132a', layer2: '#151a38', layer3: '#1b2148', overlay: '#1e2450' },
    border: { l1: 'rgba(148, 163, 255, 0.10)', l2: 'rgba(148, 163, 255, 0.16)', l3: 'rgba(148, 163, 255, 0.24)' },
    brand: { primary: '#818cf8', text: '#c7cdfc', primaryHover: '#6d77f5', contrast: '#0e1128' },
    label: { primary: '#e8eafc', secondary: '#a5acd9', tertiary: '#848cb8', caption: '#6b739e' },
    state: { success: '#34d399', error: '#f87171', warn: '#fbbf24', business: '#818cf8' },
    sidebar: { fill: '#0d0f22', active: '#1a1f42', hover: '#141834', accent: '#232a58' },
    bubble: { fill: '#151a3c', highlight: '#1c2250' },
    input: { major: '#0e1128', menu: '#1b2148', selector: '#121632' },
    interactive: {
      hover: 'rgba(129, 140, 248, 0.12)', solid: '#1a1f44',
      accent: 'rgba(129, 140, 248, 0.18)', active: 'rgba(129, 140, 248, 0.10)',
    },
    toast: '#232a58',
    tooltip: '#2a3166',
  }),
  buildTheme('graphite', {
    scheme: 'dark',
    // Neutral charcoal with a cool slate-blue accent: calm, precise, editorial.
    bg: { base: '#0e1013', layer1: '#14171c', layer2: '#191d24', layer3: '#1f242d', overlay: '#262c37' },
    border: { l1: 'rgba(255, 255, 255, 0.06)', l2: 'rgba(255, 255, 255, 0.10)', l3: 'rgba(255, 255, 255, 0.15)' },
    brand: { primary: '#8b9bb4', text: '#c9d4e4', primaryHover: '#7688a3', contrast: '#0b0d10' },
    label: { primary: '#e3e8ef', secondary: '#9aa5b4', tertiary: '#7d8796', caption: '#646e7c' },
    state: { success: '#4ade80', error: '#f87171', warn: '#fbbf24', business: '#7c93c9' },
    sidebar: { fill: '#0b0d10', active: '#1d222b', hover: '#161a21', accent: '#232a36' },
    bubble: { fill: '#191e26', highlight: '#20262f' },
    input: { major: '#12151b', menu: '#1f242d', selector: '#171b22' },
    interactive: {
      hover: 'rgba(139, 155, 180, 0.10)', solid: '#1d222b',
      accent: 'rgba(139, 155, 180, 0.16)', active: 'rgba(139, 155, 180, 0.08)',
    },
    toast: '#262c37',
    tooltip: '#2d3441',
  }),
  buildTheme('ocean', {
    scheme: 'light',
    // Airy blue-white with a confident cobalt accent: clean and spacious.
    bg: { base: '#f4f8fd', layer1: '#ffffff', layer2: '#f2f7fd', layer3: '#e9f2fb', overlay: '#ffffff' },
    border: { l1: 'rgba(15, 45, 90, 0.08)', l2: 'rgba(15, 45, 90, 0.12)', l3: 'rgba(15, 45, 90, 0.18)' },
    brand: { primary: '#2563eb', text: '#1d4ed8', primaryHover: '#1d4ed8', contrast: '#1e3a5f' },
    label: { primary: '#0f2a4d', secondary: '#48688f', tertiary: '#6b87a8', caption: '#8aa3bf' },
    state: { success: '#16a34a', error: '#dc2626', warn: '#d97706', business: '#2563eb' },
    sidebar: { fill: '#eaf3fc', active: '#dcebfa', hover: '#e2eefb', accent: '#cfe2f7' },
    bubble: { fill: '#e6f1fe', highlight: '#d5e8fc' },
    input: { major: '#ffffff', menu: '#ffffff', selector: '#eef5fc' },
    interactive: {
      hover: 'rgba(37, 99, 235, 0.08)', solid: '#e6f0fb',
      accent: 'rgba(37, 99, 235, 0.12)', active: 'rgba(37, 99, 235, 0.06)',
    },
    toast: '#1e3a5f',
    tooltip: '#16304f',
  }),
  buildTheme('ember', {
    scheme: 'dark',
    // Warm near-black with a glowing amber brand: cozy forge-light.
    bg: { base: '#16110c', layer1: '#1e1710', layer2: '#251c13', layer3: '#2d2216', overlay: '#33281a' },
    border: { l1: 'rgba(255, 190, 110, 0.08)', l2: 'rgba(255, 190, 110, 0.13)', l3: 'rgba(255, 190, 110, 0.20)' },
    brand: { primary: '#f59e0b', text: '#ffd9a0', primaryHover: '#e08600', contrast: '#171007' },
    label: { primary: '#f5e9d7', secondary: '#c7ab87', tertiary: '#a18a6b', caption: '#857158' },
    state: { success: '#34d399', error: '#f87171', warn: '#fbbf24', business: '#f59e0b' },
    sidebar: { fill: '#130e09', active: '#2a1f12', hover: '#211810', accent: '#35281a' },
    bubble: { fill: '#261c11', highlight: '#2f2315' },
    input: { major: '#1a140c', menu: '#2d2216', selector: '#211910' },
    interactive: {
      hover: 'rgba(245, 158, 11, 0.12)', solid: '#2a1f12',
      accent: 'rgba(245, 158, 11, 0.18)', active: 'rgba(245, 158, 11, 0.10)',
    },
    toast: '#3a2c1a',
    tooltip: '#423320',
  }),
  buildTheme('forest', {
    scheme: 'light',
    // Sage-green white with a deep leaf accent: grounded and natural.
    bg: { base: '#f4f8f2', layer1: '#ffffff', layer2: '#f0f6ec', layer3: '#e6f0df', overlay: '#ffffff' },
    border: { l1: 'rgba(35, 75, 20, 0.08)', l2: 'rgba(35, 75, 20, 0.12)', l3: 'rgba(35, 75, 20, 0.18)' },
    brand: { primary: '#4d7c0f', text: '#3f6a0c', primaryHover: '#3f6a0c', contrast: '#2c4a1a' },
    label: { primary: '#1e2f12', secondary: '#4d6640', tertiary: '#6f8761', caption: '#8aa17d' },
    state: { success: '#15803d', error: '#b91c1c', warn: '#b45309', business: '#4d7c0f' },
    sidebar: { fill: '#eaf3e3', active: '#dcebcf', hover: '#e2efd8', accent: '#cde3bb' },
    bubble: { fill: '#e4f1d8', highlight: '#d4e8c2' },
    input: { major: '#ffffff', menu: '#ffffff', selector: '#eef5e9' },
    interactive: {
      hover: 'rgba(77, 124, 15, 0.08)', solid: '#e4f0d8',
      accent: 'rgba(77, 124, 15, 0.12)', active: 'rgba(77, 124, 15, 0.06)',
    },
    toast: '#2c4a1a',
    tooltip: '#233d12',
  }),
  // 「微醺空间 / Tipsy Space」: minimalist contemporary painting — large
  // flat colour fields (a Rothko-style warm canvas against ochre panels), a
  // burgundy accent and a hint of antique gold; quiet, slightly tipsy, with a
  // faint canvas grain. A user-commissioned art direction.
  buildTheme('tipsy', {
    scheme: 'light',
    texture: 0.045,
    bg: { base: '#efe9dd', layer1: '#f6f1e6', layer2: '#e9e1d0', layer3: '#ddd2ba', overlay: '#faf6ec' },
    border: { l1: 'rgba(74, 55, 41, 0.10)', l2: 'rgba(74, 55, 41, 0.16)', l3: 'rgba(74, 55, 41, 0.24)' },
    brand: { primary: '#9c3b3b', text: '#7f2e2e', primaryHover: '#8a3030', contrast: '#f6f1e6' },
    label: { primary: '#292218', secondary: '#5e5448', tertiary: '#7e7363', caption: '#94897a' },
    state: { success: '#4d7a52', error: '#a04040', warn: '#b8860b', business: '#9c3b3b' },
    sidebar: { fill: '#e4d8c0', active: '#d4c5a2', hover: '#dbcdaf', accent: '#c8b68d' },
    bubble: { fill: '#eee5d2', highlight: '#e4d6ba' },
    input: { major: '#faf6ec', menu: '#faf6ec', selector: '#f0e9d9' },
    interactive: {
      hover: 'rgba(156, 59, 59, 0.08)', solid: '#efe7d6',
      accent: 'rgba(156, 59, 59, 0.12)', active: 'rgba(156, 59, 59, 0.06)',
    },
    toast: '#3b2a26',
    tooltip: '#46322e',
  }),
])

/** Color-scheme lookup for every built-in theme, used by the pre-paint boot transform. */
const BUILTIN_SCHEMES: Readonly<Record<string, 'light' | 'dark'>> = Object.freeze({
  light: 'light',
  dark: 'dark',
  aurora: 'dark',
  graphite: 'dark',
  ocean: 'light',
  ember: 'dark',
  forest: 'light',
  tipsy: 'light',
})

/**
 * Resolve the base palette a built-in theme id paints in, without touching the
 * browser (pure data for the Host-rendered bootstrap script).
 * @param id - a built-in theme or preference id.
 * @returns the theme's base color scheme, or undefined for unknown ids.
 */
export function builtinColorScheme(id: string): 'light' | 'dark' | undefined {
  return BUILTIN_SCHEMES[id]
}
