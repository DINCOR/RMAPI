import React, {useState} from 'react';
import {View, Text, TextInput, Button, StyleSheet} from 'react-native';

export default function App() {
  const [t, setT] = useState('');
  const [result, setResult] = useState('');

  const calculate = async () => {
    const response = await fetch(`https://vending-borax-reorder.ngrok-free.dev/api.php?t=${t}`, {
      headers: {'ngrok-skip-browser-warning': 'true'},
    });
    const data = await response.json(); 
    setResult(`Расстояние: ${data.distance} м\nСкорость: ${data.speed} м/с`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>S = t³ − √t</Text>
      <TextInput
        style={styles.input}
        placeholder="Введите T (сек)"
        keyboardType="numeric"
        value={t}
        onChangeText={setT}
      />
      <Button title="Рассчитать" onPress={calculate} />
      <Text style={styles.result}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', padding: 20},
  title: {fontSize: 24, textAlign: 'center', marginBottom: 20},
  input: {borderWidth: 1, borderColor: '#999', padding: 10, marginBottom: 10, fontSize: 16},
  result: {fontSize: 18, marginTop: 20},
});
