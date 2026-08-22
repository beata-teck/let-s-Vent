import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';

export default function PostDetailScreen({ route }) {
  const { post, section } = route.params;
  const { session } = useAuth();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const { data, error } = await supabase
      .from('comments')
      .select('*, profiles(handle)')
      .eq('post_id', post.id)
      .order('created_at', { ascending: true });
    if (!error) setComments(data);
  }

  async function submitComment() {
    if (!text.trim() || !session?.user?.id) return;
    const { error } = await supabase
      .from('comments')
      .insert({ post_id: post.id, author_id: session.user.id, content: text.trim() });
    if (!error) {
      setText('');
      load();
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
        <FlatList
          ListHeaderComponent={
            <View style={styles.postCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.author}>{post.profiles?.handle ?? 'anonymous'}</Text>
                {post.is_doctor_answer && <Text style={styles.doctorBadge}>Verified doctor</Text>}
              </View>
              <Text style={styles.content}>{post.content}</Text>
              {post.is_doctor_answer && (
                <Text style={styles.disclaimer}>This is general information, not a diagnosis or a substitute for care from your own doctor.</Text>
              )}
              {section?.is_sensitive && (
                <View style={styles.crisisBanner}>
                  <Text style={styles.crisisText}>If you're in crisis or need immediate support, help is available 24/7. Tap for resources.</Text>
                </View>
              )}
              <Text style={styles.commentsHeading}>{comments.length} comments</Text>
            </View>
          }
          data={comments}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.commentCard}>
              <Text style={styles.commentAuthor}>{item.profiles?.handle ?? 'anonymous'}</Text>
              <Text style={styles.commentContent}>{item.content}</Text>
            </View>
          )}
        />
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Add a comment..."
            placeholderTextColor="#B4B2A9"
            value={text}
            onChangeText={setText}
          />
          <TouchableOpacity style={styles.sendButton} onPress={submitComment}>
            <Text style={styles.sendText}>Post</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1EFE8' },
  list: { padding: 16, gap: 10 },
  postCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  author: { fontSize: 14, fontWeight: '600', color: '#5F5E5A' },
  doctorBadge: { fontSize: 11, fontWeight: '600', color: '#0F6E56', backgroundColor: '#E1F5EE', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  content: { fontSize: 15, color: '#2C2C2A', lineHeight: 22 },
  disclaimer: { fontSize: 12, color: '#854F0B', backgroundColor: '#FAEEDA', padding: 10, borderRadius: 8, marginTop: 12 },
  crisisBanner: { backgroundColor: '#FCEBEB', padding: 12, borderRadius: 8, marginTop: 12 },
  crisisText: { fontSize: 12, color: '#791F1F', lineHeight: 18 },
  commentsHeading: { fontSize: 13, fontWeight: '600', color: '#888780', marginTop: 16 },
  commentCard: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 2 },
  commentAuthor: { fontSize: 13, fontWeight: '600', color: '#5F5E5A', marginBottom: 4 },
  commentContent: { fontSize: 14, color: '#2C2C2A', lineHeight: 20 },
  inputRow: { flexDirection: 'row', padding: 12, gap: 8, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#EDEBE3' },
  input: { flex: 1, backgroundColor: '#F1EFE8', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14 },
  sendButton: { backgroundColor: '#534AB7', borderRadius: 20, paddingHorizontal: 16, justifyContent: 'center' },
  sendText: { color: '#fff', fontWeight: '600', fontSize: 13 },
});
