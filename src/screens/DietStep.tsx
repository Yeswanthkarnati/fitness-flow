import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import OptionCard from '../components/OptionCard';
import StepLayout from '../components/StepLayout';
import { useFlow } from '../store/FlowContext';
import { DietType } from '../types';
import { COLORS } from '../utils/constants';

const DIET_OPTIONS: { label: DietType; emoji: string }[] = [
  { label: 'No Preference',  emoji: '🍽️' },
  { label: 'Vegetarian',     emoji: '🥦' },
  { label: 'Vegan',          emoji: '🌱' },
  { label: 'Keto',           emoji: '🥑' },
  { label: 'High Protein',   emoji: '🍗' },
];

const DietStep: React.FC = () => {
  const { state, updateField, goNext, goBack, currentStep } = useFlow();
  const selected = state.formData.dietType;

  const handleNext = () => {
    if (!selected) {
      Alert.alert('Required', 'Please select a diet preference.');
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
      nextDisabled={!selected}>

      <View style={styles.tag}>
        <Text style={styles.tagText}>
          🎯 Shown because your goal is {state.formData.fitnessGoal}
        </Text>
      </View>

      {DIET_OPTIONS.map(opt => (
        <OptionCard
          key={opt.label}
          label={opt.label}
          emoji={opt.emoji}
          selected={selected === opt.label}
          onPress={() => updateField({ dietType: opt.label })}
        />
      ))}
    </StepLayout>
  );
};

const styles = StyleSheet.create({
  tag: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 18,
  },
  tagText: {
    fontSize: 13,
    color: COLORS.primaryDark,
    fontWeight: '600',
  },
});

export default DietStep;
