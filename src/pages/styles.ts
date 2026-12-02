import {StyleSheet} from 'react-native';
import {colors} from '../global';

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.line,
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









})