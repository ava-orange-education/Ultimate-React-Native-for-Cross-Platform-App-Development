import { View, Text } from 'react-native';

export default function ListaNomes() {
  const nomes = ['Alice', 'Bob', 'Charlie'];

  return (
    <View>
      {nomes.map((nome, index) => (
        <Text key={index}>Olá, {nome}!</Text>
      ))}
    </View>
  );
}
