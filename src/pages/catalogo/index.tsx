import React, { useState } from 'react';
import { ActivityIndicator, FlatList, Image, Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { AppIcon } from '../../components';
import { colors } from '../../global';
import { styles } from '../catalogo/styles';
import type { Game } from '../../types/game';

type ListaProps = {
  jogos?: Game[];
  carregando?: boolean;
  erro?: string | null;
  onSolicitarTop10?: () => void;
  onBuscarDetalhes?: (jogoId: Game['id']) => Promise<Pick<Game, 'description' | 'platforms'>>;
};

export default function Lista({ jogos = [], carregando = false, erro = null, onSolicitarTop10, onBuscarDetalhes }: ListaProps) {
  const [jogoSelecionado, setJogoSelecionado] = useState<Game | null>(null);
  const [carregandoDetalhes, setCarregandoDetalhes] = useState(false);
  const [erroDetalhes, setErroDetalhes] = useState<string | null>(null);

  async function abrirDetalhes(jogo: Game) {
    setJogoSelecionado(jogo);
    setErroDetalhes(null);

    if (!onBuscarDetalhes) return;

    setCarregandoDetalhes(true);
    try {
      const detalhes = await onBuscarDetalhes(jogo.id);
      setJogoSelecionado((atual) => atual?.id === jogo.id ? { ...atual, ...detalhes } : atual);
    } catch {
      setErroDetalhes('Não foi possível carregar todas as informações deste jogo.');
    } finally {
      setCarregandoDetalhes(false);
    }
  }

  if (jogoSelecionado) {
    return (
      <View style={styles.container}>
        <View style={styles.detalhesHeader}>
          <Pressable accessibilityRole="button" accessibilityLabel="Voltar ao catálogo" onPress={() => { setJogoSelecionado(null); setErroDetalhes(null); }} style={styles.voltarDetalhes}>
            <AppIcon name="arrowLeft" />
          </Pressable>
          <Text style={styles.detalhesHeaderTitle}>Detalhes do jogo</Text>
        </View>
        <ScrollView contentContainerStyle={styles.detalhesContent}>
          <Image source={{ uri: jogoSelecionado.coverUrl }} style={styles.detalheCapa} />
          <Text style={styles.detalheTitulo}>{jogoSelecionado.title}</Text>
          <View style={styles.badge}><Text style={styles.badgeTexto}>{jogoSelecionado.genre}</Text></View>
          <View style={styles.avaliacao}>
            <AppIcon name="star" size={20} color="gold" />
            <Text style={styles.avaliacaoTexto}>{jogoSelecionado.rating}</Text>
          </View>
          <Text style={styles.secaoTitulo}>Sobre o jogo</Text>
          {carregandoDetalhes ? <ActivityIndicator color={colors.blue} /> : null}
          {erroDetalhes ? <Text style={styles.detalheTexto}>{erroDetalhes}</Text> : null}
          <Text style={styles.detalheTexto}>{jogoSelecionado.description || 'Carregando descrição...'}</Text>
          <Text style={styles.secaoTitulo}>Plataformas</Text>
          <Text style={styles.detalheTexto}>{jogoSelecionado.platforms.join(', ')}</Text>
          <Pressable accessibilityRole="link" onPress={() => { void Linking.openURL('https://rawg.io/'); }} style={styles.creditoRawg}>
            <Text style={styles.creditoRawgTexto}>Dados de jogos por RAWG</Text>
          </Pressable>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <View style={styles.header }>
           <AppIcon name="gamepad" style={styles.logo} />
         <Text style={styles.titulo}>GameVault</Text>
      </View>

      <View >
        <Text style={styles.title}>Explore jogos</Text>
        <Text style={styles.body}>Descubra sua próxima aventura</Text>
      </View>



      <View>
          <Pressable accessibilityRole="button" style={styles.botaoVoltar} onPress={onSolicitarTop10} disabled={carregando}>
                <Text style={styles.textoBotaoVoltar}>Ver Top 10</Text>
            </Pressable>
      </View>

      <Text style={styles.title}>Top 10 jogos</Text>
      {carregando ? (
        <ActivityIndicator color={colors.blue} accessibilityLabel="Carregando jogos" />
      ) : erro ? (
        <Text accessibilityRole="alert" style={styles.mensagem}>{erro}</Text>
      ) : jogos.length === 0 ? (
        <Text style={styles.mensagem}>Os jogos aparecerão aqui quando forem carregados.</Text>
      ) : (
        <FlatList
          style={styles.flatList}
          data={jogos.slice(0, 10)}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.lista}
          ListFooterComponent={(
            <Pressable accessibilityRole="link" onPress={() => { void Linking.openURL('https://rawg.io/'); }} style={styles.creditoRawg}>
              <Text style={styles.creditoRawgTexto}>Dados de jogos por RAWG</Text>
            </Pressable>
          )}
          renderItem={({ item }) => (
            <Pressable accessibilityRole="button" accessibilityLabel={`Ver detalhes de ${item.title}`} style={styles.card} onPress={() => { void abrirDetalhes(item); }}>
              <Image source={{ uri: item.coverUrl }} style={styles.capa1} />
              <View style={styles.cardTexto}>
                <Text style={styles.jogos} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.infor}>Ver informações do jogo</Text>
              </View>
              <AppIcon name="chevronRight" color="muted" />
            </Pressable>
          )}
        />
      )}
    </View>
  );
}
