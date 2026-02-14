import { ReactNode } from 'react'
import { Text } from 'react-native'
import { useAppTheme } from '@/modules/theme'

export function AppText({ children }: { children: ReactNode }) {
    const { theme } = useAppTheme()

    return <Text style={{ fontFamily: theme.fonts.primaryRegular }}>{children}</Text>
}
