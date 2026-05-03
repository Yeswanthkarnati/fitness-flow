export type AgeRange = '< 18' | '18–24' | '25–34' | '35–44' | '45+';

export type FitnessGoal =
  | 'Lose Weight'
  | 'Build Muscle'
  | 'Improve Endurance'
  | 'Stay Active'
  | 'Recover / Rehab';

export type WorkoutPreference =
  | 'Home Workouts'
  | 'Gym'
  | 'Outdoor'
  | 'Mixed';

export type WorkoutFrequency = '1–2x / week' | '3–4x / week' | '5–6x / week' | 'Daily';

export type DietType =
  | 'No Preference'
  | 'Vegetarian'
  | 'Vegan'
  | 'Keto'
  | 'High Protein';

export type HealthCondition =
  | 'Diabetes'
  | 'Hypertension'
  | 'Joint Pain'
  | 'Heart Condition'
  | 'None';

export interface FormData {
  ageRange: AgeRange | null;
  fitnessGoal: FitnessGoal | null;
  workoutPreference: WorkoutPreference | null;
  workoutFrequency: WorkoutFrequency | null;
  // Conditional step (only shown if goal is Lose Weight or Build Muscle)
  dietType: DietType | null;
  // Health condition step (only shown if age >= 35)
  healthConditions: HealthCondition[];
}

export interface ProgressPayload {
  id?: string;
  currentStep: number;
  formData: FormData;
  completedSteps: number[];
  updatedAt: string;
}

export type StepId =
  | 'age'
  | 'goal'
  | 'preferences'
  | 'diet'        // conditional: shown if goal is 'Lose Weight' or 'Build Muscle'
  | 'health'      // conditional: shown if age is '35–44' or '45+'
  | 'summary';

export interface Step {
  id: StepId;
  title: string;
  subtitle: string;
}
