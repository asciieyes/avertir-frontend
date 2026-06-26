import { NORMAL_LIGHT_THEME } from '@/ui-kit/tokens'

export type AppTheme = typeof NORMAL_LIGHT_THEME

export interface AppThemeContextData {
    theme: AppTheme
}
