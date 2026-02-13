import { AppText } from "@/components/ui/AppText";
import { StylesParameters, useStyles } from "@/utils/styles";
import { Image, StyleSheet, Text, View } from "react-native";

export function WelcomePage() {
  const styles = useStyles(stylesheet)

  return (
    <View style={styles.layoutContainer}>
      <Image
        style={styles.bannerImage}
        source={require("../../assets/images/sky.jpg")}
      />

      <View style={styles.mainContentWrapper}>
        <AppText>
          <Text style={styles.heading}>Welcome</Text>
        </AppText>
      </View>
    </View>
  );
}

const stylesheet = ({ theme }: StylesParameters) => StyleSheet.create({
  layoutContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  bannerImage: {
    height: 158,
    width: "100%",
  },

  mainContentWrapper: {
    flex: 1,
    backgroundColor: theme.colors.background,
    borderRadius: 25,
    position: "relative",
    top: -25,
    paddingInline: 28,
    paddingBlock: 44,
  },

  heading: {
    fontSize: 30,
    fontFamily: theme.fonts.primaryBold,
  },
});
