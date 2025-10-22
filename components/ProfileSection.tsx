// ProfileSection.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ProfileSectionProps {
  name: string;
  title: string;
  bio: string;
}

export function ProfileSection({ name, title, bio }: ProfileSectionProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.bio}>{bio}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: '#fff',
    marginBottom: 12,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  title: {
    fontSize: 18,
    color: '#4B5563',
    marginTop: 4,
  },
  bio: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
  },
});
