import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  type: 'like' | 'dislike';
  count: number;
};

export default function DropZone({ type, count }: Props) {
  const isLike = type === 'like';

  const backgroundColor = isLike ? '#0d2b1a' : '#2b0d0d';
  const borderColor = isLike ? '#4ade80' : '#f87171';
  const accentColor = isLike ? '#4ade80' : '#f87171';
  const emoji = isLike ? '😍' : '🤢';
  const title = isLike ? 'Coisas que GOSTO' : 'Coisas que NÃO gosto';

  return (
    <View style={[styles.zone, { backgroundColor, borderColor }]}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={[styles.title, { color: accentColor }]}>{title}</Text>
      {count > 0 && (
        <View style={[styles.badge, { backgroundColor: accentColor }]}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      )}
      <Text style={[styles.hint, { color: accentColor + '88' }]}>Solte aqui</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  zone: {
    flex: 1,
    minHeight: 200,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    gap: 6,
  },
  emoji: {
    fontSize: 36,
  },
  title: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  hint: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.5,
    marginTop: 4,
  },
  badge: {
    borderRadius: 999,
    minWidth: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  badgeText: {
    color: '#0f0f0f',
    fontWeight: '800',
    fontSize: 13,
  },
});