import { useAppFonts } from "./fonts";
import { Navigation } from "./navigation";
import { AppThemeContextProvider } from "./theme";

export default function App() {
  const {} = useAppFonts();

  return (
    <>
      <AppThemeContextProvider><Navigation /></AppThemeContextProvider>
    </>
  );
}
