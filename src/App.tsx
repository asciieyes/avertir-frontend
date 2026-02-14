import { useAppFonts } from './fonts'
import { Navigation } from './navigation'
import { AppThemeContextProvider } from './theme'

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
