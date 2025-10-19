import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { supabase } from '../lib/supabase';
import * as Linking from 'expo-linking';

export default function AuthScreen({ navigation }: any) {
  const [email, setEmail] = useState('');

  useEffect(() => {
    const sub = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigation.replace('Feed');
    });
    return () => { sub.data.subscription.unsubscribe(); };
  }, [navigation]);

  async function signIn() {
    const redirectTo = Linking.createURL('auth'); // bv. exp://192.168.1.10:19000/--/auth
    // Handig om exact te whitelisten in Supabase:
    console.log('Dev redirect URL:', redirectTo);

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectTo, shouldCreateUser: true }
    });

    if (error) return Alert.alert('Error', error.message);
    Alert.alert('Check je mail', 'We hebben je een magic link gestuurd.');
  }

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 22, fontWeight: '700' }}>Welkom bij HyvesVibe</Text>
      <TextInput
        placeholder="jij@email.nl"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{ borderWidth:1, borderColor:'#ccc', borderRadius:8, padding:12 }}
      />
      <Button title="Log in met magic link" onPress={signIn} />
    </View>
  );
}
