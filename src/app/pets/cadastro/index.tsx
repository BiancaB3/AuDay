import { listarPets } from "@/database/database";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
    Alert,
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Pet = {
  id: number;
  nome: string;
  raca: string;
  dataNascimento: string;
  sexo: string;
  observacoes: string | null;
  foto: string | null;
};

export default function Pets() {
  const router = useRouter();

  const [listaDePets, setListaDePets] = useState<Pet[]>([]);

  useFocusEffect(
    useCallback(() => {
      async function carregarPets() {
        try {
          const dados = await listarPets();
          setListaDePets(dados);
        } catch (error) {
          console.log(error);

          Alert.alert("Erro", "Não foi possível carregar os pets.");
        }
      }

      carregarPets();
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.logoText}>AuDay</Text>

        <View style={styles.perfil}>
          <Ionicons name="person-outline" size={24} color="#A58BD4" />
        </View>
      </View>

      <FlatList
        data={listaDePets}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View>
            <View style={styles.banner}>
              <View style={styles.bannerConteudo}>
                <Text style={styles.saudacao}>Olá, tutor! 💜</Text>

                <Text style={styles.mensagem}>
                  Cada patinha tem uma história. Acompanhe os melhores momentos.
                </Text>
              </View>

              <Text style={styles.patinha}>🐾</Text>
            </View>

            <View style={styles.tituloContainer}>
              <Text style={styles.titulo}>Meus pets</Text>

              <Pressable onPress={() => router.push("/pets/cadastro")}>
                <Text style={styles.adicionar}>+ Adicionar</Text>
              </Pressable>
            </View>

            <Text style={styles.subtitulo}>
              {listaDePets.length}{" "}
              {listaDePets.length === 1
                ? "companheiro cadastrado"
                : "companheiros cadastrados"}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.fotoContainer}>
              {item.foto ? (
                <Image
                  source={{ uri: item.foto }}
                  style={styles.imagemPet}
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.fotoPet}>🐶</Text>
              )}
            </View>

            <View style={styles.informacoesPet}>
              <Text style={styles.nome}>{item.nome}</Text>

              <Text style={styles.raca}>{item.raca}</Text>

              <Pressable
                style={styles.botaoDiario}
                onPress={() =>
                  router.push({
                    pathname: "/pets/diario/[id]",
                    params: {
                      id: String(item.id),
                    },
                  })
                }
              >
                <Text style={styles.textoBotao}>Acompanhar diário</Text>
              </Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text style={styles.listaVazia}>Nenhum pet cadastrado.</Text>
        )}
      />

      <View style={styles.menu}>
        <Pressable style={styles.menuItem}>
          <Ionicons name="paw-outline" size={24} color="#A58BD4" />

          <Text style={styles.menuAtivo}>Meus pets</Text>
        </Pressable>

        <Pressable style={styles.menuItem}>
          <Ionicons name="book-outline" size={24} color="#A58BD4" />

          <Text style={styles.menuTexto}>Diário</Text>
        </Pressable>

        <Pressable style={styles.menuItem}>
          <Ionicons name="person-outline" size={24} color="#A58BD4" />

          <Text style={styles.menuTexto}>Perfil</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFCFA",
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginBottom: 32,
  },
  logoText: {
    fontSize: 28,
    fontWeight: "700",
    color: "#9477C1",
  },
  perfil: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F0EBFA",
    alignItems: "center",
    justifyContent: "center",
  },
  lista: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  banner: {
    backgroundColor: "#F0EBFA",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 32,
  },
  bannerConteudo: {
    flex: 1,
  },
  saudacao: {
    fontSize: 22,
    fontWeight: "700",
    color: "#72549F",
    marginBottom: 10,
  },
  mensagem: {
    fontSize: 14,
    color: "#82758F",
    lineHeight: 22,
  },
  patinha: {
    fontSize: 38,
    marginLeft: 12,
  },
  tituloContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#42384F",
  },
  adicionar: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8C70C1",
  },
  subtitulo: {
    fontSize: 14,
    color: "#8B8295",
    marginTop: 8,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 18,
    padding: 14,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  fotoContainer: {
    width: 95,
    height: 110,
    borderRadius: 14,
    backgroundColor: "#F0EBFA",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  imagemPet: {
    width: "100%",
    height: "100%",
    borderRadius: 14,
  },
  fotoPet: {
    fontSize: 42,
  },
  informacoesPet: {
    flex: 1,
  },
  nome: {
    fontSize: 22,
    fontWeight: "700",
    color: "#42384F",
  },
  raca: {
    fontSize: 14,
    color: "#8B8295",
    marginTop: 4,
    marginBottom: 14,
  },
  botaoDiario: {
    backgroundColor: "#A58BD4",
    borderRadius: 20,
    paddingVertical: 11,
    alignItems: "center",
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  listaVazia: {
    color: "#8B8295",
    textAlign: "center",
    marginTop: 24,
  },
  menu: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5DDF0",
    paddingVertical: 14,
  },
  menuItem: {
    alignItems: "center",
    gap: 5,
  },
  menuAtivo: {
    color: "#8C70C1",
    fontSize: 12,
    fontWeight: "700",
  },
  menuTexto: {
    color: "#8B8295",
    fontSize: 12,
  },
});
