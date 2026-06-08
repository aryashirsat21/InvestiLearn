import React, { useEffect, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, RADIUS, SHADOW } from '../utils/theme';
import { CASES } from '../data/cases';

export default function CaseIntroScreen({ route, navigation }) {
  const { caseId } = route.params;
  const caseData = CASES.find(c => c.id === caseId);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Back */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        {/* Hero */}
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <View style={[styles.heroBg, { backgroundColor: caseData.colorLight }]}>
            <Text style={styles.heroEmoji}>{caseData.icon}</Text>
            <View style={styles.heroLabels}>
              <Text style={[styles.subjectLabel, { color: caseData.color }]}>
                {caseData.subject.toUpperCase()}
              </Text>
              <Text style={styles.chapterLabel}>{caseData.tagline}</Text>
            </View>
          </View>

          <Text style={styles.caseTitle}>{caseData.title}</Text>

          {/* Dossier card */}
          <View style={styles.dossier}>
            <View style={styles.dossierHeader}>
              <View style={styles.dossierDot} />
              <Text style={styles.dossierLabel}>CASE FILE — CLASSIFIED 🔐</Text>
              <View style={styles.dossierDot} />
            </View>
            <Text style={styles.scenario}>{caseData.scenario}</Text>
          </View>

          {/* How it works */}
          <View style={styles.howCard}>
            <Text style={styles.howTitle}>🕵️ How to investigate</Text>
            <View style={styles.stepRow}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>1</Text></View>
              <Text style={styles.stepText}>Ask questions about the mystery in the chat</Text>
            </View>
            <View style={styles.stepRow}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>2</Text></View>
              <Text style={styles.stepText}>AI reveals clues based on what you ask</Text>
            </View>
            <View style={styles.stepRow}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>3</Text></View>
              <Text style={styles.stepText}>Collect evidence and crack the case!</Text>
            </View>
          </View>

          {/* CTA */}
          <TouchableOpacity
            style={[styles.startBtn, { backgroundColor: caseData.color }]}
            onPress={() => navigation.navigate('Investigation', { caseId })}
            activeOpacity={0.85}
          >
            <Text style={styles.startBtnText}>🔍 Begin Investigation</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.skipBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.skipText}>Not now</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },

  backBtn: { paddingVertical: 16 },
  backText: { fontSize: 15, color: COLORS.primary, fontWeight: '600' },

  heroBg: {
    borderRadius: RADIUS.lg,
    padding: 28,
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  heroEmoji: { fontSize: 60 },
  heroLabels: { alignItems: 'center' },
  subjectLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 1.5 },
  chapterLabel: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },

  caseTitle: {
    fontSize: 24, fontWeight: '700', color: COLORS.text,
    textAlign: 'center', marginBottom: 20, lineHeight: 32,
  },

  dossier: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    ...SHADOW.card,
  },
  dossierHeader: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 8, marginBottom: 14,
  },
  dossierDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.textLight },
  dossierLabel: { fontSize: 11, fontWeight: '700', color: COLORS.textSecondary, letterSpacing: 1.2 },
  scenario: { fontSize: 15, color: COLORS.text, lineHeight: 24 },

  howCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.lg,
    padding: 18,
    marginBottom: 24,
    gap: 12,
  },
  howTitle: { fontSize: 15, fontWeight: '700', color: COLORS.primaryDark, marginBottom: 4 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepNum: {
    width: 28, height: 28, borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
  },
  stepNumText: { fontSize: 13, fontWeight: '700', color: '#fff' },
  stepText: { flex: 1, fontSize: 14, color: COLORS.text, lineHeight: 20 },

  startBtn: {
    borderRadius: RADIUS.xl,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 12,
    ...SHADOW.soft,
  },
  startBtnText: { fontSize: 17, fontWeight: '700', color: '#fff' },

  skipBtn: { alignItems: 'center', paddingVertical: 8 },
  skipText: { fontSize: 14, color: COLORS.textSecondary },
});
