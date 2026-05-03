import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import OptionCard from '../components/OptionCard';
import StepLayout from '../components/StepLayout';
import { useFlow } from '../store/FlowContext';
import { HealthCondition } from '../types';
import { COLORS } from '../utils/constants';

const HEALTH_OPTIONS: { label: HealthCondition; emoji: string }[] = [
  { label: 'Diabetes',          emoji: '🩸' },
  { label: 'Hypertension',      emoji: '❤️' },
  { label: 'Joint Pain',        emoji: '🦵' },
  { label: 'Heart Condition',   emoji: '🫀' },
  { label: 'None',              emoji: '✅' },
];

const HealthStep: React.FC = () => {
  const { state, updateField, goNext, goBack, currentStep } = useFlow();
  const selected = state.formData.healthConditions;

  const toggle = (condition: HealthCondition) => {
    if (condition === 'None') {
      updateField({ healthConditions: ['None'] });
      return;
    }
    const without = selected.filter(c => c !== 'None');
    if (without.includes(condition)) {
      updateField({ healthConditions: without.filter(c => c !== condition) });
    } else {
      updateField({ healthConditions: [...without, condition] });
    }
  };

  // Health step is optional — user can proceed with empty selection
  return (
    <StepLayout
      title={currentStep.title}
      subtitle={currentStep.subtitle}
      onNext={goNext}
      onBack={goBack}
      nextLabel="Continue">

      <View style={styles.tag}>
        <Text style={styles.tagText}>
          👴 Shown because your age is {state.formData.ageRange}
        </Text>
      </View>
      <Text style={styles.hint}>Select all that apply (optional)</Text>

      {HEALTH_OPTIONS.map(opt => (
        <OptionCard
          key={opt.label}
          label={opt.label}
          emoji={opt.emoji}
          multiSelect
          selected={selected.includes(opt.label)}
          onPress={() => toggle(opt.label)}
        />
      ))}
    </StepLayout>
  );
};

const styles = StyleSheet.create({
  tag: {
    backgroundColor: '#FFF3CD',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
  },
  tagText: {
    fontSize: 13,
    color: '#92650A',
    fontWeight: '600',
  },
  hint: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 16,
    fontStyle: 'italic',
  },
});

export default HealthStep;
