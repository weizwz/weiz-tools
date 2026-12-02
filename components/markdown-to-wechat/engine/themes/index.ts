import { LayoutTheme, ThemeId } from '../types'
import { bookNotesTheme } from './book-notes'
import { editorialJournalTheme } from './editorial-journal'
import { filmStripTheme } from './film-strip'
import { cyberpunkTheme } from './cyberpunk'
import { hackerTerminalTheme } from './hacker-terminal'
import { inkLandscapeTheme } from './ink-landscape'
import { knowledgeCardTheme } from './knowledge-card'
import { socialFeedTheme } from './social-feed'
import { swimmingPoolTheme } from './swimming-pool'
import { travelPostcardTheme } from './travel-postcard'

export const WECHAT_THEMES: LayoutTheme[] = [
  knowledgeCardTheme,
  bookNotesTheme,
  swimmingPoolTheme,
  socialFeedTheme,
  editorialJournalTheme,
  travelPostcardTheme,
  hackerTerminalTheme,
  inkLandscapeTheme,
  filmStripTheme,
  cyberpunkTheme
]

const THEME_REGISTRY = new Map<ThemeId, LayoutTheme>(
  WECHAT_THEMES.map((theme) => [theme.id, theme])
)

export function getThemeById(id: ThemeId): LayoutTheme {
  return THEME_REGISTRY.get(id) || WECHAT_THEMES[0]
}
