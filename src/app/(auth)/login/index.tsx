import { useRouter } from "expo-router";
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

export default function LoginScreen() {
  const router = useRouter();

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

          <Text style={styles.logoText}>AuDay</Text>

          <Text style={styles.slogan}>O dia dele, pertinho de você.</Text>
        </View>

        <View style={styles.formulario}>
          <TextInput
            style={styles.input}
            placeholder="E-mail"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput style={styles.input} placeholder="Senha" secureTextEntry />

          <Pressable
            style={styles.esqueciSenha}
            onPress={() => router.push("/recuperarSenha")}
          >
            <Text style={styles.link}>Esqueci minha senha</Text>
          </Pressable>

          <Pressable style={styles.botao}>
            <Text style={styles.textoBotao}>Entrar</Text>
          </Pressable>

          <View style={styles.cadastroContainer}>
            <Text style={styles.textoCadastro}>Ainda não tem uma conta?</Text>

            <Pressable onPress={() => router.push("/cadastro")}>
              <Text style={styles.link}>Criar conta</Text>
            </Pressable>
          </View>
        </View>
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
    marginBottom: 24,
  },
  formulario: {
    width: "100%",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    marginBottom: 16,
  },
  esqueciSenha: {
    alignSelf: "flex-end",
    marginBottom: 24,
  },
  link: {
    color: "#8C70C1",
    fontSize: 14,
    textDecorationLine: "underline",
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
  cadastroContainer: {
    alignItems: "center",
    gap: 8,
    marginTop: 24,
  },
  textoCadastro: {
    color: "#8B8295",
    fontSize: 14,
  },
});
