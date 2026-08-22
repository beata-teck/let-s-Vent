import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OnboardingScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>LetsVent</Text>
        <Text style={styles.tagline}>A safe, anonymous space to talk about what you're going through</Text>

        <View style={styles.pointRow}>
          <Text style={styles.pointTitle}>Completely anonymous</Text>
          <Text style={styles.pointBody}>No real names, no public profiles. You choose an anonymous handle.</Text>
        </View>
        <View style={styles.pointRow}>
          <Text style={styles.pointTitle}>Condition-based communities</Text>
          <Text style={styles.pointBody}>Rare conditions, addiction, chronic illness, mental health, and more.</Text>
        </View>
        <View style={styles.pointRow}>
          <Text style={styles.pointTitle}>Verified doctor input</Text>
          <Text style={styles.pointBody}>Doctors can weigh in, clearly labeled — never a substitute for real care.</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('Home')}>
        <Text style={styles.buttonText}>Continue anonymously</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 24, justifyContent: 'space-between' },
  content: { marginTop: 40 },
  logo: { fontSize: 32, fontWeight: '600', color: '#3C3489', marginBottom: 8 },
  tagline: { fontSize: 16, color: '#444441', marginBottom: 36, lineHeight: 22 },
  pointRow: { marginBottom: 24 },
  pointTitle: { fontSize: 16, fontWeight: '600', color: '#26215C', marginBottom: 4 },
  pointBody: { fontSize: 14, color: '#5F5E5A', lineHeight: 20 },
  button: { backgroundColor: '#534AB7', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 24 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
