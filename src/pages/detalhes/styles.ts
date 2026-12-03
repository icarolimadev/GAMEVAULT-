import {StyleSheet} from 'react-native';
import {colors} from '../../global';
import {typography, fonts} from '../../global';
export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },


  detalhesHeader: {
    backgroundColor: colors.bg,
    width: '100%',
    height: 60,
  },

  detalhesTitle: {
    ...typography.body,
    color: colors.navy,
    fontWeight: 'bold',
    marginTop: 25,
    marginLeft: 50,
  },



  
  header: {
    backgroundColor: colors.navy,
    width: '90%',
    height: 250,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 50,
  },

  titulo: {
    flex: 4,
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
    alignSelf: 'center',
    justifyContent: 'center',
  },

  icon: {
    color: colors.navy,
    position: 'absolute',
    left: 20,
    top: 25,
  },


 title: {
  ...typography.title,
  color: colors.navy,
  marginTop: 20,
  marginLeft: 20,
},


title2: {
  ...typography.title,
  color: colors.navy,
  marginTop: 35,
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
  width: 450,
  height: 250,
  borderRadius: 8,
},

inforContainer: {
  backgroundColor: colors.line,
  width: 100,
  height: 30,
  borderRadius: 8,
  marginTop: 10,
  marginLeft: 20,
  alignItems: 'center',
  justifyContent: 'center',
},

inforContainer2: {

  width: 150,
  height: 30,
  borderRadius: 8,
  marginTop: -30,
  marginLeft: 150,
  alignItems: 'center',
  justifyContent: 'center',
},

infor: {
  ...typography.body,
  color: colors.blue,
  fontWeight: 'bold',
  textAlign: 'center',
},

infor2: {
  ...typography.body,
  color: colors.muted,
  fontWeight: 'bold',
  textAlign: 'center',
},

infor3: {
  ...typography.body,
  color: colors.muted,
  fontWeight: 'bold',
  marginTop: 10,
  marginLeft: 20,
},

starIcon: {
  color: colors.gold,
  position: 'absolute',
  left: -15,
  top: 5,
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
