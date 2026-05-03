import React from 'react';
import { SafeAreaView, StyleSheet, View, ActivityIndicator, Text } from 'react-native';
import ProgressBar from '../components/ProgressBar';
import { useFlow } from '../store/FlowContext';
import { COLORS } from '../utils/constants';
import AgeStep from './AgeStep';
import GoalStep from './GoalStep';
import PreferencesStep from './PreferencesStep';
import DietStep from './DietStep';
import HealthStep from './HealthStep';
import SummaryScreen from './SummaryScreen';

const FlowScreen: React.FC = () => {
  const { state, activeSteps, currentStep } = useFlow();

  if (!state.isLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={COLORS.primary} size="large" />
        <Text style={styles.loadingText}>Resuming your progress…</Text>
      </View>
    );
  }

  const renderStep = () => {
    switch (currentStep?.id) {
      case 'age':          return <AgeStep />;
      case 'goal':         return <GoalStep />;
      case 'preferences':  return <PreferencesStep />;
      case 'diet':         return <DietStep />;
      case 'health':       return <HealthStep />;
      case 'summary':      return <SummaryScreen />;
      default:             return <AgeStep />;
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ProgressBar
        currentStep={state.currentStepIndex}
        totalSteps={activeSteps.length}
      />
      {renderStep()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    backgroundColor: COLORS.background,
  },
  loadingText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
});

export default FlowScreen;
