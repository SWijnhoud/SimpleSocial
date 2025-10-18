import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, RefreshControl, Button } from 'react-native';
import { supabase } from '../lib/supabase';
import PostCard from '../components/PostCard';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Feed'>;

export default function FeedScreen() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<Nav>();

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.rpc('get_feed');
    if (!error && data) setPosts(data);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <View style={{ flex: 1 }}>
      <Button title="Compose" onPress={() => navigation.navigate('Compose')} />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard post={item} onPress={() => navigation.navigate('Post', { postId: item.id })} />
        )}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
      />
    </View>
  );
}
