import { FormData, Step, StepId } from '../types';

export const COLORS = {
  primary: '#F4A623',
  primaryDark: '#D4891A',
  primaryLight: '#FDE8C3',
  background: '#FAFAFA',
  card: '#FFFFFF',
  text: '#1A1A2E',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  success: '#10B981',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  white: '#FFFFFF',
  disabled: '#D1D5DB',
};

export const ALL_STEPS: Step[] = [
  { id: 'age',         title: 'Your Age Range',       subtitle: 'Help us personalise your plan' },
  { id: 'goal',        title: 'Your Fitness Goal',    subtitle: 'What do you want to achieve?' },
  { id: 'preferences', title: 'Workout Preferences',  subtitle: 'How and how often do you train?' },
  { id: 'diet',        title: 'Diet Preferences',     subtitle: 'What eating style suits you?' },
  { id: 'health',      title: 'Health Conditions',    subtitle: 'Let us know if anything applies' },
  { id: 'summary',     title: 'Your Summary',         subtitle: 'Review and confirm your plan' },
];

/** Returns only the steps that should be shown given current formData */
export function getActiveSteps(formData: FormData): Step[] {
  const showDiet =
    formData.fitnessGoal === 'Lose Weight' ||
    formData.fitnessGoal === 'Build Muscle';

  const showHealth =
    formData.ageRange === '35–44' || formData.ageRange === '45+';

  return ALL_STEPS.filter(step => {
    if (step.id === 'diet')   return showDiet;
    if (step.id === 'health') return showHealth;
    return true;
  });
}

export const INITIAL_FORM_DATA: FormData = {
  ageRange: null,
  fitnessGoal: null,
  workoutPreference: null,
  workoutFrequency: null,
  dietType: null,
  healthConditions: [],
};
export const MOCKAPI_BASE_URL =
  'https://69f69b31a72f01a951b97331.mockapi.io/api/v1';

export const PROGRESS_STORAGE_KEY = 'fitness_flow_progress';
