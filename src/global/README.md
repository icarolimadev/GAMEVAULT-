# Identidade visual GameVault

Tema compartilhado em `src/global`; componentes reutilizáveis em `src/components`.
As telas existentes ficam em `src/pages`. Quando houver navegação, suas rotas devem
ficar em `src/app`, conforme o AGENTS.md. Nenhuma navegação foi adicionada aqui.

## Uso em uma tela

```tsx
import { View } from 'react-native';
import { AppIcon, AppText } from '../components';
import { colors, spacing, radii } from '../global';

export default function Example() {
  return (
    <View style={{ backgroundColor: colors.white, padding: spacing.lg, borderRadius: radii.md }}>
      <AppText variant="title">GameVault</AppText>
      <AppText color="muted">Descubra sua próxima aventura.</AppText>
      <AppIcon name="star" color="gold" />
    </View>
  );
}
```

## Cores da referência

| Nome | Valor | Uso |
| --- | --- | --- |
| navy | #101E36 | Texto principal e fundos escuros |
| blue | #2459D3 | Ações principais |
| white | #FFFFFF | Cards e texto sobre fundo escuro |
| bg | #F3F6FB | Fundo da aplicação |
| muted | #64748B | Texto secundário |
| line | #DCE4EF | Bordas e divisórias |
| gold | #D97706 | Avaliações |

## Fontes

Inter Regular (400), Semibold (600) e Bold (700), incluídas pelo pacote
`@expo-google-fonts/inter`, sem download de fontes durante o uso do aplicativo.
`useAppFonts` carrega os arquivos em `App.tsx` antes de renderizar o conteúdo.

Use `AppText` para aplicar Inter automaticamente. O `Text` nativo não herda a fonte.
Em `TextInput` ou estilos próprios, utilize `fonts.regular` ou `typography.body`.
Evite combinar `fontWeight` com as famílias específicas de cada peso.

| Variante | Tamanho | Peso |
| --- | --- | --- |
| title | 28 | Bold |
| section | 20 | Semibold |
| body | 16 | Regular |
| caption | 12 | Regular |
| button | 16 | Semibold |

O tamanho do título (28), as alturas de linha e a variante de botão são padrões
de implementação; a referência explicita 20, 16 e 12 para seção, corpo e legenda.

## Ícones Lucide

`AppIcon` oferece `gamepad`, `search`, `arrowLeft`, `chevronRight` e `star`.
Padrões: tamanho 24, traço 2 e cor navy. `color` aceita os nomes da paleta;
`size` e `strokeWidth` podem ser personalizados. Ícones são decorativos por padrão:
em botões, coloque o `accessibilityLabel` no elemento interativo.

## Espaçamento e cantos

- `spacing`: xs 4, sm 8, md 12, lg 16, xl 20, xxl 24.
- `radii`: sm 8, md 12, lg 24.

Também é possível importar `theme` para acessar todos os tokens num único objeto.

## Documentação consultada

- [Fontes no Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/font/)
- [SVG no Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/svg/)
- [Lucide para React Native](https://lucide.dev/guide/react-native)
