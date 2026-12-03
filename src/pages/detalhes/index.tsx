import React from 'react'; 

import  {Text, Pressable, View, Image, ScrollView}  from 'react-native';
import { AppIcon } from '../../components';
import { styles } from '../detalhes/styles';



export default function Detalhes() {
  return (
    <View style={styles.container}>

        <View style={styles.detalhesHeader }>

            <AppIcon name="arrowLeft" style={styles.icon}/>

            <Text style={styles.detalhesTitle}>
                Detalhes do jogo
            </Text>

        </View>
        
        <ScrollView>
        <View style={styles.header }>
            <Image source={require('../../../assets/img/game1.jpeg')} style={styles.capa1} />
        </View>

        <View>
            <Text style={styles.title}>VALORANT</Text>

            <View style={styles.inforContainer}>
             <Text style={styles.infor}>ação e FPS</Text>
            </View>

            <View style={styles.inforContainer2}>
                <AppIcon name="star" size={20} style={styles.starIcon} />
                <Text style={styles.infor2}>Avaliação via API</Text>
            </View>

            <View>
                <Text style={styles.title2}>Sobre o jogo</Text>

                <Text style={styles.infor3}>
                    Valorant é um jogo de tiro tático gratuito (5v5) da Riot Games, focado em estratégia, precisão e trabalho em equipe.
                </Text>
            </View>


            <View>
                <Text style={styles.title2}>Plataformas</Text>

                <Text style={styles.infor3}>
                    PC (Windows), PlayStation 5 e Xbox Series X|S
                </Text>
            </View>

            
            <Pressable accessibilityRole="button" style={styles.botaoVoltar}>
                <Text style={styles.textoBotaoVoltar}>Voltar ao catálogo</Text>
            </Pressable>





        </View>
        </ScrollView>
    </View>
  );
}
