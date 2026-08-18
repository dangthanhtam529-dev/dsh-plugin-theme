/** `settings.theme` namespace dictionaries (the Appearance row's copy). */

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'appearance.title': '外观',
  'appearance.light': '浅色',
  'appearance.dark': '深色',
  'appearance.system': '跟随系统',
  'appearance.themes': '主题',
  'theme.light': '浅色',
  'theme.dark': '深色',
  'theme.aurora': '极光',
  'theme.graphite': '石墨',
  'theme.ocean': '海洋',
  'theme.ember': '余烬',
  'theme.forest': '森林',
  'theme.tipsy': '微醺空间',
  'theme.unknown': '自定义',
} satisfies Record<string, string>

/** The settings.theme namespace key union. */
export type ThemeKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'appearance.title': 'Appearance',
  'appearance.light': 'Light',
  'appearance.dark': 'Dark',
  'appearance.system': 'System',
  'appearance.themes': 'Themes',
  'theme.light': 'Light',
  'theme.dark': 'Dark',
  'theme.aurora': 'Aurora',
  'theme.graphite': 'Graphite',
  'theme.ocean': 'Ocean',
  'theme.ember': 'Ember',
  'theme.forest': 'Forest',
  'theme.tipsy': 'Tipsy Space',
  'theme.unknown': 'Custom',
} satisfies Record<ThemeKey, string>

/** Gallery-name dictionary key per built-in theme id (unknown ids fall back). */
export const THEME_NAME_KEYS: Readonly<Record<string, ThemeKey>> = Object.freeze({
  light: 'theme.light',
  dark: 'theme.dark',
  aurora: 'theme.aurora',
  graphite: 'theme.graphite',
  ocean: 'theme.ocean',
  ember: 'theme.ember',
  forest: 'theme.forest',
  tipsy: 'theme.tipsy',
})

/** Resolve the gallery-name key for one theme id, falling back to a generic label. */
export function themeNameKey(id: string): ThemeKey {
  return THEME_NAME_KEYS[id] ?? 'theme.unknown'
}
