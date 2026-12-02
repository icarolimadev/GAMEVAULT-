import React from 'react';

import  {Text, View}  from 'react-native';
import { AppIcon } from '../../components';
import { styles } from '../styles';



export default function Lista() {
  return (
    <View style={styles.container}>

      <View style={styles.header }>
           <AppIcon name="gamepad" style={styles.logo} />
         <Text style={styles.titulo}>GameVault</Text>
      </View>
      
    </View>
  );
}
