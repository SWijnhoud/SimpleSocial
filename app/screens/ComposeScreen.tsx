import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '../lib/supabase';

export default function ComposeScreen() {
  const [content, setContent] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [visibility, setVisibility] = useState<'public' | 'friends'>('friends');

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images });
    if (!result.canceled && result.assets.length > 0) setImageUri(result.assets[0].uri);
  }

  async function submit() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return Alert.alert('Error', 'Niet ingelogd');

    let image_url = null;
    if (imageUri) {
      const file = await fetch(imageUri).then(r => r.blob());
      const path = `posts/${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`;
      const { data: upload, error: uploadErr } = await supabase.storage.from('public').upload(path, file);
      if (uploadErr) return Alert.alert('Upload error', uploadErr.message);
      const { data } = supabase.storage.from('public').getPublicUrl(path);
      image_url = data.publicUrl;
    }
    const { error } = await supabase.from('posts').insert({ author: user.id, content, image_url, visibility });
    if (error) return Alert.alert('Error', error.message);
    setContent('');
    setImageUri(null);
    Alert.alert('Posted!', 'Your moment was shared.');
  }

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <TextInput placeholder="Vertel iets leuks..." value={content} onChangeText={setContent} multiline style={{ borderWidth:1, borderColor:'#ccc', borderRadius:8, padding:12, minHeight:120 }} />
      <Button title="Kies foto" onPress={pickImage} />
      <Button title={visibility === 'friends' ? '👥 Alleen vrienden' : '🌍 Publiek'} onPress={() => setVisibility(visibility === 'friends' ? 'public' : 'friends')} />
      <Button title="Plaatsen" onPress={submit} />
    </View>
  );
}
