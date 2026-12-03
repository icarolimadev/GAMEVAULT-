import {StyleSheet} from 'react-native';
import {colors} from '../../global';
import {typography, fonts} from '../../global';
export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  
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
  marginLeft: 20,
  marginTop: -25,
},

infor: {
  ...typography.caption,
  color: colors.muted,
  marginLeft: -80,
  marginTop: 20,
},







})