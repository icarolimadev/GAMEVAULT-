import React from 'react';

import  {Text, TextInput, View, Image}  from 'react-native';
import { AppIcon } from '../../components';
import { styles } from '../styles';
import MaterialIcons from '@react-native-vector-icons/material-icons';



export default function Lista() {
  return (
    <View style={styles.container}>

      <View style={styles.header }>
           <AppIcon name="gamepad" style={styles.logo} />
         <Text style={styles.titulo}>GameVault</Text>
      </View>

      <View >
        <Text style={styles.title}>Expore jogos</Text>
        <Text style={styles.body}>Descubra sua próxima aventura</Text>
      </View>

      <View>
        <AppIcon name="search" size={22} style={styles.searchIcon} />
        <TextInput style={styles.searchInput}  placeholder="Buscar no catálogo" placeholderTextColor="#A0A0A0">
        </TextInput>
      </View>

      <View>
        <Text style={styles.title}>Top 10 jogos</Text>
      </View>

      <View style={styles.card}>
         
          <Image  source={require('../../../assets/img/game1.jpeg')} style={styles.capa1} />

          <Text style={styles.jogos}> Valorant</Text>
          
          <Text style={styles.infor}>
              Ver informações do jogo
          </Text>








      </View>






    </View>
  );
}
