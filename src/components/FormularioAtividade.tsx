import { api } from "@/service/api";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    ActivityIndicator,
    Alert,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

type FormularioDados = {
  tipo: string;
  descricao: string;
  data: string;
  horario: string;
};

type Props = {
  petId: number;
  visivel: boolean;
  fechar: () => void;
  aoSalvar: () => void;
};

const tipos = [
  { nome: "Alimentação", icone: "restaurant-outline" },
  { nome: "Hidratação", icone: "water-outline" },
  { nome: "Brincadeiras", icone: "football-outline" },
  { nome: "Descanso", icone: "moon-outline" },
] as const;

function obterValoresIniciais(): FormularioDados {
  return {
    tipo: "",
    descricao: "",
    data: new Date().toLocaleDateString("pt-BR"),
    horario: new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

export default function FormularioAtividade({
  petId,
  visivel,
  fechar,
  aoSalvar,
}: Props) {
  const [salvando, setSalvando] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormularioDados>({
    defaultValues: obterValoresIniciais(),
  });

  function validarData(valor: string) {
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(valor)) {
      return "Informe uma data válida.";
    }

    const [dia, mes, ano] = valor.split("/").map(Number);
    const data = new Date(ano, mes - 1, dia);

    if (
      data.getDate() !== dia ||
      data.getMonth() !== mes - 1 ||
      data.getFullYear() !== ano
    ) {
      return "Informe uma data válida.";
    }

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (data > hoje) {
      return "A data não pode ser futura.";
    }

    return true;
  }

  function formatarData(valor: string) {
    return valor
      .replace(/\D/g, "")
      .slice(0, 8)
      .replace(/^(\d{2})(\d)/, "$1/$2")
      .replace(/^(\d{2}\/\d{2})(\d)/, "$1/$2");
  }

  function formatarHorario(valor: string) {
    return valor
      .replace(/\D/g, "")
      .slice(0, 4)
      .replace(/^(\d{2})(\d)/, "$1:$2");
  }

  function fecharFormulario() {
    if (salvando) {
      return;
    }

    reset(obterValoresIniciais());
    fechar();
  }

  async function salvarAtividade(dados: FormularioDados) {
    if (salvando) {
      return;
    }

    setSalvando(true);

    try {
      await api.post("/atividades", {
        petId: petId,
        tipo: dados.tipo,
        descricao: dados.descricao.trim(),
        data: dados.data,
        horario: dados.horario,
      });

      reset(obterValoresIniciais());
      fechar();
      aoSalvar();

      Alert.alert("Sucesso", "Atividade registrada com sucesso!");
    } catch (error) {
      console.log(error);

      Alert.alert("Erro", "Não foi possível registrar a atividade.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Modal
      visible={visivel}
      transparent={true}
      animationType="slide"
      onRequestClose={fecharFormulario}
      onShow={() => reset(obterValoresIniciais())}
    >
      <View style={styles.fundo}>
        <View style={styles.modal}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.cabecalho}>
              <Text style={styles.titulo}>Registrar atividade</Text>

              <Pressable onPress={fecharFormulario} disabled={salvando}>
                <Ionicons name="close-outline" size={28} color="#9477C1" />
              </Pressable>
            </View>

            <Text style={styles.label}>Tipo de atividade</Text>

            <Controller
              control={control}
              name="tipo"
              rules={{
                required: "Selecione o tipo de atividade.",
              }}
              render={({ field: { onChange, value } }) => (
                <View style={styles.tipos}>
                  {tipos.map((tipo) => (
                    <Pressable
                      key={tipo.nome}
                      disabled={salvando}
                      onPress={() => onChange(tipo.nome)}
                      style={[
                        styles.opcao,
                        value === tipo.nome && styles.opcaoSelecionada,
                      ]}
                    >
                      <Ionicons name={tipo.icone} size={26} color="#9477C1" />

                      <Text style={styles.opcaoTexto}>{tipo.nome}</Text>
                    </Pressable>
                  ))}
                </View>
              )}
            />

            {errors.tipo && (
              <Text style={styles.erro}>{errors.tipo.message}</Text>
            )}

            <Text style={styles.label}>Descrição</Text>

            <Controller
              control={control}
              name="descricao"
              rules={{
                required: "Informe uma descrição.",
                validate: (valor) =>
                  valor.trim().length > 0 || "Informe uma descrição.",
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    styles.descricao,
                    errors.descricao && styles.inputErro,
                  ]}
                  placeholder="Descreva a atividade do pet..."
                  placeholderTextColor="#8B8295"
                  multiline
                  editable={!salvando}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                />
              )}
            />

            {errors.descricao && (
              <Text style={styles.erro}>{errors.descricao.message}</Text>
            )}

            <View style={styles.linha}>
              <View style={styles.campo}>
                <Text style={styles.label}>Data</Text>

                <Controller
                  control={control}
                  name="data"
                  rules={{
                    required: "Informe a data.",
                    validate: validarData,
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[styles.input, errors.data && styles.inputErro]}
                      placeholder="DD/MM/AAAA"
                      placeholderTextColor="#8B8295"
                      keyboardType="numeric"
                      maxLength={10}
                      editable={!salvando}
                      value={value}
                      onBlur={onBlur}
                      onChangeText={(texto) => onChange(formatarData(texto))}
                    />
                  )}
                />

                {errors.data && (
                  <Text style={styles.erro}>{errors.data.message}</Text>
                )}
              </View>

              <View style={styles.campo}>
                <Text style={styles.label}>Horário</Text>

                <Controller
                  control={control}
                  name="horario"
                  rules={{
                    required: "Informe o horário.",
                    pattern: {
                      value: /^([01]\d|2[0-3]):[0-5]\d$/,
                      message: "Informe um horário válido.",
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[styles.input, errors.horario && styles.inputErro]}
                      placeholder="HH:mm"
                      placeholderTextColor="#8B8295"
                      keyboardType="numeric"
                      maxLength={5}
                      editable={!salvando}
                      value={value}
                      onBlur={onBlur}
                      onChangeText={(texto) => onChange(formatarHorario(texto))}
                    />
                  )}
                />

                {errors.horario && (
                  <Text style={styles.erro}>{errors.horario.message}</Text>
                )}
              </View>
            </View>

            <Pressable
              style={[styles.botao, salvando && styles.botaoDesabilitado]}
              disabled={salvando}
              onPress={handleSubmit(salvarAtividade)}
            >
              {salvando ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.botaoTexto}>Salvar atividade</Text>
              )}
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modal: {
    backgroundColor: "#FFFCFA",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    maxHeight: "90%",
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "700",
    color: "#42384F",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#42384F",
    marginTop: 18,
    marginBottom: 8,
  },
  tipos: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  opcao: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    gap: 8,
  },
  opcaoSelecionada: {
    backgroundColor: "#F0EBFA",
    borderColor: "#A58BD4",
  },
  opcaoTexto: {
    fontSize: 13,
    fontWeight: "500",
    color: "#42384F",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: "#42384F",
  },
  descricao: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  linha: {
    flexDirection: "row",
    gap: 12,
  },
  campo: {
    flex: 1,
  },
  inputErro: {
    borderColor: "#C75B5B",
  },
  erro: {
    color: "#C75B5B",
    fontSize: 12,
    marginTop: 6,
  },
  botao: {
    backgroundColor: "#A58BD4",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    marginTop: 28,
    marginBottom: 12,
  },
  botaoDesabilitado: {
    opacity: 0.6,
  },
  botaoTexto: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
