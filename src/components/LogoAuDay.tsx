import { Image, StyleSheet } from "react-native";

export default function LogoAuDay() {
  return (
    <Image
      source={require("../../assets/images/AuDay.png")}
      style={styles.logo}
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 290,
    height: 210,
  },
});
