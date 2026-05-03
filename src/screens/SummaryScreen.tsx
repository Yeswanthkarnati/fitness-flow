import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import { useFlow } from '../store/FlowContext';
import { COLORS } from '../utils/constants';

interface SummaryRow {
  label: string;
  value: string;
  stepIndex: number;
  emoji: string;
}

const SummaryScreen: React.FC = () => {
  const { state, activeSteps, goToStep, reset, retrySyncToRemote } = useFlow();
  const { formData, syncError, isSyncing, remoteId } = state;
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const stepIndex = (id: string) =>
    activeSteps.findIndex(s => s.id === id);

  const rows: SummaryRow[] = [
    {
      label: 'Age Range',
      value: formData.ageRange ?? '—',
      stepIndex: stepIndex('age'),
      emoji: '🎂',
    },
    {
      label: 'Fitness Goal',
      value: formData.fitnessGoal ?? '—',
      stepIndex: stepIndex('goal'),
      emoji: '🎯',
    },
    {
      label: 'Workout Location',
      value: formData.workoutPreference ?? '—',
      stepIndex: stepIndex('preferences'),
      emoji: '📍',
    },
    {
      label: 'Training Frequency',
      value: formData.workoutFrequency ?? '—',
      stepIndex: stepIndex('preferences'),
      emoji: '📅',
    },
  ];

  if (formData.dietType !== null) {
    rows.push({
      label: 'Diet Preference',
      value: formData.dietType ?? '—',
      stepIndex: stepIndex('diet'),
      emoji: '🥗',
    });
  }

  if (formData.healthConditions.length > 0) {
    rows.push({
      label: 'Health Conditions',
      value: formData.healthConditions.join(', '),
      stepIndex: stepIndex('health'),
      emoji: '🏥',
    });
  }

  const handleSubmit = async () => {
    setSubmitting(true);
    await retrySyncToRemote();
    setSubmitting(false);
    setSubmitted(true);
    Alert.alert(
      '🎉 Plan Created!',
      'Your fitness plan has been saved. Let\'s get started!',
      [{ text: 'Start Fresh', onPress: reset }, { text: 'OK' }],
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.emoji}>🏆</Text>
        <Text style={styles.title}>Your Fitness Plan</Text>
        <Text style={styles.subtitle}>
          Review your selections before we create your plan.
        </Text>
      </View>

      {/* Sync badge */}
      {remoteId && !syncError && (
        <View style={styles.syncBadge}>
          <Text style={styles.syncText}>✅ Synced to cloud</Text>
        </View>
      )}

      {/* Sync error */}
      {syncError && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>⚠️ Sync failed: {syncError}</Text>
          <TouchableOpacity onPress={retrySyncToRemote} style={styles.retryBtn}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Cards */}
      {rows.map((row, i) => (
        <View key={i} style={styles.card}>
          <View style={styles.cardLeft}>
            <Text style={styles.cardEmoji}>{row.emoji}</Text>
            <View>
              <Text style={styles.cardLabel}>{row.label}</Text>
              <Text style={styles.cardValue}>{row.value}</Text>
            </View>
          </View>
          {row.stepIndex >= 0 && (
            <TouchableOpacity
              onPress={() => goToStep(row.stepIndex)}
              style={styles.editBtn}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}

      {/* Submit */}
      <TouchableOpacity
        style={[styles.submitBtn, submitting && styles.submitDisabled]}
        onPress={handleSubmit}
        disabled={submitting || submitted}
        activeOpacity={0.85}>
        {submitting || isSyncing ? (
          <ActivityIndicator color={COLORS.white} />
        ) : (
          <Text style={styles.submitText}>
            {submitted ? '✅ Plan Saved!' : '🚀 Create My Plan'}
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={reset} style={styles.resetBtn}>
        <Text style={styles.resetText}>Start Over</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 24, paddingBottom: 40 },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingTop: 12,
  },
  emoji: { fontSize: 48, marginBottom: 10 },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  syncBadge: {
    backgroundColor: '#D1FAE5',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignSelf: 'center',
    marginBottom: 16,
  },
  syncText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#065F46',
  },
  errorBanner: {
    backgroundColor: COLORS.errorLight,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  errorText: { color: COLORS.error, fontSize: 13, flex: 1 },
  retryBtn: {
    backgroundColor: COLORS.error,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 10,
  },
  retryText: { color: COLORS.white, fontWeight: '700', fontSize: 13 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  cardEmoji: { fontSize: 24, marginRight: 14 },
  cardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  cardValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  editBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 10,
  },
  editText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  submitDisabled: { backgroundColor: COLORS.disabled, shadowOpacity: 0 },
  submitText: { fontSize: 17, fontWeight: '800', color: COLORS.white },
  resetBtn: {
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 10,
  },
  resetText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textDecorationLine: 'underline',
  },
});

export default SummaryScreen;
