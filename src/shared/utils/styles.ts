import { CSSProperties } from 'react'
import { Platform } from 'react-native'

export function applyWebOnlyStyles(styles: CSSProperties) {
    return Platform.OS === 'web' ? (styles as any) : {}
}
