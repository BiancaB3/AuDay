import { Link } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RecuperarSenha() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoContainer}>
          <Image
            source={require("../../../../assets/images/AuDay.png")}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.titulo}>Esqueceu sua senha?</Text>

        <Text style={styles.subtitulo}>
          Informe seu e-mail para recuperar o acesso à sua conta.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Seu e-mail"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Pressable style={styles.botao}>
          <Text style={styles.textoBotao}>Recuperar senha</Text>
        </Pressable>

        <Link href="/login" style={styles.link}>
          Voltar para o login
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFCFA",
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingVertical: 24,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  logoImage: {
    width: 220,
    height: 160,
  },
  logoText: {
    fontSize: 44,
    fontWeight: "800",
    color: "#A58BD4",
    letterSpacing: 1,
  },
  slogan: {
    marginTop: 8,
    fontSize: 14,
    color: "#8B8295",
    textAlign: "center",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#A58BD4",
    textAlign: "center",
    marginBottom: 12,
  },
  subtitulo: {
    fontSize: 15,
    color: "#8B8295",
    textAlign: "center",
    marginBottom: 28,
    lineHeight: 22,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 12,
    padding: 15,
    marginBottom: 24,
    fontSize: 15,
  },
  botao: {
    backgroundColor: "#A58BD4",
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: "center",
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
  link: {
    color: "#8C70C1",
    textAlign: "center",
    marginTop: 24,
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
