import { NORMAL_LIGHT_THEME } from '@/ui-kit/tokens'

export type Theme = typeof NORMAL_LIGHT_THEME

export interface ThemeContextData {
    theme: Theme
}
