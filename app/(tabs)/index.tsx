import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function TabIndex() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao APP 1</Text>
      <Text style={styles.subtitle}>Projeto React Native com Expo</Text>
      
      <Link href="/supermarket" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>🛒 Abrir SuperMarket App</Text>
        </TouchableOpacity>
      </Link>

      <Text style={styles.instructions}>
        Esta é a tela inicial. Toque no botão acima para ver o APP 1 completo com todos os componentes.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 40,
    color: '#666',
    textAlign: 'center'
  },
  button: {
    backgroundColor: '#2E8B57',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
    width: 250
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600'
  },
  instructions: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginHorizontal: 20
  }
});