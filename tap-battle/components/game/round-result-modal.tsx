import React from 'react';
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
  onContinue,
}: RoundResultModalProps) {
  let winnerName: string | null = null;
  let winnerColor = Colors.timerText;
  if (roundWinner === 'p1') {
    winnerName = p1Name;
    winnerColor = Colors.p1;
  } else if (roundWinner === 'p2') {
    winnerName = p2Name;
    winnerColor = Colors.p2;
  }

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <Pressable style={styles.overlay} onPress={onContinue}>
        <View style={styles.card} onStartShouldSetResponder={() => true}>
          <Text style={styles.roundLabel}>ROUND {currentRound}</Text>

          {roundWinner === 'draw' ? (
            <Text style={styles.winnerText}>DRAW!</Text>
          ) : (
            <>
              <Text style={[styles.winnerText, { color: winnerColor }]}>
                {winnerName}
              </Text>
              <Text style={styles.winsLabel}>wins the round</Text>
            </>
          )}

          <View style={styles.divider} />

          <View style={styles.scoreRow}>
            <View style={styles.scoreCol}>
              <Text style={[styles.scoreName, { color: Colors.p1 }]}>{p1Name}</Text>
              <Text style={styles.scoreNum}>{taps.p1}</Text>
            </View>
            <Text style={styles.scoreSep}>vs</Text>
            <View style={styles.scoreCol}>
              <Text style={[styles.scoreName, { color: Colors.p2 }]}>{p2Name}</Text>
              <Text style={styles.scoreNum}>{taps.p2}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.seriesText}>
            Series: {roundWins.p1} — {roundWins.p2}
          </Text>

          <Text style={styles.hint}>tap anywhere to continue</Text>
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
    backgroundColor: Colors.background,
    borderRadius: 24,
    padding: 32,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
  roundLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#999',
    letterSpacing: 3,
    marginBottom: 12,
  },
  winnerText: {
    fontSize: 36,
    fontWeight: '900',
    color: Colors.timerText,
    textAlign: 'center',
  },
  winsLabel: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  divider: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E0E0E0',
    marginVertical: 20,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  scoreCol: {
    alignItems: 'center',
    gap: 4,
  },
  scoreName: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  scoreNum: {
    fontSize: 40,
    fontWeight: '900',
    color: Colors.timerText,
  },
  scoreSep: {
    fontSize: 14,
    color: '#CCC',
    fontWeight: '600',
  },
  seriesText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.timerText,
    letterSpacing: 1,
  },
  hint: {
    marginTop: 24,
    fontSize: 12,
    color: '#BBB',
    fontStyle: 'italic',
  },
});
