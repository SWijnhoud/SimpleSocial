import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { supabase } from '../lib/supabase';

export default function PostScreen({ route }: any) {
  const { postId } = route.params;
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('posts_view').select('*').eq('id', postId).single();
      setPost(data);
    })();
  }, [postId]);

  if (!post) return <View style={{ padding: 16 }}><Text>Loading…</Text></View>;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: '700' }}>{post.author_name}</Text>
      <Text style={{ marginVertical: 12 }}>{post.content}</Text>
      <Text>❤️ {post.like_count}  💬 {post.comment_count}</Text>
    </View>
  );
}
