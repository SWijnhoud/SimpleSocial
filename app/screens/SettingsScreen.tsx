import React, { useState, useEffect } from 'react';
import { View, Text, Button, Switch } from 'react-native';
import { supabase } from '../lib/supabase';

export default function SettingsScreen() {
  const [isPrivate, setIsPrivate] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from('profiles').select('is_private').eq('id', user.id).single();
      setIsPrivate(!!data?.is_private);
    })();
  }, []);

  async function togglePrivacy(value: boolean) {
    setIsPrivate(value);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from('profiles').update({ is_private: value }).eq('id', user.id);
  }

  async function logout() {
    await supabase.auth.signOut();
  }

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontWeight: '700', marginBottom: 12 }}>Privacy</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text>Privé account</Text>
        <Switch value={isPrivate} onValueChange={togglePrivacy} />
      </View>
      <Button title="Uitloggen" onPress={logout} />
    </View>
  );
}
