import React, { useState, useEffect } from 'react';
import { Modal, View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors } from '@/constants/theme';

interface RoundResultModalProps {
  visible: boolean;
  roundWinner: 'p1' | 'p2' | 'draw' | null;
  taps: { p1: number; p2: number };
  roundWins: { p1: number; p2: number };
  currentRound: number;
  p1Name: string;
  p2Name: string;
  isFinalRound: boolean;
  onContinue: () => void;
}

export function RoundResultModal({
  visible,
  roundWinner,
  taps,
  roundWins,
  currentRound,
  p1Name,
  p2Name,
  isFinalRound,
  onContinue,
}: RoundResultModalProps) {
  let winnerName: string | null = null;
  let winnerColor = Colors.white;
  if (roundWinner === 'p1') {
    winnerName = p1Name;
    winnerColor = Colors.p1;
  } else if (roundWinner === 'p2') {
    winnerName = p2Name;
    winnerColor = Colors.p2;
  }

  const [dismissable, setDismissable] = useState(false);

  useEffect(() => {
    if (!visible) {
      setDismissable(false);
      return;
    }
    const timer = setTimeout(() => setDismissable(true), 600);
    return () => clearTimeout(timer);
  }, [visible]);

  const handleContinue = () => {
    if (!dismissable) return;
    onContinue();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <Pressable style={styles.overlay} onPress={handleContinue}>
        <View style={styles.card}>
          <Text style={styles.roundLabel}>ROUND {currentRound}</Text>

          {roundWinner === 'draw' ? (
            <Text style={styles.winnerText}>DRAW</Text>
          ) : (
            <Text style={[styles.winnerText, { color: winnerColor }]}>
              {winnerName}
            </Text>
          )}

          <Text style={styles.winsLabel}>
            {roundWinner === 'draw' ? 'no winner' : 'wins the round'}
          </Text>

          <View style={styles.divider} />

          <View style={styles.scoreRow}>
            <View style={styles.scoreCol}>
              <Text style={[styles.scoreName, { color: Colors.p1 }]}>{p1Name}</Text>
              <Text style={styles.scoreNum}>{taps.p1}</Text>
            </View>
            <Text style={styles.scoreSep}>—</Text>
            <View style={styles.scoreCol}>
              <Text style={[styles.scoreName, { color: Colors.p2 }]}>{p2Name}</Text>
              <Text style={styles.scoreNum}>{taps.p2}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.seriesText}>
            Series  {roundWins.p1} — {roundWins.p2}
          </Text>

          <Text style={styles.hint}>
            {isFinalRound ? 'tap to see results' : 'tap anywhere to continue'}
          </Text>
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.modalOverlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 32,
    width: '82%',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  roundLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.muted,
    letterSpacing: 4,
    marginBottom: 16,
  },
  winnerText: {
    fontSize: 44,
    fontWeight: '900',
    color: Colors.white,
    textAlign: 'center',
    letterSpacing: -1,
  },
  winsLabel: {
    fontSize: 13,
    color: Colors.muted,
    marginTop: 6,
    fontWeight: '500',
  },
  divider: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginVertical: 20,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
  },
  scoreCol: {
    alignItems: 'center',
    gap: 6,
  },
  scoreName: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  scoreNum: {
    fontSize: 44,
    fontWeight: '900',
    color: Colors.white,
    fontVariant: ['tabular-nums'],
  },
  scoreSep: {
    fontSize: 20,
    color: Colors.border,
    fontWeight: '600',
  },
  seriesText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 2,
  },
  hint: {
    marginTop: 24,
    fontSize: 11,
    color: Colors.muted,
    letterSpacing: 1,
  },
});
