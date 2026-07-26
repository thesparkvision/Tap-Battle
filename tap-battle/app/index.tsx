import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { GameConfig } from '@/types/game';

const TIME_OPTIONS: GameConfig['timeLimit'][] = [10, 20, 30];
const TOURNAMENT_OPTIONS: GameConfig['tournamentLength'][] = [1, 3, 5];

function tournamentLabel(n: GameConfig['tournamentLength']): string {
  if (n === 1) return '1 Round';
  return `Best of ${n}`;
}

export default function SetupScreen() {
  const router = useRouter();
  const [p1Name, setP1Name] = useState('Player 1');
  const [p2Name, setP2Name] = useState('Player 2');
  const [timeLimit, setTimeLimit] = useState<GameConfig['timeLimit']>(30);
  const [tournamentLength, setTournamentLength] = useState<GameConfig['tournamentLength']>(3);

  const canStart = p1Name.trim().length > 0 && p2Name.trim().length > 0;

  const handleStart = () => {
    if (!canStart) return;
    router.push({
      pathname: '/game',
      params: {
        p1Name: p1Name.trim(),
        p2Name: p2Name.trim(),
        timeLimit: String(timeLimit),
        tournamentLength: String(tournamentLength),
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.titleBlock}>
            <Text style={[styles.titleWord, { color: Colors.p1 }]}>TAP</Text>
            <Text style={[styles.titleWord, { color: Colors.p2 }]}>BATTLE</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>PLAYER 1</Text>
            <View style={[styles.inputWrapper, { borderLeftColor: Colors.p1 }]}>
              <TextInput
                style={styles.input}
                value={p1Name}
                onChangeText={setP1Name}
                placeholder="Enter name"
                placeholderTextColor={Colors.muted}
                maxLength={12}
                autoCorrect={false}
                selectionColor={Colors.p1}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>PLAYER 2</Text>
            <View style={[styles.inputWrapper, { borderLeftColor: Colors.p2 }]}>
              <TextInput
                style={styles.input}
                value={p2Name}
                onChangeText={setP2Name}
                placeholder="Enter name"
                placeholderTextColor={Colors.muted}
                maxLength={12}
                autoCorrect={false}
                selectionColor={Colors.p2}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>TIME LIMIT</Text>
            <View style={styles.optionRow}>
              {TIME_OPTIONS.map(t => (
                <TouchableOpacity
                  key={t}
                  style={[styles.optionBtn, timeLimit === t && styles.optionBtnActive]}
                  onPress={() => setTimeLimit(t)}
                >
                  <Text style={[styles.optionText, timeLimit === t && styles.optionTextActive]}>
                    {t}s
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>FORMAT</Text>
            <View style={styles.optionRow}>
              {TOURNAMENT_OPTIONS.map(n => (
                <TouchableOpacity
                  key={n}
                  style={[styles.optionBtn, tournamentLength === n && styles.optionBtnActive]}
                  onPress={() => setTournamentLength(n)}
                >
                  <Text style={[styles.optionText, tournamentLength === n && styles.optionTextActive]}>
                    {tournamentLabel(n)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.startBtn, !canStart && styles.startBtnDisabled]}
            onPress={handleStart}
            disabled={!canStart}
          >
            <Text style={styles.startBtnText}>START</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    padding: 28,
    paddingTop: 48,
  },
  titleBlock: {
    marginBottom: 48,
  },
  titleWord: {
    fontSize: 80,
    fontWeight: '900',
    lineHeight: 84,
    letterSpacing: -3,
  },
  section: {
    marginBottom: 28,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.muted,
    letterSpacing: 3,
    marginBottom: 10,
  },
  inputWrapper: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderLeftWidth: 4,
    overflow: 'hidden',
  },
  input: {
    padding: 16,
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  optionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    alignItems: 'center',
    backgroundColor: Colors.surface,
  },
  optionBtnActive: {
    borderColor: Colors.white,
    backgroundColor: Colors.white,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.muted,
  },
  optionTextActive: {
    color: Colors.background,
  },
  startBtn: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginTop: 16,
  },
  startBtnDisabled: {
    opacity: 0.3,
  },
  startBtnText: {
    fontSize: 17,
    fontWeight: '900',
    color: Colors.background,
    letterSpacing: 3,
  },
});
