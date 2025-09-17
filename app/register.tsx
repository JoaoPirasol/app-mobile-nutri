// app/register.tsx

import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Link, useRouter } from 'expo-router';

const RegisterPage = () => {
  // Criamos "memórias" (estados) para guardar o que o usuário digita
  const router = useRouter(); 
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Função que será chamada quando o botão for pressionado
  const handleRegister = () => {
    // Por enquanto, vamos apenas mostrar um alerta com os dados
    Alert.alert(
      'Dados do Cadastro',
      `Nome: ${name}\nEmail: ${email}\nSenha: ${password}`
    );
     router.push('/onboarding')
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crie sua Conta</Text>
      
      {/* Campo de Nome */}
      <TextInput
        style={styles.input}
        placeholder="Nome Completo"
        placeholderTextColor="#999"
        value={name}
        onChangeText={setName} // A cada letra digitada, atualiza a "memória" name
      />
      
      {/* Campo de Email */}
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        placeholderTextColor="#999"
        keyboardType="email-address" // Mostra um teclado otimizado para email
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      {/* Campo de Senha */}
      <TextInput
        style={styles.input}
        placeholder="Crie uma senha"
        placeholderTextColor="#999"
        secureTextEntry={true} // Esconde o texto da senha (mostra bolinhas)
        value={password}
        onChangeText={setPassword}
      />
      
      {/* Botão de Cadastro */}
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Criar Conta</Text>
      </TouchableOpacity>

      <Link href="/login" style={styles.link}>
        Já tem uma conta? Faça login
      </Link>
    </View>
  );
}

export default RegisterPage;

// Estilos para deixar a tela bonita
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 40,
  },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#4caf50',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  link: {
    marginTop: 20,
    textAlign: 'center',
    color: '#4caf50',
    fontSize: 16,
  }
});