# 🐾 AuDay

_O dia dele, pertinho de você._

## 1. Sobre o projeto

O AuDay é um aplicativo mobile desenvolvido como trabalho final da unidade curricular de Desenvolvimento para Dispositivos Móveis, do curso de Análise e Desenvolvimento de Sistemas da Faculdade Senac de Criciúma.

O aplicativo tem como proposta facilitar o acompanhamento da rotina dos pets em creches caninas, centralizando informações sobre alimentação, hidratação, brincadeiras e descanso.

## 2. Problema identificado

Os tutores que deixam seus pets em creches caninas nem sempre conseguem acompanhar as atividades realizadas durante o dia.

O AuDay propõe um diário digital individual para cada pet, permitindo registrar e consultar suas atividades diárias de maneira organizada, intuitiva e acessível.

## 3. Objetivo

Desenvolver um aplicativo mobile que permita cadastrar pets e acompanhar suas atividades diárias, utilizando persistência local de dados e integração com uma API externa.

## 4. Funcionalidades

- Cadastro de pets.
- Listagem dos pets cadastrados.
- Seleção de fotos da galeria do dispositivo.
- Consulta ao diário individual de cada pet.
- Registro de atividades diárias.
- Resumo das atividades realizadas durante o dia.
- Validação de formulários.
- Persistência local de informações.
- Integração com API externa.

## 5. Tecnologias utilizadas

| Tecnologia        | Finalidade                                                   |
| ----------------- | ------------------------------------------------------------ |
| React Native      | Desenvolvimento da interface mobile                          |
| Expo              | Ambiente de desenvolvimento                                  |
| TypeScript        | Tipagem do código                                            |
| Expo Router       | Navegação entre telas                                        |
| StyleSheet        | Estilização das interfaces                                   |
| React Hook Form   | Controle e validação de formulários                          |
| Axios             | Requisições HTTP                                             |
| MockAPI           | Serviço externo para armazenamento e consulta das atividades |
| Expo SQLite       | Persistência local dos dados dos pets                        |
| Expo Camera       | Integração com a câmera                                      |
| Expo Image Picker | Seleção de imagens da galeria                                |
| Expo File System  | Manipulação e armazenamento de arquivos                      |

## 6. Aplicação do hardware sorteado

O grupo de hardware utilizado no projeto contempla câmera, galeria e manipulação de arquivos.

Esses recursos foram integrados ao cadastro de pets, permitindo a personalização do perfil por meio de uma fotografia.

O aplicativo utiliza o Expo Image Picker para selecionar imagens da galeria, o Expo Camera para acessar a câmera e o Expo File System para armazenar as imagens localmente.

A seleção de imagens da galeria foi validada no emulador Android. A captura direta pela câmera apresentou limitações durante os testes no ambiente emulado.

## 7. Descrição das telas

### Tela inicial

Apresenta a identidade visual do AuDay e permite iniciar a navegação pelo aplicativo.

### Tela de login

Apresenta os campos de e-mail e senha, além das opções de cadastro e recuperação de senha.

### Tela de cadastro de tutor

Apresenta a interface destinada ao cadastro de novos tutores.

### Tela de recuperação de senha

Apresenta a interface destinada à recuperação de acesso.

### Tela Meus pets

Apresenta os pets cadastrados no banco de dados local, permitindo adicionar novos pets e acessar seus respectivos diários.

### Tela de cadastro de pet

Permite informar os dados do animal e selecionar uma fotografia para seu perfil.

### Tela Diário do pet

Apresenta as informações do pet selecionado, o resumo das atividades diárias e os registros consultados por meio da API.

Também permite acessar o formulário de registro de novas atividades.

## 8. Formulário principal

O formulário de cadastro de pet utiliza React Hook Form e possui os seguintes campos:

- Nome.
- Raça.
- Data de nascimento.
- Sexo.
- Observações.

Os campos obrigatórios possuem validações, apresentando feedback visual quando não são preenchidos corretamente.

Após o preenchimento e a validação, os dados são armazenados localmente utilizando SQLite.

O aplicativo também possui um formulário de registro de atividades, composto pelos campos:

- Tipo de atividade.
- Descrição.
- Data.
- Horário.

Esse formulário utiliza React Hook Form para gerenciamento e validação dos dados e Axios para envio das informações à API externa.

## 9. Integração com API

A comunicação com a API externa é realizada utilizando Axios e requisições HTTP assíncronas.

| Método | Endpoint    | Finalidade                       |
| ------ | ----------- | -------------------------------- |
| GET    | /atividades | Consultar atividades cadastradas |
| POST   | /atividades | Registrar novas atividades       |

O aplicativo implementa indicadores de carregamento e mensagens de sucesso e erro para fornecer feedback ao usuário durante as operações.

As atividades são associadas ao identificador do pet, permitindo a apresentação dos registros em seu diário individual.

## 10. Persistência de dados

O aplicativo utiliza SQLite para armazenar localmente os dados dos pets cadastrados.

As informações permanecem disponíveis após o encerramento e a reabertura do aplicativo.

Os registros de atividades são armazenados externamente por meio do MockAPI.

## 11. Como executar o projeto

**Pré-requisitos**

- Node.js.
- Git.
- Expo Go ou emulador Android.

**Clonar o repositório:**

    git clone https://github.com/BiancaB3/AuDay.git

**Acessar o diretório:**

    cd AuDay

**Instalar as dependências:**

    npm install

**Configurar a API:**

Criar um arquivo .env na raiz do projeto e adicionar:

    EXPO_PUBLIC_API_URL=https://6b17a52d130972d84bdc328a.mockapi.io/api/v1

**Executar o aplicativo:**

    npx expo start

## 12. Considerações finais

O AuDay foi desenvolvido como um protótipo acadêmico, contemplando os conceitos de desenvolvimento mobile, componentização, navegação, gerenciamento de formulários, integração com API e persistência local de dados.

As interfaces de login, cadastro de tutor e recuperação de senha possuem caráter demonstrativo, não contemplando autenticação real de usuários nesta versão.

---

**Projeto acadêmico — 2026.2**

Faculdade Senac de Criciúma

Análise e Desenvolvimento de Sistemas — 5ª fase

Desenvolvimento para Dispositivos Móveis

Professor: Fabrício Junior
