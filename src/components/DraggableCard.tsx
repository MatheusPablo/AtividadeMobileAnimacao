import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import type { ZoneLayout, ZoneType } from '../types';

const CARD_WIDTH = 120;
const CARD_HEIGHT = 52;

const SPRING_CONFIG = {
  damping: 18,
  stiffness: 200,
  mass: 0.8,
} as const;

type Props = {
  id: string;
  label: string;
  emoji: string;
  originX: number;
  originY: number;
  onDropped: (id: string, zone: ZoneType | null) => void;
  likeZone: ZoneLayout | null;
  dislikeZone: ZoneLayout | null;
  droppedZone: ZoneType | null;
};

function isInsideZone(cx: number, cy: number, zone: ZoneLayout) {
  'worklet';
  return (
    cx >= zone.x &&
    cx <= zone.x + zone.width &&
    cy >= zone.y &&
    cy <= zone.y + zone.height
  );
}

export default function DraggableCard({
  id,
  label,
  emoji,
  originX,
  originY,
  onDropped,
  likeZone,
  dislikeZone,
  droppedZone,
}: Props) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const isDragging = useSharedValue(false);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  const pan = Gesture.Pan()
    .onBegin(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
      scale.value = withSpring(1.05, SPRING_CONFIG);
      isDragging.value = true;
    })
    .onUpdate((e) => {
      translateX.value = startX.value + e.translationX;
      translateY.value = startY.value + e.translationY;
    })
    .onEnd(() => {
      isDragging.value = false;
      scale.value = withSpring(1, SPRING_CONFIG);

      const cx = originX + translateX.value + CARD_WIDTH / 2;
      const cy = originY + translateY.value + CARD_HEIGHT / 2;

      let hit: ZoneType | null = null;
      if (likeZone && isInsideZone(cx, cy, likeZone)) hit = 'like';
      else if (dislikeZone && isInsideZone(cx, cy, dislikeZone)) hit = 'dislike';

      if (hit !== null) {
        const zone = hit === 'like' ? likeZone! : dislikeZone!;
        const targetX = zone.x + zone.width / 2 - originX - CARD_WIDTH / 2;
        const targetY = zone.y + zone.height / 2 - originY - CARD_HEIGHT / 2;
        translateX.value = withSpring(targetX, SPRING_CONFIG);
        translateY.value = withSpring(targetY, SPRING_CONFIG);
        runOnJS(onDropped)(id, hit);
      } else {
        translateX.value = withSpring(0, SPRING_CONFIG);
        translateY.value = withSpring(0, SPRING_CONFIG);
        runOnJS(onDropped)(id, null);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    zIndex: isDragging.value ? 999 : 1,
    shadowOpacity: isDragging.value ? 0.45 : 0.15,
    elevation: isDragging.value ? 12 : 3,
  }));

  const cardColor =
    droppedZone === 'like'
      ? '#1a472a'
      : droppedZone === 'dislike'
        ? '#4a1a1a'
        : '#1e1e2e';

  const borderColor =
    droppedZone === 'like'
      ? '#4ade80'
      : droppedZone === 'dislike'
        ? '#f87171'
        : '#3a3a5c';

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        style={[styles.card, animatedStyle, { backgroundColor: cardColor, borderColor }]}
      >
        <Text style={styles.emoji}>{emoji}</Text>
        <Text style={styles.label}>{label}</Text>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    gap: 2,
  },
  emoji: { fontSize: 18 },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#e2e8f0',
    letterSpacing: 0.3,
  },
});