import { cadastrarPet } from "@/database/database";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { File, Paths } from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    Alert,
    Image,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type FormularioPet = {
  nome: string;
  raca: string;
  dataNascimento: string;
  sexo: string;
  observacoes: string;
};

export default function CadastroPet() {
  const router = useRouter();

  const [foto, setFoto] = useState<string | null>(null);
  const [cameraAberta, setCameraAberta] = useState(false);
  const [salvando, setSalvando] = useState(false);

  const [permissao, solicitarPermissao] = useCameraPermissions();

  const cameraRef = useRef<CameraView>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormularioPet>({
    defaultValues: {
      nome: "",
      raca: "",
      dataNascimento: "",
      sexo: "",
      observacoes: "",
    },
  });

  async function abrirCamera() {
    if (!permissao?.granted) {
      const resultado = await solicitarPermissao();

      if (!resultado.granted) {
        Alert.alert("Permissão necessária", "Permita o acesso à câmera.");
        return;
      }
    }

    setCameraAberta(true);
  }

  async function tirarFoto() {
    try {
      const resultado = await cameraRef.current?.takePictureAsync({
        quality: 0.8,
      });

      if (resultado?.uri) {
        setFoto(resultado.uri);
        setCameraAberta(false);
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível tirar a foto.");
    }
  }

  async function escolherGaleria() {
    try {
      const permissaoGaleria =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissaoGaleria.granted) {
        Alert.alert("Permissão necessária", "Permita o acesso à galeria.");
        return;
      }

      const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!resultado.canceled) {
        setFoto(resultado.assets[0].uri);
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível selecionar a foto.");
    }
  }

  function adicionarFoto() {
    Alert.alert("Adicionar foto", "Escolha uma opção", [
      {
        text: "Tirar foto",
        onPress: abrirCamera,
      },
      {
        text: "Escolher da galeria",
        onPress: escolherGaleria,
      },
      {
        text: "Cancelar",
        style: "cancel",
      },
    ]);
  }

  function salvarFoto() {
    if (!foto) {
      return null;
    }

    const arquivo = new File(foto);

    const destino = new File(
      Paths.document,
      `pet-${Date.now()}-${arquivo.name}`,
    );

    arquivo.copy(destino);

    return destino.uri;
  }

  function validarData(valor: string) {
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(valor)) {
      return "Informe uma data no formato DD/MM/AAAA.";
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

    if (data > new Date()) {
      return "A data não pode ser futura.";
    }

    return true;
  }

  async function salvarPet(dados: FormularioPet) {
    if (salvando) {
      return;
    }

    setSalvando(true);

    try {
      const fotoSalva = salvarFoto();

      await cadastrarPet(
        dados.nome.trim(),
        dados.raca.trim(),
        dados.dataNascimento,
        dados.sexo,
        dados.observacoes,
        fotoSalva,
      );

      Alert.alert("Cadastro concluído", "Seu pet foi cadastrado com sucesso!", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      console.log(error);

      Alert.alert("Erro", "Não foi possível cadastrar o pet.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.cabecalho}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color="#9477C1" />
        </Pressable>

        <Text style={styles.titulo}>Cadastrar pet</Text>

        <View style={styles.espaco} />
      </View>

      <ScrollView
        contentContainerStyle={styles.conteudo}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable style={styles.adicionarFoto} onPress={adicionarFoto}>
          <View style={styles.fotoContainer}>
            {foto ? (
              <Image
                source={{ uri: foto }}
                style={styles.foto}
                resizeMode="cover"
              />
            ) : (
              <Ionicons name="camera-outline" size={36} color="#A58BD4" />
            )}
          </View>

          <Text style={styles.textoFoto}>Adicionar foto</Text>
        </Pressable>

        <Text style={styles.label}>Nome do pet</Text>

        <Controller
          control={control}
          name="nome"
          rules={{
            required: "Informe o nome do pet.",
            validate: (valor) =>
              valor.trim().length > 0 || "Informe o nome do pet.",
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="Ex.: Bento"
              placeholderTextColor="#999999"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
          )}
        />

        {errors.nome && <Text style={styles.erro}>{errors.nome.message}</Text>}

        <Text style={styles.label}>Raça</Text>

        <Controller
          control={control}
          name="raca"
          rules={{
            required: "Informe a raça do pet.",
            validate: (valor) =>
              valor.trim().length > 0 || "Informe a raça do pet.",
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="Ex.: Dachshund"
              placeholderTextColor="#999999"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
          )}
        />

        {errors.raca && <Text style={styles.erro}>{errors.raca.message}</Text>}

        <Text style={styles.label}>Data de nascimento</Text>

        <Controller
          control={control}
          name="dataNascimento"
          rules={{
            required: "Informe a data de nascimento.",
            validate: validarData,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="DD/MM/AAAA"
              placeholderTextColor="#999999"
              keyboardType="numeric"
              maxLength={10}
              value={value}
              onBlur={onBlur}
              onChangeText={(texto) => {
                const numeros = texto.replace(/\D/g, "").slice(0, 8);

                const data = numeros
                  .replace(/^(\d{2})(\d)/, "$1/$2")
                  .replace(/^(\d{2}\/\d{2})(\d)/, "$1/$2");

                onChange(data);
              }}
            />
          )}
        />

        {errors.dataNascimento && (
          <Text style={styles.erro}>{errors.dataNascimento.message}</Text>
        )}

        <Text style={styles.label}>Sexo</Text>

        <Controller
          control={control}
          name="sexo"
          rules={{
            required: "Selecione o sexo do pet.",
          }}
          render={({ field: { onChange, value } }) => (
            <View style={styles.sexoContainer}>
              <Pressable
                style={[
                  styles.opcaoSexo,
                  value === "Macho" && styles.opcaoSelecionada,
                ]}
                onPress={() => onChange("Macho")}
              >
                <Text style={styles.textoSexo}>Macho</Text>
              </Pressable>

              <Pressable
                style={[
                  styles.opcaoSexo,
                  value === "Fêmea" && styles.opcaoSelecionada,
                ]}
                onPress={() => onChange("Fêmea")}
              >
                <Text style={styles.textoSexo}>Fêmea</Text>
              </Pressable>
            </View>
          )}
        />

        {errors.sexo && <Text style={styles.erro}>{errors.sexo.message}</Text>}

        <Text style={styles.label}>Observações</Text>

        <Controller
          control={control}
          name="observacoes"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[styles.input, styles.observacoes]}
              placeholder="Cuidados especiais, alergias..."
              placeholderTextColor="#999999"
              multiline
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              textAlignVertical="top"
            />
          )}
        />
      </ScrollView>

      <View style={styles.rodape}>
        <Pressable
          style={[styles.botao, salvando && { opacity: 0.6 }]}
          disabled={salvando}
          onPress={handleSubmit(salvarPet)}
        >
          <Text style={styles.textoBotao}>
            {salvando ? "Cadastrando..." : "Cadastrar pet"}
          </Text>
        </Pressable>
      </View>

      <Modal
        visible={cameraAberta}
        animationType="slide"
        onRequestClose={() => setCameraAberta(false)}
      >
        <SafeAreaView style={styles.cameraContainer}>
          <CameraView ref={cameraRef} style={styles.camera} facing="back" />

          <View style={styles.controlesCamera}>
            <Pressable
              style={styles.fecharCamera}
              onPress={() => setCameraAberta(false)}
            >
              <Ionicons name="close" size={30} color="#FFFFFF" />
            </Pressable>

            <Pressable style={styles.botaoCamera} onPress={tirarFoto}>
              <Ionicons name="camera-outline" size={32} color="#9477C1" />
            </Pressable>
          </View>
        </SafeAreaView>
      </Modal>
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
    paddingBottom: 24,
  },
  adicionarFoto: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 32,
  },
  fotoContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#F0EBFA",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  foto: {
    width: "100%",
    height: "100%",
  },
  textoFoto: {
    fontSize: 14,
    color: "#9477C1",
    fontWeight: "500",
    marginTop: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#42384F",
    marginBottom: 8,
    marginTop: 20,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 15,
    fontSize: 14,
    color: "#42384F",
  },
  sexoContainer: {
    flexDirection: "row",
    gap: 12,
  },
  opcaoSexo: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5DDF0",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
  },
  opcaoSelecionada: {
    backgroundColor: "#F0EBFA",
    borderColor: "#A58BD4",
  },
  textoSexo: {
    color: "#9477C1",
    fontSize: 15,
    fontWeight: "500",
  },
  observacoes: {
    minHeight: 100,
  },
  erro: {
    color: "#D65A5A",
    fontSize: 12,
    marginTop: 6,
  },
  rodape: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: "#FFFCFA",
  },
  botao: {
    backgroundColor: "#A58BD4",
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: "center",
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: "#000000",
  },
  camera: {
    flex: 1,
  },
  controlesCamera: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    backgroundColor: "#000000",
  },
  fecharCamera: {
    position: "absolute",
    left: 32,
  },
  botaoCamera: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#F0EBFA",
    alignItems: "center",
    justifyContent: "center",
  },
});
