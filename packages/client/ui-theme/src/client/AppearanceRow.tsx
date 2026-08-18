/**
 * Appearance preference row registered into the General section item slot
 * (figma 501:30012 'Frame 2117131228'): the base light/dark/system cubes plus
 * a gallery of curated theme swatches. Registered by this package — the theme
 * feature owns its own settings surface. Selection follows the persisted
 * preference, never the resolved active theme.
 */
import clsx from 'clsx'
import {
  IconDarkOutline16, IconFollowsystemOutline16, IconLightOutline16,
} from '@deepseek-ai/dsh-client-ui-primitives'
import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import type { ThemeDefinition, ThemePreference } from '../theme-settings.ts'
import { themeNameKey, type ThemeKey } from './locales.ts'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type { createAppearanceRowStore } from './settings-store.ts'
import css from './AppearanceRow.module.css'

/** Injected business face: the preference write and the live theme registry. */
export interface AppearanceRowInjected {
  /** Switch the theme preference (any registered theme id or `system`). */
  setTheme: (id: string) => void
  /** Registered themes in registration order (read live per render). */
  themes: () => readonly ThemeDefinition[]
}

/** Full component props: runtime share + store share + locale seat + injected face. */
export type AppearanceRowComponentProps =
  PropsRuntime<'settings.general.item'> & PropsStore<ReturnType<typeof createAppearanceRowStore>>
  & PropsLocale<'settings.theme'> & AppearanceRowInjected

/** Cube order and icons (figma 501:30015-30017: Light, Dark, System). */
const CUBES: readonly { id: ThemePreference; labelKey: ThemeKey; Icon: typeof IconLightOutline16 }[] = [
  { id: 'light', labelKey: 'appearance.light', Icon: IconLightOutline16 },
  { id: 'dark', labelKey: 'appearance.dark', Icon: IconDarkOutline16 },
  { id: 'system', labelKey: 'appearance.system', Icon: IconFollowsystemOutline16 },
]

/** Neutral fallbacks so a third-party theme missing a token still previews legibly. */
const SWATCH_FALLBACKS: Readonly<Record<string, string>> = Object.freeze({
  '--dsw-alias-bg-base': 'var(--dsw-alias-bg-base)',
  '--dsw-alias-bg-layer-1': 'var(--dsw-alias-bg-layer-1)',
  '--dsw-alias-brand-primary': 'var(--dsw-alias-brand-primary)',
  '--dsw-alias-label-primary': 'var(--dsw-alias-label-primary)',
  '--dsw-alias-label-secondary': 'var(--dsw-alias-label-secondary)',
  '--dsw-alias-label-tertiary': 'var(--dsw-alias-label-tertiary)',
  '--dsw-alias-border-l2': 'var(--dsw-alias-border-l2)',
})

/** Read one preview token with a CSS-variable fallback. */
function swatchToken(tokens: Readonly<Record<string, string>>, name: string): string {
  return tokens[name] ?? SWATCH_FALLBACKS[name] ?? 'transparent'
}

/**
 * Render the Appearance row.
 * @param props - composed slot props.
 * @returns the row element tree.
 */
export function AppearanceRow({ t, setTheme, themes, useStore }: AppearanceRowComponentProps) {
  const preference = useStore(s => s.preference)
  const gallery = themes()
  return (
    <div className={css.group}>
      <div className={css.title}>{t('appearance.title')}</div>
      <div className={css.cubeRow}>
        {CUBES.map(({ id, labelKey, Icon }) => (
          <button
            key={id}
            type="button"
            className={clsx(css.themeCube, preference === id && css.selected)}
            aria-pressed={preference === id}
            onClick={() => { setTheme(id) }}
          >
            <Icon />
            {t(labelKey)}
          </button>
        ))}
      </div>
      <div className={css.gallery}>
        <div className={css.subtitle}>{t('appearance.themes')}</div>
        <div className={css.swatchRow}>
          {gallery.map(theme => (
            <button
              key={theme.id}
              type="button"
              className={clsx(css.swatch, preference === theme.id && css.selectedSwatch)}
              aria-pressed={preference === theme.id}
              onClick={() => { setTheme(theme.id) }}
            >
              <span
                className={css.swatchPreview}
                style={{ background: swatchToken(theme.tokens, '--dsw-alias-bg-base') }}
              >
                <span
                  className={css.swatchHead}
                  style={{
                    background: swatchToken(theme.tokens, '--dsw-alias-bg-layer-1'),
                    borderColor: swatchToken(theme.tokens, '--dsw-alias-border-l2'),
                  }}
                >
                  <span
                    className={css.swatchDot}
                    style={{ background: swatchToken(theme.tokens, '--dsw-alias-brand-primary') }}
                  />
                  <span
                    className={css.swatchLine}
                    style={{ background: swatchToken(theme.tokens, '--dsw-alias-label-primary') }}
                  />
                </span>
                <span className={css.swatchBody}>
                  <span
                    className={css.swatchLine}
                    style={{ background: swatchToken(theme.tokens, '--dsw-alias-label-primary') }}
                  />
                  <span
                    className={css.swatchLineShort}
                    style={{ background: swatchToken(theme.tokens, '--dsw-alias-label-tertiary') }}
                  />
                  <span
                    className={css.swatchLineShort}
                    style={{ background: swatchToken(theme.tokens, '--dsw-alias-label-secondary') }}
                  />
                </span>
              </span>
              <span className={css.swatchName}>{t(themeNameKey(theme.id))}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
