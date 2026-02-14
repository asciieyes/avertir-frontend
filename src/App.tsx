import { useAppFonts, AppThemeContextProvider } from '@/modules/theme'
import { Navigation } from './navigation'

export default function App() {
    const { areFontsLoaded } = useAppFonts()

    if (!areFontsLoaded) {
        return <></>
    }

    return (
        <>
            <AppThemeContextProvider>
                <Navigation />
            </AppThemeContextProvider>
        </>
    )
}
