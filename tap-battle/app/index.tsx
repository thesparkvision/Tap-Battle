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

const TIME_OPTIONS: GameConfig['timeLimit'][] = [20, 30, 60];
const TOURNAMENT_OPTIONS: GameConfig['tournamentLength'][] = [3, 5];

export default function SetupScreen() {
  const router = useRouter();
  const [p1Name, setP1Name] = useState('Player 1');
  const [p2Name, setP2Name] = useState('Player 2');
  const [timeLimit, setTimeLimit] = useState<GameConfig['timeLimit']>(30);
  const [tournamentLength, setTournamentLength] = useState<GameConfig['tournamentLength']>(3);

  const handleStart = () => {
    if (!p1Name.trim() || !p2Name.trim()) return;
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
          <Text style={styles.title}>TAP{'\n'}BATTLE</Text>
          <Text style={styles.subtitle}>Who taps fastest?</Text>

          <View style={styles.section}>
            <Text style={styles.label}>PLAYER 1</Text>
            <TextInput
              style={[styles.input, styles.inputP1]}
              value={p1Name}
              onChangeText={setP1Name}
              placeholder="Enter name"
              placeholderTextColor="#FFC0B0"
              maxLength={12}
              autoCorrect={false}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>PLAYER 2</Text>
            <TextInput
              style={[styles.input, styles.inputP2]}
              value={p2Name}
              onChangeText={setP2Name}
              placeholder="Enter name"
              placeholderTextColor="#A0E8E0"
              maxLength={12}
              autoCorrect={false}
            />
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
            <Text style={styles.label}>TOURNAMENT</Text>
            <View style={styles.optionRow}>
              {TOURNAMENT_OPTIONS.map(n => (
                <TouchableOpacity
                  key={n}
                  style={[styles.optionBtn, tournamentLength === n && styles.optionBtnActive]}
                  onPress={() => setTournamentLength(n)}
                >
                  <Text style={[styles.optionText, tournamentLength === n && styles.optionTextActive]}>
                    Best of {n}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.startBtn, (!p1Name.trim() || !p2Name.trim()) && styles.startBtnDisabled]}
            onPress={handleStart}
            disabled={!p1Name.trim() || !p2Name.trim()}
          >
            <Text style={styles.startBtnText}>START GAME</Text>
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
  title: {
    fontSize: 64,
    fontWeight: '900',
    color: Colors.timerText,
    lineHeight: 68,
    letterSpacing: -2,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
    marginBottom: 40,
    fontWeight: '500',
  },
  section: {
    marginBottom: 28,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#AAA',
    letterSpacing: 3,
    marginBottom: 10,
  },
  input: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 14,
    fontSize: 18,
    fontWeight: '700',
    color: Colors.timerText,
  },
  inputP1: {
    borderColor: Colors.p1,
    backgroundColor: '#FFF8F8',
  },
  inputP2: {
    borderColor: Colors.p2,
    backgroundColor: '#F8FFFE',
  },
  optionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  optionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  optionBtnActive: {
    borderColor: Colors.timerText,
    backgroundColor: Colors.timerText,
  },
  optionText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#AAA',
  },
  optionTextActive: {
    color: Colors.white,
  },
  startBtn: {
    backgroundColor: Colors.timerText,
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginTop: 12,
  },
  startBtnDisabled: {
    opacity: 0.35,
  },
  startBtnText: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.white,
    letterSpacing: 2,
  },
});
