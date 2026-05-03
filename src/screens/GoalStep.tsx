import React from 'react';
import { Alert } from 'react-native';
import OptionCard from '../components/OptionCard';
import StepLayout from '../components/StepLayout';
import { useFlow } from '../store/FlowContext';
import { FitnessGoal } from '../types';

const GOAL_OPTIONS: { label: FitnessGoal; emoji: string }[] = [
  { label: 'Lose Weight',        emoji: '🔥' },
  { label: 'Build Muscle',       emoji: '💪' },
  { label: 'Improve Endurance',  emoji: '🏃' },
  { label: 'Stay Active',        emoji: '🚶' },
  { label: 'Recover / Rehab',    emoji: '🧘' },
];

const GoalStep: React.FC = () => {
  const { state, updateField, goNext, goBack, currentStep } = useFlow();
  const selected = state.formData.fitnessGoal;

  const handleNext = () => {
    if (!selected) {
      Alert.alert('Required', 'Please select your fitness goal.');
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
      {GOAL_OPTIONS.map(opt => (
        <OptionCard
          key={opt.label}
          label={opt.label}
          emoji={opt.emoji}
          selected={selected === opt.label}
          onPress={() => updateField({ fitnessGoal: opt.label })}
        />
      ))}
    </StepLayout>
  );
};

export default GoalStep;
