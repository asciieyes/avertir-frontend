import { CSSProperties } from 'react'
import { Platform, ViewStyle } from 'react-native'

export function applyWebOnlyStyles(styles: CSSProperties) {
    return Platform.OS === 'web' ? (styles as ViewStyle) : {}
}
