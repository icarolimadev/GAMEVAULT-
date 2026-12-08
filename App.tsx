import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors } from './src/global';
import { useAppFonts } from './src/global/useAppFonts';
import Lista from './src/pages/catalogo';
import { getGameDetails, getTopRatedGames } from './src/services/rawg';
import type { Game } from './src/types/game';
import { useState } from 'react';

export default function App() {
  const [fontsLoaded, fontError] = useAppFonts();
  const [jogos, setJogos] = useState<Game[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function buscarTop10() {
    setCarregando(true);
    setErro(null);

    try {
      const jogosRecebidos = await getTopRatedGames();
      setJogos(jogosRecebidos);
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Não foi possível carregar os jogos.');
    } finally {
      setCarregando(false);
    }
  }

  if (!fontsLoaded) {
    return (
      <View style={styles.container}>
        {fontError ? (
          <Text accessibilityRole="alert">Não foi possível carregar as fontes.</Text>
        ) : (
          <ActivityIndicator color={colors.blue} accessibilityLabel="Carregando aplicativo" />
        )}
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <Lista
        jogos={jogos}
        carregando={carregando}
        erro={erro}
        onSolicitarTop10={buscarTop10}
        onBuscarDetalhes={getGameDetails}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
