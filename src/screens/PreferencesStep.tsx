import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import OptionCard from '../components/OptionCard';
import StepLayout from '../components/StepLayout';
import { useFlow } from '../store/FlowContext';
import { WorkoutFrequency, WorkoutPreference } from '../types';
import { COLORS } from '../utils/constants';

const PREF_OPTIONS: { label: WorkoutPreference; emoji: string }[] = [
  { label: 'Home Workouts', emoji: '🏠' },
  { label: 'Gym',           emoji: '🏋️' },
  { label: 'Outdoor',       emoji: '🌳' },
  { label: 'Mixed',         emoji: '🔀' },
];

const FREQ_OPTIONS: { label: WorkoutFrequency; emoji: string }[] = [
  { label: '1–2x / week', emoji: '🌱' },
  { label: '3–4x / week', emoji: '⚡' },
  { label: '5–6x / week', emoji: '🔥' },
  { label: 'Daily',       emoji: '🏆' },
];

const PreferencesStep: React.FC = () => {
  const { state, updateField, goNext, goBack, currentStep } = useFlow();
  const { workoutPreference, workoutFrequency } = state.formData;

  const handleNext = () => {
    if (!workoutPreference || !workoutFrequency) {
      Alert.alert('Required', 'Please fill in both workout preference and frequency.');
      return;
    }
    goNext();
  };

  return (
    <StepLayout
      title={currentStep.title}
      subtitle={currentStep.subtitle}
      onNext={handleNext}
      onBack={goBack}
      nextDisabled={!workoutPreference || !workoutFrequency}>

      <Text style={styles.sectionLabel}>Where do you prefer to work out?</Text>
      {PREF_OPTIONS.map(opt => (
        <OptionCard
          key={opt.label}
          label={opt.label}
          emoji={opt.emoji}
          selected={workoutPreference === opt.label}
          onPress={() => updateField({ workoutPreference: opt.label })}
        />
      ))}

      <View style={styles.divider} />

      <Text style={styles.sectionLabel}>How often can you train?</Text>
      {FREQ_OPTIONS.map(opt => (
        <OptionCard
          key={opt.label}
          label={opt.label}
          emoji={opt.emoji}
          selected={workoutFrequency === opt.label}
          onPress={() => updateField({ workoutFrequency: opt.label })}
        />
      ))}
    </StepLayout>
  );
};

const styles = StyleSheet.create({
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },
});

export default PreferencesStep;
