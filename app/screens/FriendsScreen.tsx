import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { supabase } from '../lib/supabase';

export default function FriendsScreen() {
  const [requests, setRequests] = useState<any[]>([]);
  const [friends, setFriends] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const { data: reqs } = await supabase.rpc('get_friend_requests');
      const { data: fr } = await supabase.rpc('get_friends');
      setRequests(reqs || []);
      setFriends(fr || []);
    })();
  }, []);

  async function accept(requestId: string) {
    await supabase.rpc('accept_friend_request', { request_id: requestId });
    const { data: fr } = await supabase.rpc('get_friends');
    setFriends(fr || []);
  }

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontWeight: '700', marginBottom: 8 }}>Vriendschapsverzoeken</Text>
      <FlatList data={requests} keyExtractor={(i) => i.id} renderItem={({ item }) => (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
          <Text>{item.from_display_name}</Text>
          <Button title="Accepteer" onPress={() => accept(item.id)} />
        </View>
      )} />
      <Text style={{ fontWeight: '700', marginVertical: 8 }}>Vrienden</Text>
      <FlatList data={friends} keyExtractor={(i) => i.friend_id} renderItem={({ item }) => <Text style={{ marginBottom: 4 }}>{item.friend_display_name}</Text>} />
    </View>
  );
}
