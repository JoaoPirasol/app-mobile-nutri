// app/index.tsx

import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Link } from 'expo-router';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>NutriApp</Text>
      <Text style={styles.subtitle}>Sua jornada para uma vida mais saudável começa aqui.</Text>

      {/* Usamos o componente Link do Expo Router para navegar para outras telas */}
      <Link href="/login" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/register" asChild>
        <TouchableOpacity style={[styles.button, styles.buttonOutline]}>
          <Text style={[styles.buttonText, styles.buttonOutlineText]}>Cadastre-se</Text>
        </TouchableOpacity>
      </Link>

    </View>
  );
}

// Aqui fica toda a parte de estilização da nossa tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', // Um fundo cinza claro
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2e7d32', // Um verde escuro
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#616161', // Um cinza para o subtítulo
    textAlign: 'center',
    marginBottom: 50,
  },
  button: {
    backgroundColor: '#4caf50', // Cor principal do botão
    paddingVertical: 15,
    paddingHorizontal: 80,
    borderRadius: 25, // Bordas arredondadas
    marginBottom: 15,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#4caf50',
  },
  buttonOutlineText: {
    color: '#4caf50',
  },
});