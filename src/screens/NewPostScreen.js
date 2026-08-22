import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';

export default function NewPostScreen({ route, navigation }) {
  const { sections } = route.params;
  const { session } = useAuth();
  const [selectedSection, setSelectedSection] = useState(sections[0]?.id);
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    if (!text.trim() || !session?.user?.id) return;
    setSubmitting(true);
    const { error } = await supabase
      .from('posts')
      .insert({ section_id: selectedSection, author_id: session.user.id, content: text.trim() });
    setSubmitting(false);
    if (error) {
      Alert.alert('Something went wrong', error.message);
      return;
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>Section</Text>
        <View style={styles.chipRow}>
          {sections.map((s) => (
            <TouchableOpacity
              key={s.id}
              style={[styles.chip, selectedSection === s.id && { backgroundColor: s.color }]}
              onPress={() => setSelectedSection(s.id)}
            >
              <Text style={[styles.chipText, selectedSection === s.id && styles.chipTextActive]}>{s.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>What's on your mind?</Text>
        <TextInput
          style={styles.input}
          multiline
          placeholder="You're posting anonymously..."
          placeholderTextColor="#B4B2A9"
          value={text}
          onChangeText={setText}
        />

        <Text style={styles.hint}>Your handle is never linked to your real identity.</Text>
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={submit} disabled={submitting}>
        {submitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Post anonymously</Text>}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20 },
  label: { fontSize: 13, fontWeight: '600', color: '#5F5E5A', marginBottom: 10, marginTop: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F1EFE8' },
  chipText: { fontSize: 13, color: '#5F5E5A', fontWeight: '600' },
  chipTextActive: { color: '#fff' },
  input: { minHeight: 140, backgroundColor: '#F1EFE8', borderRadius: 12, padding: 14, fontSize: 15, color: '#2C2C2A', textAlignVertical: 'top' },
  hint: { fontSize: 12, color: '#888780', marginTop: 10 },
  button: { backgroundColor: '#534AB7', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginHorizontal: 20, marginBottom: 20 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
