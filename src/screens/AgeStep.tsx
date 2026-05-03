import React from 'react';
import { Alert } from 'react-native';
import OptionCard from '../components/OptionCard';
import StepLayout from '../components/StepLayout';
import { useFlow } from '../store/FlowContext';
import { AgeRange } from '../types';

const AGE_OPTIONS: { label: AgeRange; emoji: string }[] = [
  { label: '< 18',   emoji: '🧒' },
  { label: '18–24',  emoji: '🧑' },
  { label: '25–34',  emoji: '💪' },
  { label: '35–44',  emoji: '🧑‍💼' },
  { label: '45+',    emoji: '🧓' },
];

const AgeStep: React.FC = () => {
  const { state, updateField, goNext, currentStep } = useFlow();
  const selected = state.formData.ageRange;

  const handleNext = () => {
    if (!selected) {
      Alert.alert('Required', 'Please select your age range to continue.');
      return;
    }
    goNext();
  };

  return (
    <StepLayout
      title={currentStep.title}
      subtitle={currentStep.subtitle}
      onNext={handleNext}
      nextDisabled={!selected}>
      {AGE_OPTIONS.map(opt => (
        <OptionCard
          key={opt.label}
          label={opt.label}
          emoji={opt.emoji}
          selected={selected === opt.label}
          onPress={() => updateField({ ageRange: opt.label })}
        />
      ))}
    </StepLayout>
  );
};

export default AgeStep;
