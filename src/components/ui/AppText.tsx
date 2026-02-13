import { useAppTheme } from "@/theme";
import { ReactNode } from "react";
import { Text } from "react-native";

export function AppText({ children }: { children: ReactNode }) {
  const {theme} = useAppTheme()

  return <Text style={{ fontFamily: theme.fonts.primaryRegular }}>
    {children}
  </Text>
}
