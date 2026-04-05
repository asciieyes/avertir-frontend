import { createBlankStackNavigator } from "react-native-screen-transitions/blank-stack";
import { PAGE_NAMES } from "@/lib/navigation";
import { HomePage } from "./pages/HomePage";

export const homeNavigator = createBlankStackNavigator({
    screens: {
        [PAGE_NAMES.HOME]: {
            screen: HomePage,
        },
    },
    initialRouteName: PAGE_NAMES.HOME,
})
