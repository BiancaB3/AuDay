import LogoAuDay from "@/components/LogoAuDay";
import { Link } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Cadastro() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoContainer}>
          <LogoAuDay />
        </View>

        <Text style={styles.titulo}>Criar conta</Text>

        <Text style={styles.subtitulo}>Faça parte do AuDay 💜</Text>

        <TextInput style={styles.input} placeholder="Nome completo" />

        <TextInput
          style={styles.input}
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Telefone"
          keyboardType="phone-pad"
        />

        <TextInput style={styles.input} placeholder="Senha" secureTextEntry />

        <TextInput
          style={styles.input}
          placeholder="Confirmar senha"
          secureTextEntry
        />

        <Pressable style={styles.botao}>
          <Text style={styles.textoBotao}>Criar conta</Text>
        </Pressable>

        <Link href="/login" style={styles.link}>
          Já tenho uma conta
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
    marginBottom: 16,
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
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 12,
    padding: 15,
    marginBottom: 16,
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
