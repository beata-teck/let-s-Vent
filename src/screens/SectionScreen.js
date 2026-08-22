import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../lib/supabase';

export default function SectionScreen({ route, navigation }) {
  const { section } = route.params;
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from('posts')
      .select('*, profiles(handle), comments(count)')
      .eq('section_id', section.id)
      .order('created_at', { ascending: false });
    if (!error) setPosts(data);
    setLoading(false);
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <View style={[styles.header, { borderBottomColor: section.color }]}>
        <Text style={styles.title}>{section.name}</Text>
        <Text style={styles.subtitle}>{section.description}</Text>
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color="#534AB7" />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          onRefresh={load}
          refreshing={loading}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('PostDetail', { post: item, section })}>
              <View style={styles.cardHeader}>
                <Text style={styles.author}>{item.profiles?.handle ?? 'anonymous'}</Text>
                {item.is_doctor_answer && <Text style={styles.doctorBadge}>Verified doctor</Text>}
              </View>
              <Text style={styles.content} numberOfLines={3}>{item.content}</Text>
              <Text style={styles.meta}>{item.comments?.[0]?.count ?? 0} comments</Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={<Text style={styles.empty}>No posts yet — be the first to share.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1EFE8' },
  header: { padding: 20, borderBottomWidth: 3, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: '600', color: '#2C2C2A' },
  subtitle: { fontSize: 13, color: '#888780', marginTop: 4 },
  list: { padding: 16, gap: 12 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  author: { fontSize: 13, fontWeight: '600', color: '#5F5E5A' },
  doctorBadge: { fontSize: 11, fontWeight: '600', color: '#0F6E56', backgroundColor: '#E1F5EE', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  content: { fontSize: 14, color: '#2C2C2A', lineHeight: 20 },
  meta: { fontSize: 12, color: '#B4B2A9', marginTop: 8 },
  empty: { textAlign: 'center', color: '#888780', marginTop: 40 },
});
