import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { AppText } from './src/components';
import { colors } from './src/global';
import { useAppFonts } from './src/global/useAppFonts';

export default function App() {
  const [fontsLoaded, fontError] = useAppFonts();

  if (!fontsLoaded) {
    return (
      <View style={styles.container}>
        {fontError ? (
          <Text accessibilityRole="alert">Não foi possível carregar as fontes. Reinicie o aplicativo.</Text>
        ) : (
          <ActivityIndicator color={colors.blue} accessibilityLabel="Carregando fontes" />
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppText>Open up App.tsx to start working on your app!</AppText>
      <StatusBar style="auto" />
    </View>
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
