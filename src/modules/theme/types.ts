import { NORMAL_LIGHT_THEME } from './constants/normal-light-theme'

export type AppTheme = typeof NORMAL_LIGHT_THEME

export interface AppThemeContextData {
    theme: AppTheme
}
