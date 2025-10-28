import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function App()
{
  const [years, setYears] = useState<string>("")
  const yearsAsInt: number = !isNaN(Number(years)) === true ? Number(years) : 0
  const lowerLimit: number = 220 - yearsAsInt * 0.65
  const upperLimit: number = 220 - yearsAsInt * 0.85

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits calculator</Text>
      <Text style={styles.text}>Enter your age:</Text>
      <TextInput
        placeholder="0"
        keyboardType="number-pad"
        value={years}
        onChangeText={setYears}
      />
      <Text style={styles.text}>Lower limit: {lowerLimit.toFixed(2)} bpm</Text>
      <Text style={styles.text}>Upper limit: {upperLimit.toFixed(2)} bpm</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 16
  },
  heading: {
    fontSize: 24,
    marginTop: 32,
    marginBottom: 16
  },
  text: {
    marginVertical: 16
}
});
