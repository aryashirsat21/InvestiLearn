import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, RADIUS, SHADOW } from '../utils/theme';
import { CASES } from '../data/cases';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const difficultyColor = (d) => {
    if (d === 'Easy') return COLORS.success;
    if (d === 'Medium') return COLORS.secondary;
    return COLORS.mystery;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoEmoji}>🕵️</Text>
            </View>
            <View>
              <Text style={styles.appName}>InvestiLearn</Text>
              <Text style={styles.appTagline}>Learn by solving mysteries!</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statChip}>
              <Text style={styles.statNum}>{CASES.length}</Text>
              <Text style={styles.statLabel}>Cases</Text>
            </View>
            <View style={styles.statChip}>
              <Text style={styles.statNum}>4</Text>
              <Text style={styles.statLabel}>Subjects</Text>
            </View>
            <View style={styles.statChip}>
              <Text style={styles.statNum}>🔓</Text>
              <Text style={styles.statLabel}>Open</Text>
            </View>
          </View>
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>🔍 Ready to investigate?</Text>
          <Text style={styles.bannerText}>
            Each case teaches you a full chapter — without you even realising you're studying!
          </Text>
        </View>

        {/* Cases */}
        <Text style={styles.sectionTitle}>Active Cases</Text>

        {CASES.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={styles.caseCard}
            onPress={() => navigation.navigate('CaseIntro', { caseId: c.id })}
            activeOpacity={0.85}
          >
            <View style={[styles.caseIconBg, { backgroundColor: c.colorLight }]}>
              <Text style={styles.caseIcon}>{c.icon}</Text>
            </View>
            <View style={styles.caseInfo}>
              <View style={styles.caseTopRow}>
                <Text style={styles.caseSubject}>{c.subject}</Text>
                <View style={[styles.diffBadge, { backgroundColor: difficultyColor(c.difficulty) + '22' }]}>
                  <Text style={[styles.diffText, { color: difficultyColor(c.difficulty) }]}>
                    {c.difficulty}
                  </Text>
                </View>
              </View>
              <Text style={styles.caseTitle}>{c.title}</Text>
              <Text style={styles.caseChapter}>{c.tagline}</Text>
            </View>
            <View style={[styles.arrow, { backgroundColor: c.colorLight }]}>
              <Text style={{ fontSize: 16 }}>→</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>🎓 Learning disguised as adventure</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },

  header: { paddingTop: 20, marginBottom: 20 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 16 },
  logoBadge: {
    width: 52, height: 52, borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  logoEmoji: { fontSize: 26 },
  appName: { fontSize: 22, fontWeight: '700', color: COLORS.text },
  appTagline: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },

  statsRow: { flexDirection: 'row', gap: 10 },
  statChip: {
    flex: 1, backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md, padding: 12,
    alignItems: 'center', ...SHADOW.card,
  },
  statNum: { fontSize: 18, fontWeight: '700', color: COLORS.primary },
  statLabel: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },

  banner: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    padding: 20,
    marginBottom: 24,
  },
  bannerTitle: { fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 6 },
  bannerText: { fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 20 },

  sectionTitle: {
    fontSize: 18, fontWeight: '700', color: COLORS.text, marginBottom: 14,
  },

  caseCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 12,
    ...SHADOW.card,
  },
  caseIconBg: {
    width: 56, height: 56, borderRadius: RADIUS.md,
    alignItems: 'center', justifyContent: 'center',
  },
  caseIcon: { fontSize: 28 },
  caseInfo: { flex: 1 },
  caseTopRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  caseSubject: { fontSize: 11, fontWeight: '600', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5 },
  diffBadge: { borderRadius: RADIUS.full, paddingHorizontal: 8, paddingVertical: 2 },
  diffText: { fontSize: 10, fontWeight: '600' },
  caseTitle: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 3 },
  caseChapter: { fontSize: 12, color: COLORS.textSecondary },
  arrow: {
    width: 36, height: 36, borderRadius: RADIUS.full,
    alignItems: 'center', justifyContent: 'center',
  },

  footer: { alignItems: 'center', paddingTop: 20 },
  footerText: { fontSize: 13, color: COLORS.textSecondary },
});
