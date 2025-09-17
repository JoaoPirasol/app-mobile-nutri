// app/onboarding.tsx

import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
// AQUI TAMBÉM IMPORTAMOS O TIPO 'UserData' PARA NOS AJUDAR
import { calculateNutritionalInfo, UserData } from '../services/nutritionCalculator'; 

const OnboardingPage = () => {
  // ▼▼▼ AS CORREÇÕES ESTÃO NESSAS 3 LINHAS ▼▼▼
  // Dizemos ao TypeScript que 'gender' pode ser um dos tipos de gender DENTRO de UserData, ou um texto vazio.
  const [gender, setGender] = useState<UserData['gender'] | ''>('');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [activityLevel, setActivityLevel] = useState<UserData['activityLevel'] | ''>('');
  const [goal, setGoal] = useState<UserData['goal'] | ''>('');

  const handleFinish = () => {
    if (!gender || !age || !height || !weight || !activityLevel || !goal) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    const userData = {
      gender,
      age: Number(age),
      height: Number(height),
      weight: Number(weight),
      activityLevel,
      goal,
    };

    // Agora o TypeScript sabe que, após a validação, 'userData' está correto.
    const results = calculateNutritionalInfo(userData);

    Alert.alert(
      'Seu Plano Inicial',
      `Calorias Diárias: ${results.finalCalories} kcal\n\n` +
      `Proteínas: ${results.macros.protein} g\n` +
      `Carboidratos: ${results.macros.carbs} g\n` +
      `Gorduras: ${results.macros.fat} g\n\n` +
      `(TMB: ${results.tmb} kcal | GCT: ${results.gct} kcal)`
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* O RESTO DO CÓDIGO É EXATAMENTE O MESMO DE ANTES */}
      <Text style={styles.title}>Quase lá!</Text>
      <Text style={styles.subtitle}>Precisamos de mais algumas informações para personalizar seu plano.</Text>
      <Text style={styles.label}>Qual seu sexo biológico?</Text>
      <View style={styles.optionContainer}>
        <TouchableOpacity style={[styles.optionButton, gender === 'male' && styles.selectedOption]} onPress={() => setGender('male')}>
          <Text style={[styles.optionText, gender === 'male' && styles.selectedText]}>Masculino</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.optionButton, gender === 'female' && styles.selectedOption]} onPress={() => setGender('female')}>
          <Text style={[styles.optionText, gender === 'female' && styles.selectedText]}>Feminino</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.label}>Idade</Text>
      <TextInput style={styles.input} placeholder="Ex: 25" keyboardType="numeric" value={age} onChangeText={setAge} />
      <Text style={styles.label}>Altura (em cm)</Text>
      <TextInput style={styles.input} placeholder="Ex: 175" keyboardType="numeric" value={height} onChangeText={setHeight} />
      <Text style={styles.label}>Peso (em kg)</Text>
      <TextInput style={styles.input} placeholder="Ex: 70.5" keyboardType="decimal-pad" value={weight} onChangeText={setWeight} />
      <Text style={styles.label}>Qual seu nível de atividade física?</Text>
      <TouchableOpacity style={[styles.optionButtonFull, activityLevel === 'sedentary' && styles.selectedOption]} onPress={() => setActivityLevel('sedentary')}><Text style={[styles.optionText, activityLevel === 'sedentary' && styles.selectedText]}>Sedentário (pouco ou nenhum exercício)</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.optionButtonFull, activityLevel === 'light' && styles.selectedOption]} onPress={() => setActivityLevel('light')}><Text style={[styles.optionText, activityLevel === 'light' && styles.selectedText]}>Leve (exercício leve 1-3 dias/semana)</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.optionButtonFull, activityLevel === 'moderate' && styles.selectedOption]} onPress={() => setActivityLevel('moderate')}><Text style={[styles.optionText, activityLevel === 'moderate' && styles.selectedText]}>Moderado (exercício moderado 3-5 dias/semana)</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.optionButtonFull, activityLevel === 'very_active' && styles.selectedOption]} onPress={() => setActivityLevel('very_active')}><Text style={[styles.optionText, activityLevel === 'very_active' && styles.selectedText]}>Muito Ativo (exercício intenso 6-7 dias/semana)</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.optionButtonFull, activityLevel === 'high' && styles.selectedOption]} onPress={() => setActivityLevel('high')}><Text style={[styles.optionText, activityLevel === 'high' && styles.selectedText]}>Intenso (exercício intenso diário ou treinos 2x/dia)</Text></TouchableOpacity>
      <Text style={styles.label}>Qual seu objetivo principal?</Text>
      <TouchableOpacity style={[styles.optionButtonFull, goal === 'deficit_light' && styles.selectedOption]} onPress={() => setGoal('deficit_light')}><Text style={[styles.optionText, goal === 'deficit_light' && styles.selectedText]}>Déficit Leve (perda lenta e sustentável)</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.optionButtonFull, goal === 'deficit_moderate' && styles.selectedOption]} onPress={() => setGoal('deficit_moderate')}><Text style={[styles.optionText, goal === 'deficit_moderate' && styles.selectedText]}>Déficit Moderado (perda mais rápida e segura)</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.optionButtonFull, goal === 'deficit_aggressive' && styles.selectedOption]} onPress={() => setGoal('deficit_aggressive')}><Text style={[styles.optionText, goal === 'deficit_aggressive' && styles.selectedText]}>Déficit Agressivo (cutting rápido, difícil de manter)</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.optionButtonFull, goal === 'maintenance' && styles.selectedOption]} onPress={() => setGoal('maintenance')}><Text style={[styles.optionText, goal === 'maintenance' && styles.selectedText]}>Manutenção (manter o peso/recomposição corporal)</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.optionButtonFull, goal === 'surplus_light' && styles.selectedOption]} onPress={() => setGoal('surplus_light')}><Text style={[styles.optionText, goal === 'surplus_light' && styles.selectedText]}>Superávit Leve (ganho de massa com mínimo de gordura)</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.optionButtonFull, goal === 'surplus_moderate' && styles.selectedOption]} onPress={() => setGoal('surplus_moderate')}><Text style={[styles.optionText, goal === 'surplus_moderate' && styles.selectedText]}>Superávit Moderado (bulking controlado)</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.optionButtonFull, goal === 'surplus_aggressive' && styles.selectedOption]} onPress={() => setGoal('surplus_aggressive')}><Text style={[styles.optionText, goal === 'surplus_aggressive' && styles.selectedText]}>Superávit Agressivo (ganho rápido, acumula mais gordura)</Text></TouchableOpacity>
      <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
        <Text style={styles.finishButtonText}>Finalizar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    contentContainer: { padding: 20, paddingBottom: 50 },
    title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
    subtitle: { fontSize: 16, textAlign: 'center', color: '#666', marginBottom: 30 },
    label: { fontSize: 16, fontWeight: '600', color: '#333', marginTop: 20, marginBottom: 10 },
    input: { backgroundColor: '#fff', paddingHorizontal: 15, paddingVertical: 12, borderRadius: 10, fontSize: 16, borderWidth: 1, borderColor: '#ddd' },
    optionContainer: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
    optionButton: { flex: 1, padding: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, alignItems: 'center', backgroundColor: '#fff' },
    optionButtonFull: { padding: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, alignItems: 'center', backgroundColor: '#fff', marginBottom: 10 },
    selectedOption: { backgroundColor: '#4caf50', borderColor: '#4caf50' },
    optionText: { fontSize: 16, color: '#333', textAlign: 'center' },
    selectedText: { color: '#fff', fontWeight: 'bold' },
    finishButton: { backgroundColor: '#2e7d32', paddingVertical: 15, borderRadius: 10, alignItems: 'center', marginTop: 40 },
    finishButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default OnboardingPage;