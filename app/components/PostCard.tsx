import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import dayjs from '../lib/dayjs';

type Props = {
  post: any;
  onPress?: () => void;
  onLike?: () => void;
};

export default function PostCard({ post, onPress, onLike }: Props) {
  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 12, borderBottomWidth: 1, borderColor: '#eee' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <Image source={{ uri: post.author_avatar_url }} style={{ width: 36, height: 36, borderRadius: 18, marginRight: 8 }} />
        <View>
          <Text style={{ fontWeight: '600' }}>{post.author_name}</Text>
          <Text style={{ color: '#666', fontSize: 12 }}>{dayjs(post.created_at).fromNow()}</Text>
        </View>
      </View>
      <Text style={{ marginBottom: 8 }}>{post.content}</Text>
      {post.image_url ? <Image source={{ uri: post.image_url }} style={{ width: '100%', height: 260, borderRadius: 12 }} /> : null}
      <View style={{ flexDirection: 'row', marginTop: 8 }}>
        <TouchableOpacity onPress={onLike}><Text>❤️ {post.like_count || 0}</Text></TouchableOpacity>
        <Text style={{ marginLeft: 16 }}>💬 {post.comment_count || 0}</Text>
        {post.visibility === 'friends' ? <Text style={{ marginLeft: 16 }}>👥 Friends</Text> : <Text style={{ marginLeft: 16 }}>🌍 Public</Text>}
      </View>
    </TouchableOpacity>
  );
}
