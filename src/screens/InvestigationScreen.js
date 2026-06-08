import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, KeyboardAvoidingView, Platform, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, RADIUS, SHADOW } from '../utils/theme';
import { CASES } from '../data/cases';
import { getLocalClue } from '../utils/groqApi';

const INITIAL_MSG = (c) => ({
  id: '0',
  role: 'detective',
  text: `🕵️ Welcome, Detective! The case "${c.title}" awaits you.\n\nRead the scenario carefully and start asking questions. What do you want to investigate first?`,
  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
});

const SOLVE_KEYWORDS = ['i solved it', 'i know', 'the answer is', 'because of', 'photosynthesis', 'acid rain', 'projectile', 'industrial revolution', 'solved'];

export default function InvestigationScreen({ route, navigation }) {
  const { caseId } = route.params;
  const caseData = CASES.find(c => c.id === caseId);

  const [messages, setMessages] = useState([INITIAL_MSG(caseData)]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [cluesFound, setCluesFound] = useState([]);
  const [showClueBoard, setShowClueBoard] = useState(false);
  const flatListRef = useRef(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.05, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const addMessage = (role, text) => {
    const msg = {
      id: Date.now().toString(),
      role,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, msg]);
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    return msg;
  };

  const checkSolved = (text) => {
    return SOLVE_KEYWORDS.some(k => text.toLowerCase().includes(k));
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userText = input.trim();
    setInput('');
    addMessage('user', userText);
    setLoading(true);

    await new Promise(r => setTimeout(r, 600));

    // Check for local clues first
    const localClue = getLocalClue(userText, caseData);
    if (localClue && !cluesFound.includes(localClue)) {
      setCluesFound(prev => [...prev, localClue]);
      addMessage('detective', localClue + '\n\n🗂️ New evidence added to your Evidence Locker!');
    } else if (checkSolved(userText)) {
      addMessage('detective', `🎉 You're getting very close! Type "CASE SOLVED" if you're confident you know the answer!`);
    } else {
      // Fallback detective responses
      const fallbacks = [
        `🔍 Interesting question, Detective! Think about what conditions are DIFFERENT between the two sides. What physical factor changes when there's a wall blocking something?`,
        `🤔 Good thinking! Let's approach this scientifically. What do you know about what living things need to survive? Start with the basics...`,
        `🕵️ You're on an interesting track! Consider the clues you already have. What does your evidence locker tell you so far?`,
        `💡 Elementary question! Think about it this way — if you were in that situation, what's the FIRST thing you'd check? Follow the simplest explanation first.`,
        `📋 Hmm, let me consult my notes... Ask me something more specific! Try asking about the environment, conditions, or biological processes involved.`,
      ];
      const resp = fallbacks[Math.floor(Math.random() * fallbacks.length)];
      addMessage('detective', resp);
    }

    setLoading(false);
  };

  const handleCaseSolved = () => {
    navigation.navigate('CaseSolved', { caseId, cluesFound });
  };

  const renderMessage = ({ item }) => {
    const isDetective = item.role === 'detective';
    return (
      <View style={[styles.msgRow, isDetective ? styles.msgRowLeft : styles.msgRowRight]}>
        {isDetective && (
          <View style={styles.avatar}>
            <Text style={{ fontSize: 18 }}>🕵️</Text>
          </View>
        )}
        <View style={[
          styles.bubble,
          isDetective ? styles.bubbleDetective : styles.bubbleUser,
        ]}>
          <Text style={[styles.bubbleText, isDetective ? styles.bubbleTextDark : styles.bubbleTextLight]}>
            {item.text}
          </Text>
          <Text style={styles.bubbleTime}>{item.time}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{caseData.title}</Text>
          <Text style={styles.headerSub}>{caseData.subject}</Text>
        </View>
        <TouchableOpacity
          style={[styles.clueBoardBtn, { backgroundColor: caseData.colorLight }]}
          onPress={() => setShowClueBoard(!showClueBoard)}
        >
          <Text style={{ fontSize: 18 }}>🗂️</Text>
          {cluesFound.length > 0 && (
            <View style={styles.clueBadge}>
              <Text style={styles.clueBadgeText}>{cluesFound.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Clue Board */}
      {showClueBoard && (
        <View style={styles.clueBoard}>
          <Text style={styles.clueBoardTitle}>🗂️ Evidence Locker ({cluesFound.length} clues)</Text>
          {cluesFound.length === 0 ? (
            <Text style={styles.noClues}>No evidence yet. Keep investigating!</Text>
          ) : (
            cluesFound.map((c, i) => (
              <View key={i} style={styles.clueItem}>
                <Text style={styles.clueNum}>#{i + 1}</Text>
                <Text style={styles.clueText}>{c.split('Clue unlocked!')[0]}Clue unlocked!</Text>
              </View>
            ))
          )}
        </View>
      )}

      {/* Messages */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={item => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.chatList}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            loading ? (
              <View style={[styles.msgRow, styles.msgRowLeft]}>
                <View style={styles.avatar}><Text style={{ fontSize: 18 }}>🕵️</Text></View>
                <View style={styles.typingBubble}>
                  <Text style={styles.typingText}>Investigating clues...</Text>
                </View>
              </View>
            ) : null
          }
        />

        {/* Solve button */}
        {cluesFound.length >= 2 && (
          <Animated.View style={[styles.solveWrapper, { transform: [{ scale: pulseAnim }] }]}>
            <TouchableOpacity
              style={[styles.solveBtn, { backgroundColor: caseData.color }]}
              onPress={handleCaseSolved}
              activeOpacity={0.85}
            >
              <Text style={styles.solveBtnText}>⚡ I've Cracked the Case!</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* Input */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Ask a question to find clues..."
            placeholderTextColor={COLORS.textLight}
            multiline
            returnKeyType="send"
            onSubmitEditing={handleSend}
          />
          <TouchableOpacity
            style={[styles.sendBtn, { backgroundColor: input.trim() ? COLORS.primary : COLORS.border }]}
            onPress={handleSend}
            disabled={!input.trim() || loading}
          >
            <Text style={styles.sendIcon}>↑</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },

  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
    gap: 12,
  },
  backBtn: { padding: 4 },
  backText: { fontSize: 22, color: COLORS.primary, fontWeight: '600' },
  headerCenter: { flex: 1 },
  headerTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  headerSub: { fontSize: 11, color: COLORS.textSecondary },
  clueBoardBtn: {
    width: 42, height: 42, borderRadius: RADIUS.md,
    alignItems: 'center', justifyContent: 'center',
  },
  clueBadge: {
    position: 'absolute', top: -4, right: -4,
    backgroundColor: COLORS.secondary,
    borderRadius: RADIUS.full, width: 18, height: 18,
    alignItems: 'center', justifyContent: 'center',
  },
  clueBadgeText: { fontSize: 10, fontWeight: '700', color: '#fff' },

  clueBoard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: 16, marginTop: 8,
    borderRadius: RADIUS.lg, padding: 16,
    borderWidth: 1, borderColor: COLORS.border,
    ...SHADOW.card,
  },
  clueBoardTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 10 },
  noClues: { fontSize: 13, color: COLORS.textSecondary, fontStyle: 'italic' },
  clueItem: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  clueNum: { fontSize: 12, fontWeight: '700', color: COLORS.primary, width: 24 },
  clueText: { flex: 1, fontSize: 12, color: COLORS.textSecondary },

  chatList: { padding: 16, gap: 12, paddingBottom: 8 },

  msgRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  msgRowLeft: { justifyContent: 'flex-start' },
  msgRowRight: { justifyContent: 'flex-end' },

  avatar: {
    width: 36, height: 36, borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center', justifyContent: 'center',
    alignSelf: 'flex-end',
  },
  bubble: {
    maxWidth: '78%', borderRadius: RADIUS.lg,
    padding: 12, paddingBottom: 8,
  },
  bubbleDetective: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg, borderBottomLeftRadius: 4,
    ...SHADOW.card,
  },
  bubbleUser: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg, borderBottomRightRadius: 4,
  },
  bubbleText: { fontSize: 14, lineHeight: 21 },
  bubbleTextDark: { color: COLORS.text },
  bubbleTextLight: { color: '#fff' },
  bubbleTime: { fontSize: 10, color: COLORS.textLight, marginTop: 4, textAlign: 'right' },

  typingBubble: {
    backgroundColor: COLORS.surface, borderRadius: RADIUS.lg,
    padding: 12, ...SHADOW.card,
  },
  typingText: { fontSize: 13, color: COLORS.textSecondary, fontStyle: 'italic' },

  solveWrapper: { paddingHorizontal: 16, paddingVertical: 8 },
  solveBtn: {
    borderRadius: RADIUS.xl, paddingVertical: 14,
    alignItems: 'center', ...SHADOW.soft,
  },
  solveBtnText: { fontSize: 15, fontWeight: '700', color: '#fff' },

  inputRow: {
    flexDirection: 'row', alignItems: 'flex-end',
    paddingHorizontal: 16, paddingVertical: 10,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1, borderTopColor: COLORS.border,
    gap: 10,
  },
  input: {
    flex: 1, backgroundColor: COLORS.bg,
    borderRadius: RADIUS.xl, paddingHorizontal: 16,
    paddingVertical: 10, fontSize: 14, color: COLORS.text,
    maxHeight: 100, borderWidth: 1, borderColor: COLORS.border,
  },
  sendBtn: {
    width: 42, height: 42, borderRadius: RADIUS.full,
    alignItems: 'center', justifyContent: 'center',
  },
  sendIcon: { fontSize: 18, color: '#fff', fontWeight: '700' },
});
