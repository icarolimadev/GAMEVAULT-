import {StyleSheet} from 'react-native';
import {colors} from '../../global';
import {typography, fonts} from '../../global';
export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  lista: { paddingBottom: 24 },
  flatList: { flex: 1 },
  cardTexto: { flex: 1, marginLeft: 16 },
  mensagem: { ...typography.body, color: colors.muted, marginHorizontal: 20, marginTop: 12 },
  loading: { color: colors.blue },
  detalhesHeader: { height: 60, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 },
  voltarDetalhes: { padding: 8 },
  detalhesHeaderTitle: { ...typography.body, color: colors.navy, fontWeight: 'bold', marginLeft: 12 },
  detalhesContent: { paddingBottom: 32 },
  detalheCapa: { width: '100%', height: 240, backgroundColor: colors.line },
  detalheTitulo: { ...typography.title, color: colors.navy, marginTop: 20, marginHorizontal: 20 },
  badge: { backgroundColor: colors.line, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, alignSelf: 'flex-start', marginTop: 12, marginLeft: 20 },
  badgeTexto: { ...typography.caption, color: colors.blue },
  avaliacao: { flexDirection: 'row', alignItems: 'center', marginTop: 12, marginLeft: 20, gap: 6 },
  avaliacaoTexto: { ...typography.body, color: colors.muted },
  secaoTitulo: { ...typography.section, color: colors.navy, marginTop: 28, marginHorizontal: 20 },
  detalheTexto: { ...typography.body, color: colors.muted, marginTop: 8, marginHorizontal: 20 },
  creditoRawg: { alignSelf: 'flex-start', marginHorizontal: 20, marginTop: 20, marginBottom: 24, paddingVertical: 8 },
  creditoRawgTexto: { ...typography.caption, color: colors.blue, textDecorationLine: 'underline' },

  
  header: {
    backgroundColor: colors.navy,
    width: '100%',
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: 50,
  },

  titulo: {
    flex: 4,
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
  },

  logo: {
    color: colors.white,
    height: 40,
    width: 40,
    position: 'absolute',
    left: 18,
    top: 25,
  },


 title: {
  ...typography.title,
  color: colors.navy,
  marginTop: 20,
  marginLeft: 20,
},

body: {
  ...typography.body,
  color: colors.muted,
  marginTop: 4,
  marginLeft: 20,
},

searchIcon: {
  
  color: colors.muted,
  position: 'relative',
  left: 30,
  top: 38,
  zIndex: 1,
  elevation: 1,
},

searchInput: {
  ...typography.body,
  color: colors.navy,
  backgroundColor: colors.white,
  borderRadius: 8,
  paddingLeft: 40,
  paddingVertical: 10,
  marginTop: 4,
  marginHorizontal: 20,
},

card: {
  backgroundColor: colors.white,
  borderRadius: 8,
  padding: 20,
  marginTop: 20,
  marginHorizontal: 20,
  flexDirection: 'row',
  alignItems: 'center',
},

capa1: {
  width: 82,
  height: 60,
  borderRadius: 8,
  resizeMode: 'cover',
},

jogos: {
  ...typography.section,
  fontWeight: 'semibold',
  color: colors.navy,
  marginLeft: 0,
},

infor: {
  ...typography.caption,
  color: colors.muted,
  marginTop: 6,
},

botaoVoltar: {
  backgroundColor: colors.blue,
  borderRadius: 12,
  minHeight: 54,
  marginHorizontal: 20,
  marginTop: 48,
  marginBottom: 36,
  paddingHorizontal: 16,
  paddingVertical: 14,
  alignItems: 'center',
  justifyContent: 'center',
},

textoBotaoVoltar: {
  fontFamily: fonts.bold,
  fontSize: 18,
  lineHeight: 26,
  color: colors.white,
  textAlign: 'center',
},





})
