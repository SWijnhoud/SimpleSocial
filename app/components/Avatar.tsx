import React from 'react';
import { Image } from 'react-native';

export default function Avatar({ uri, size=48 }: { uri?: string; size?: number }) {
  return <Image source={{ uri: uri || 'https://i.pravatar.cc/150' }} style={{ width: size, height: size, borderRadius: size/2 }} />;
}
