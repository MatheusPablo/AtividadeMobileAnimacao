import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import DropZone from '../components/DropZone';
import DraggableCard from '../components/DraggableCard';
import { STATIONERY_ITEMS } from '../data/stationeryItems';
import type { CardState, StationeryItem, ZoneLayout, ZoneType } from '../types';

type CardModel = StationeryItem & CardState;

export default function DragLikeDislikeScreen() {
  const [cards, setCards] = useState<CardModel[]>(() =>
    STATIONERY_ITEMS.map((it) => ({ ...it, origin: null, droppedZone: null }))
  );

  const [likeZone, setLikeZone] = useState<ZoneLayout | null>(null);
  const [dislikeZone, setDislikeZone] = useState<ZoneLayout | null>(null);

  const likeZoneRef = useRef<View>(null);
  const dislikeZoneRef = useRef<View>(null);
  const slotRefs = useRef<Array<View | null>>([]);

  const [gridReady, setGridReady] = useState(false);

  const onDropped = useCallback((id: string, zone: ZoneType | null) => {
    setCards((prev: CardModel[]) =>
      prev.map((c: CardModel) => (c.id === id ? { ...c, droppedZone: zone } : c))
    );
  }, []);

  const measureLikeZone = useCallback(() => {
    likeZoneRef.current?.measureInWindow((x: number, y: number, width: number, height: number) => {
      setLikeZone({ x, y, width, height });
    });
  }, []);

  const measureDislikeZone = useCallback(() => {
    dislikeZoneRef.current?.measureInWindow((x: number, y: number, width: number, height: number) => {
      setDislikeZone({ x, y, width, height });
    });
  }, []);

  useEffect(() => {
    if (!gridReady) return;
    let cancelled = false;

    requestAnimationFrame(() => {
      slotRefs.current.forEach((ref: View | null, index: number) => {
        ref?.measureInWindow((x: number, y: number) => {
          if (cancelled) return;
          setCards((prev: CardModel[]) => {
            if (!prev[index]) return prev;
            const next = [...prev];
            next[index] = { ...next[index], origin: { x, y } };
            return next;
          });
        });
      });
    });

    return () => {
      cancelled = true;
    };
  }, [gridReady]);

  const resetAll = useCallback(() => {
    setCards((prev: CardModel[]) => prev.map((c: CardModel) => ({ ...c, droppedZone: null })));
  }, []);

  const likeCount = useMemo(
    () => cards.filter((c) => c.droppedZone === 'like').length,
    [cards]
  );
  const dislikeCount = useMemo(
    () => cards.filter((c) => c.droppedZone === 'dislike').length,
    [cards]
  );
  const remaining = useMemo(
    () => cards.filter((c) => c.droppedZone === null).length,
    [cards]
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>✏️ Papelaria: Gosto / Não Gosto</Text>
        <Text style={styles.subtitle}>
          {remaining > 0
            ? `${remaining} item${remaining !== 1 ? 's' : ''} restante${remaining !== 1 ? 's' : ''}`
            : '🎉 Todos classificados!'}
        </Text>
      </View>

      <View style={styles.zonesRow}>
        <View ref={dislikeZoneRef} style={styles.zoneWrapper} onLayout={measureDislikeZone}>
          <DropZone type="dislike" count={dislikeCount} />
        </View>
        <View style={styles.zoneDivider} />
        <View ref={likeZoneRef} style={styles.zoneWrapper} onLayout={measureLikeZone}>
          <DropZone type="like" count={likeCount} />
        </View>
      </View>

      <View style={styles.gridSection}>
        <Text style={styles.gridLabel}>Arraste os cartões</Text>
        <View style={styles.grid} onLayout={() => setGridReady(true)}>
          {cards.map((card, index) => (
            <View
              key={card.id}
              ref={(ref) => {
                slotRefs.current[index] = ref;
              }}
              style={styles.cardSlot}
            >
              {card.origin && (
                <DraggableCard
                  id={card.id}
                  label={card.label}
                  emoji={card.emoji}
                  originX={card.origin.x}
                  originY={card.origin.y}
                  onDropped={onDropped}
                  likeZone={likeZone}
                  dislikeZone={dislikeZone}
                  droppedZone={card.droppedZone}
                />
              )}
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.resetBtn} onPress={resetAll}>
        <Text style={styles.resetText}>🔄 Resetar tudo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
  },
  header: {
    alignItems: 'center',
    gap: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#e2e8f0',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#94a3b8',
    fontWeight: '500',
  },
  zonesRow: {
    flexDirection: 'row',
    gap: 0,
    minHeight: 180,
  },
  zoneWrapper: {
    flex: 1,
  },
  zoneDivider: {
    width: 12,
  },
  gridSection: {
    flex: 1,
    gap: 8,
  },
  gridLabel: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
    paddingVertical: 8,
  },
  cardSlot: {
    width: 120,
    height: 52,
  },
  resetBtn: {
    backgroundColor: '#1e1e2e',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3a3a5c',
  },
  resetText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});