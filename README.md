<div align="center">

# 🎮 GAMEVAULT

### Um espaço para explorar jogos e praticar desenvolvimento mobile.

Aplicativo experimental feito com **Expo** e **React Native**. O projeto combina uma interface para descobrir jogos com exercícios práticos de integração com API e organização de uma aplicação mobile.

[Começar](#-como-executar) · [Como usar](#-como-usar-o-app) · [Tecnologias](#-tecnologias)

</div>

---

## 💡 Sobre o projeto

O GameVault é um projeto de teste e aprendizado. A ideia é aprender novas tecnologias construindo um aplicativo real, praticar desenvolvimento mobile multiplataforma e experimentar conceitos como componentes, estado, TypeScript, consumo de API e tratamento de erros.

O app apresenta um catálogo de jogos com avaliação, gênero e imagem. Ao abrir um jogo, é possível consultar detalhes e plataformas disponíveis. Os dados vêm da [RAWG Video Games Database](https://rawg.io/apidocs).

> Este projeto é experimental e pode mudar conforme novos aprendizados e funcionalidades forem adicionados.

### 📸 Telas do aplicativo

| Catálogo de jogos | Detalhes do jogo | Descrição e plataformas |
|:--:|:--:|:--:|
| ![Tela do catálogo GameVault](/docs/images/gamevault-catalogo.jpeg) | ![Tela de detalhes do jogo](/docs/images/gamevault-detalhes-jogo.jpeg) | ![Descrição e plataformas do jogo](/docs/images/gamevault-detalhes-plataformas.jpeg) |

## ✨ O que já dá para fazer

- Consultar uma lista de até 10 jogos mais bem avaliados pela RAWG.
- Abrir um jogo para ver sua descrição, avaliação, gênero e plataformas.
- Ver indicadores durante o carregamento e mensagens quando ocorre um erro.
- Explorar uma interface mobile com identidade visual própria.

## 🧰 Tecnologias

- [React Native](https://reactnative.dev/) — construção da interface mobile.
- [Expo](https://expo.dev/) — execução e desenvolvimento do app.
- [TypeScript](https://www.typescriptlang.org/) — tipagem do código.
- [RAWG API](https://rawg.io/apidocs) — informações sobre jogos.
- [Material Icons](https://github.com/oblador/react-native-vector-icons) — ícones da interface.

## 📱 Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.
- Um celular com Expo Go ou um emulador Android/iOS.
- Uma chave de API da RAWG para carregar os dados do catálogo.

### Instalação

1. Clone o repositório e entre na pasta do projeto:

   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd GAMEVAULT
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie na raiz do projeto um arquivo `.env.local` com sua chave RAWG:

   ```env
   EXPO_PUBLIC_RAWG_API_KEY=SUA_CHAVE_RAWG
   ```

4. Inicie o Expo:

   ```bash
   npx expo start
   ```

5. Escaneie o QR code com o Expo Go ou abra o app em um emulador pelas opções exibidas no terminal.

> O arquivo `.env.local` é local e não deve ser enviado ao GitHub. Variáveis com prefixo `EXPO_PUBLIC_` ficam acessíveis no aplicativo compilado; não use esse mecanismo para guardar segredos. Para detalhes sobre a chave, atribuição e integração, consulte [`docs/integracao-rawg.md`](docs/integracao-rawg.md).

## 🕹️ Como usar o app

1. Na tela inicial, toque em **Ver Top 10** para buscar os jogos.
2. Aguarde os resultados aparecerem no catálogo.
3. Toque em um cartão para consultar os detalhes do jogo.
4. Use a seta de voltar para retornar à lista.

É necessária uma conexão com a internet para buscar os dados na RAWG.

## 📁 Organização do projeto

```text
.
├── App.tsx                  # ponto de entrada e estado da aplicação
├── assets/                  # ícones e imagens
├── docs/                    # documentação complementar
└── src/
    ├── components/          # componentes compartilhados
    ├── global/              # cores, tipografia e espaçamentos
    ├── pages/catalogo/      # catálogo e detalhes dos jogos
    ├── services/            # comunicação com a API
    └── types/                # tipos usados pelo app
```

## 📚 Para continuar aprendendo

A integração com a RAWG está documentada passo a passo em [`docs/integracao-rawg.md`](docs/integracao-rawg.md), incluindo o caminho dos dados, tratamento de erros e ideias de exercícios. Você também pode usar o projeto para testar mudanças na interface, adicionar informações aos jogos ou experimentar outra API.

## 🔐 Sobre a API e atribuição

A RAWG fornece os dados apresentados pelo app. Confira os [termos e requisitos de atribuição da RAWG](https://rawg.io/apidocs) antes de publicar ou distribuir o projeto. O app exibe uma referência à RAWG junto aos dados dos jogos.

## 📄 Licença

Consulte o arquivo [`LICENSE`](LICENSE) para informações sobre a licença do projeto.

---

<div align="center">

Feito como projeto de aprendizado, um passo de cada vez. 🚀

</div>
