import FormularioAtividade from "@/components/FormularioAtividade";
import { buscarPet } from "@/database/database";
import { api } from "@/service/api";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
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

type Atividade = {
  id: string;
  petId: number;
  tipo: string;
  descricao: string;
  data: string;
  horario: string;
};

export default function DiarioPet() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [pet, setPet] = useState<Pet | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [atividades, setAtividades] = useState<Atividade[]>([]);
  const [carregandoAtividades, setCarregandoAtividades] = useState(true);
  const [erroAtividades, setErroAtividades] = useState("");

  const [abrirModal, setAbrirModal] = useState(false);
  const [atualizarAtividades, setAtualizarAtividades] = useState(0);

  const dataAtual = new Date().toLocaleDateString("pt-BR");

  useEffect(() => {
    async function carregarPet() {
      setCarregando(true);
      setErro("");
      setPet(null);

      try {
        const dados = await buscarPet(Number(id));
        setPet(dados);
      } catch (error) {
        console.log(error);
        setErro("Não foi possível carregar o pet.");
      } finally {
        setCarregando(false);
      }
    }

    carregarPet();
  }, [id]);

  useEffect(() => {
    async function carregarAtividades() {
      setCarregandoAtividades(true);
      setErroAtividades("");
      setAtividades([]);

      try {
        const resposta = await api.get<Atividade[]>("/atividades", {
          params: {
            petId: Number(id),
          },
        });

        const atividadesDoPet = resposta.data.filter(
          (atividade) => Number(atividade.petId) === Number(id),
        );

        setAtividades(atividadesDoPet);
      } catch (error) {
        console.log(error);
        setErroAtividades("Não foi possível carregar as atividades.");
      } finally {
        setCarregandoAtividades(false);
      }
    }

    carregarAtividades();
  }, [id, atualizarAtividades]);

  const atividadesDoDia = atividades.filter(
    (atividade) => atividade.data === dataAtual,
  );

  function obterStatus(tipo: string) {
    const quantidade = atividadesDoDia.filter(
      (atividade) => atividade.tipo === tipo,
    ).length;

    if (quantidade === 0) {
      return "Sem registros";
    }

    return quantidade === 1 ? "1 registro" : `${quantidade} registros`;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.cabecalho}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color="#9477C1" />
        </Pressable>

        <Text style={styles.titulo}>Diário do pet</Text>

        <View style={styles.espaco} />
      </View>

      {carregando ? (
        <ActivityIndicator size="large" color="#A58BD4" />
      ) : !pet ? (
        <Text style={styles.listaVazia}>{erro || "Pet não encontrado."}</Text>
      ) : (
        <ScrollView
          contentContainerStyle={styles.conteudo}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.cardPet}>
            <View style={styles.fotoContainer}>
              {pet.foto ? (
                <Image source={{ uri: pet.foto }} style={styles.foto} />
              ) : (
                <Ionicons name="paw-outline" size={40} color="#A58BD4" />
              )}
            </View>

            <View style={styles.informacoes}>
              <Text style={styles.nome}>{pet.nome}</Text>
              <Text style={styles.raca}>{pet.raca}</Text>
              <Text style={styles.sexo}>{pet.sexo}</Text>
            </View>
          </View>

          <Text style={styles.tituloSecao}>Resumo do dia</Text>

          <Text style={styles.data}>{dataAtual}</Text>

          {carregandoAtividades ? (
            <ActivityIndicator size="large" color="#A58BD4" />
          ) : erroAtividades ? (
            <Text style={styles.mensagemErro}>{erroAtividades}</Text>
          ) : (
            <>
              <View style={styles.resumo}>
                <View style={styles.atividade}>
                  <Ionicons
                    name="restaurant-outline"
                    size={28}
                    color="#A58BD4"
                  />

                  <Text style={styles.atividadeTitulo}>Alimentação</Text>

                  <Text style={styles.status}>
                    {obterStatus("Alimentação")}
                  </Text>
                </View>

                <View style={styles.atividade}>
                  <Ionicons name="water-outline" size={28} color="#A58BD4" />

                  <Text style={styles.atividadeTitulo}>Hidratação</Text>

                  <Text style={styles.status}>{obterStatus("Hidratação")}</Text>
                </View>

                <View style={styles.atividade}>
                  <Ionicons name="football-outline" size={28} color="#A58BD4" />

                  <Text style={styles.atividadeTitulo}>Brincadeiras</Text>

                  <Text style={styles.status}>
                    {obterStatus("Brincadeiras")}
                  </Text>
                </View>

                <View style={styles.atividade}>
                  <Ionicons name="moon-outline" size={28} color="#A58BD4" />

                  <Text style={styles.atividadeTitulo}>Descanso</Text>

                  <Text style={styles.status}>{obterStatus("Descanso")}</Text>
                </View>
              </View>

              <Text style={styles.tituloSecao}>Momentos do dia</Text>

              {atividadesDoDia.length === 0 ? (
                <View style={styles.momentos}>
                  <Ionicons name="images-outline" size={42} color="#A58BD4" />

                  <Text style={styles.momentosTitulo}>
                    Nenhum momento registrado
                  </Text>

                  <Text style={styles.momentosTexto}>
                    As fotos e atividades do seu pet aparecerão aqui.
                  </Text>
                </View>
              ) : (
                atividadesDoDia.map((atividade) => (
                  <View key={atividade.id} style={styles.cardMomento}>
                    <View style={styles.cabecalhoMomento}>
                      <Text style={styles.tipoMomento}>{atividade.tipo}</Text>

                      <Text style={styles.horarioMomento}>
                        {atividade.horario}
                      </Text>
                    </View>

                    <Text style={styles.descricaoMomento}>
                      {atividade.descricao}
                    </Text>
                  </View>
                ))
              )}
            </>
          )}

          <Pressable
            style={styles.botaoRegistrar}
            onPress={() => setAbrirModal(true)}
          >
            <Ionicons name="add-circle-outline" size={22} color="#FFFFFF" />

            <Text style={styles.botaoRegistrarTexto}>Registrar atividade</Text>
          </Pressable>

          <FormularioAtividade
            petId={pet.id}
            visivel={abrirModal}
            fechar={() => setAbrirModal(false)}
            aoSalvar={() => setAtualizarAtividades((valor) => valor + 1)}
          />
        </ScrollView>
      )}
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
    paddingVertical: 16,
    marginBottom: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#9477C1",
  },
  espaco: {
    width: 26,
  },
  conteudo: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  cardPet: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 20,
    padding: 16,
    gap: 18,
    marginBottom: 24,
  },
  fotoContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#F0EBFA",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  foto: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  informacoes: {
    flex: 1,
  },
  nome: {
    fontSize: 24,
    fontWeight: "700",
    color: "#42384F",
  },
  raca: {
    fontSize: 15,
    color: "#8B8295",
    marginTop: 4,
  },
  sexo: {
    fontSize: 13,
    color: "#9477C1",
    marginTop: 6,
  },
  banner: {
    backgroundColor: "#F0EBFA",
    borderRadius: 18,
    padding: 20,
    marginBottom: 28,
  },
  bannerTitulo: {
    fontSize: 17,
    fontWeight: "700",
    color: "#72549F",
    marginBottom: 8,
  },
  bannerTexto: {
    fontSize: 14,
    color: "#82758F",
    lineHeight: 22,
  },
  tituloSecao: {
    fontSize: 22,
    fontWeight: "700",
    color: "#42384F",
    marginBottom: 8,
  },
  data: {
    fontSize: 14,
    color: "#8B8295",
    marginBottom: 16,
  },
  resumo: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 28,
  },
  atividade: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    gap: 8,
  },
  atividadeTitulo: {
    fontSize: 14,
    fontWeight: "600",
    color: "#42384F",
  },
  status: {
    fontSize: 12,
    color: "#8B8295",
  },
  momentos: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 18,
    padding: 28,
    alignItems: "center",
    marginTop: 8,
  },
  momentosTitulo: {
    fontSize: 15,
    fontWeight: "600",
    color: "#42384F",
    marginTop: 14,
  },
  momentosTexto: {
    fontSize: 13,
    color: "#8B8295",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 8,
  },
  listaVazia: {
    color: "#8B8295",
    textAlign: "center",
    marginTop: 32,
  },
  mensagemErro: {
    color: "#C75B5B",
    textAlign: "center",
    marginVertical: 20,
    fontSize: 14,
  },
  cardMomento: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 16,
    padding: 18,
    marginTop: 12,
  },
  cabecalhoMomento: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  tipoMomento: {
    fontSize: 16,
    fontWeight: "700",
    color: "#9477C1",
  },
  horarioMomento: {
    fontSize: 13,
    color: "#8B8295",
  },
  descricaoMomento: {
    fontSize: 14,
    color: "#42384F",
    lineHeight: 21,
  },
  botaoRegistrar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#A58BD4",
    borderRadius: 14,
    padding: 16,
    gap: 8,
    marginTop: 24,
  },
  botaoRegistrarTexto: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
