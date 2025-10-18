import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { supabase } from '../lib/supabase';

export default function AuthScreen({ navigation }: any) {
  const [email, setEmail] = useState('');

  useEffect(() => {
    const sub = supabase.auth.onAuthStateChange((event, session) => {
      if (session) navigation.replace('Feed');
    });
    return () => { sub.data.subscription.unsubscribe(); };
  }, [navigation]);

  async function signIn() {
    const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: 'hyvesvibe://auth' } });
    if (error) return Alert.alert('Error', error.message);
    Alert.alert('Check je mail', 'We hebben je een magic link gestuurd.');
  }

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 22, fontWeight: '700' }}>Welkom bij HyvesVibe</Text>
      <TextInput placeholder="jij@email.nl" value={email} onChangeText={setEmail} keyboardType="email-address" style={{ borderWidth:1, borderColor:'#ccc', borderRadius:8, padding:12 }} />
      <Button title="Log in met magic link" onPress={signIn} />
    </View>
  );
}
