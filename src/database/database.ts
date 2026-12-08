import * as SQLite from "expo-sqlite";

export async function inicializarBanco() {
  const banco = await SQLite.openDatabaseAsync("auday.db");

  await banco.execAsync(`
    CREATE TABLE IF NOT EXISTS pets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      raca TEXT NOT NULL,
      dataNascimento TEXT NOT NULL,
      sexo TEXT NOT NULL,
      observacoes TEXT,
      foto TEXT
    );
  `);

  return banco;
}

export async function cadastrarPet(
  nome: string,
  raca: string,
  dataNascimento: string,
  sexo: string,
  observacoes: string,
  foto: string | null,
) {
  const banco = await inicializarBanco();

  await banco.runAsync(
    `INSERT INTO pets
      (nome, raca, dataNascimento, sexo, observacoes, foto)
      VALUES (?, ?, ?, ?, ?, ?)`,
    [nome, raca, dataNascimento, sexo, observacoes, foto],
  );
}

export async function listarPets() {
  const banco = await inicializarBanco();

  return await banco.getAllAsync<{
    id: number;
    nome: string;
    raca: string;
    dataNascimento: string;
    sexo: string;
    observacoes: string | null;
    foto: string | null;
  }>("SELECT * FROM pets ORDER BY id DESC");
}

export async function buscarPet(id: number) {
  const banco = await inicializarBanco();

  return await banco.getFirstAsync<{
    id: number;
    nome: string;
    raca: string;
    dataNascimento: string;
    sexo: string;
    observacoes: string | null;
    foto: string | null;
  }>("SELECT * FROM pets WHERE id = ?", [id]);
}
