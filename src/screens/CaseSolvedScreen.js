import React, { useEffect, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, RADIUS, SHADOW } from '../utils/theme';
import { CASES } from '../data/cases';

export default function CaseSolvedScreen({ route, navigation }) {
  const { caseId, cluesFound } = route.params;
  const caseData = CASES.find(c => c.id === caseId);

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  const score = Math.min(100, Math.round((cluesFound?.length / caseData.clues.length) * 100));
  const stars = score >= 80 ? 3 : score >= 50 ? 2 : 1;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Trophy */}
        <Animated.View style={[styles.trophyArea, { transform: [{ scale: scaleAnim }] }]}>
          <View style={[styles.trophyBg, { backgroundColor: caseData.colorLight }]}>
            <Text style={styles.trophyEmoji}>🏆</Text>
          </View>
          <Text style={styles.stars}>{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</Text>
          <Text style={styles.solvedTitle}>Case Solved!</Text>
          <Text style={styles.solvedSub}>{caseData.title}</Text>
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Score */}
          <View style={styles.scoreRow}>
            <View style={styles.scoreCard}>
              <Text style={styles.scoreNum}>{cluesFound?.length || 0}</Text>
              <Text style={styles.scoreLabel}>Clues Found</Text>
            </View>
            <View style={[styles.scoreCard, { backgroundColor: caseData.colorLight }]}>
              <Text style={[styles.scoreNum, { color: caseData.color }]}>{score}%</Text>
              <Text style={styles.scoreLabel}>Investigation Score</Text>
            </View>
            <View style={styles.scoreCard}>
              <Text style={styles.scoreNum}>{stars}/3</Text>
              <Text style={styles.scoreLabel}>Stars Earned</Text>
            </View>
          </View>

          {/* Solution */}
          <View style={styles.solutionCard}>
            <Text style={styles.sectionLabel}>📖 WHAT YOU LEARNED</Text>
            <Text style={styles.solutionText}>{caseData.solution}</Text>
          </View>

          {/* Chapter tag */}
          <View style={[styles.chapterBadge, { backgroundColor: caseData.colorLight }]}>
            <Text style={{ fontSize: 20 }}>{caseData.icon}</Text>
            <View>
              <Text style={[styles.chapterBadgeTitle, { color: caseData.color }]}>
                {caseData.chapter}
              </Text>
              <Text style={styles.chapterBadgeSub}>Chapter completed • {caseData.subject}</Text>
            </View>
            <Text style={{ fontSize: 20 }}>✅</Text>
          </View>

          {/* Buttons */}
          <TouchableOpacity
            style={[styles.primaryBtn, { backgroundColor: caseData.color }]}
            onPress={() => navigation.navigate('Home')}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>🗂️ Explore More Cases</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => navigation.navigate('CaseIntro', { caseId })}
          >
            <Text style={styles.secondaryBtnText}>🔄 Replay This Case</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingHorizontal: 20, paddingBottom: 40, paddingTop: 20 },

  trophyArea: { alignItems: 'center', marginBottom: 28 },
  trophyBg: {
    width: 110, height: 110, borderRadius: 55,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 14,
  },
  trophyEmoji: { fontSize: 56 },
  stars: { fontSize: 28, marginBottom: 10 },
  solvedTitle: { fontSize: 28, fontWeight: '700', color: COLORS.text },
  solvedSub: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },

  scoreRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  scoreCard: {
    flex: 1, backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg, padding: 14,
    alignItems: 'center', ...SHADOW.card,
  },
  scoreNum: { fontSize: 22, fontWeight: '700', color: COLORS.primary },
  scoreLabel: { fontSize: 10, color: COLORS.textSecondary, marginTop: 4, textAlign: 'center' },

  solutionCard: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.lg,
    padding: 20, marginBottom: 14, ...SHADOW.card,
  },
  sectionLabel: {
    fontSize: 11, fontWeight: '700', color: COLORS.textSecondary,
    letterSpacing: 1.2, marginBottom: 12,
  },
  solutionText: { fontSize: 14, color: COLORS.text, lineHeight: 24 },

  chapterBadge: {
    flexDirection: 'row', alignItems: 'center',
    gap: 14, borderRadius: RADIUS.lg,
    padding: 16, marginBottom: 24,
  },
  chapterBadgeTitle: { fontSize: 15, fontWeight: '700' },
  chapterBadgeSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },

  primaryBtn: {
    borderRadius: RADIUS.xl, paddingVertical: 18,
    alignItems: 'center', marginBottom: 12, ...SHADOW.soft,
  },
  primaryBtnText: { fontSize: 16, fontWeight: '700', color: '#fff' },

  secondaryBtn: {
    borderRadius: RADIUS.xl, paddingVertical: 16,
    alignItems: 'center', borderWidth: 1.5, borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  secondaryBtnText: { fontSize: 15, fontWeight: '600', color: COLORS.text },
});
