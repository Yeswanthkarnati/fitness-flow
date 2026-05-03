import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from 'react';
import { FormData, ProgressPayload, StepId } from '../types';
import { fetchProgress, saveProgress, updateProgress } from '../services/api';
import { clearLocal, loadLocal, saveLocal } from '../services/storage';
import {
  INITIAL_FORM_DATA,
  ALL_STEPS,
  getActiveSteps,
} from '../utils/constants';

// ─── State ────────────────────────────────────────────────────────────────────

interface FlowState {
  currentStepIndex: number;
  formData: FormData;
  completedSteps: number[];
  remoteId: string | null;
  isSyncing: boolean;
  syncError: string | null;
  isLoaded: boolean; // true after local/remote load attempt
}

const INITIAL_STATE: FlowState = {
  currentStepIndex: 0,
  formData: INITIAL_FORM_DATA,
  completedSteps: [],
  remoteId: null,
  isSyncing: false,
  syncError: null,
  isLoaded: false,
};

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: 'HYDRATE'; payload: Partial<FlowState> }
  | { type: 'UPDATE_FIELD'; payload: Partial<FormData> }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'GO_TO_STEP'; payload: number }
  | { type: 'RESET' }
  | { type: 'SET_SYNCING'; payload: boolean }
  | { type: 'SET_SYNC_ERROR'; payload: string | null }
  | { type: 'SET_REMOTE_ID'; payload: string }
  | { type: 'SET_LOADED' };

function reducer(state: FlowState, action: Action): FlowState {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, isLoaded: true };

    case 'UPDATE_FIELD': {
      const newFormData = { ...state.formData, ...action.payload };
      // If age changes to non-senior, clear health conditions
      if (
        action.payload.ageRange &&
        action.payload.ageRange !== '35–44' &&
        action.payload.ageRange !== '45+'
      ) {
        newFormData.healthConditions = [];
      }
      // If goal changes away from diet-required goals, clear diet
      if (
        action.payload.fitnessGoal &&
        action.payload.fitnessGoal !== 'Lose Weight' &&
        action.payload.fitnessGoal !== 'Build Muscle'
      ) {
        newFormData.dietType = null;
      }
      return { ...state, formData: newFormData };
    }

    case 'NEXT_STEP': {
      const activeSteps = getActiveSteps(state.formData);
      const nextIndex = Math.min(
        state.currentStepIndex + 1,
        activeSteps.length - 1,
      );
      const completed = state.completedSteps.includes(state.currentStepIndex)
        ? state.completedSteps
        : [...state.completedSteps, state.currentStepIndex];
      return { ...state, currentStepIndex: nextIndex, completedSteps: completed };
    }

    case 'PREV_STEP':
      return {
        ...state,
        currentStepIndex: Math.max(state.currentStepIndex - 1, 0),
      };

    case 'GO_TO_STEP':
      return { ...state, currentStepIndex: action.payload };

    case 'RESET':
      return { ...INITIAL_STATE, isLoaded: true };

    case 'SET_SYNCING':
      return { ...state, isSyncing: action.payload };

    case 'SET_SYNC_ERROR':
      return { ...state, syncError: action.payload };

    case 'SET_REMOTE_ID':
      return { ...state, remoteId: action.payload };

    case 'SET_LOADED':
      return { ...state, isLoaded: true };

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────

interface FlowContextValue {
  state: FlowState;
  activeSteps: ReturnType<typeof getActiveSteps>;
  currentStep: (typeof ALL_STEPS)[number];
  totalSteps: number;
  updateField: (data: Partial<FormData>) => void;
  goNext: () => void;
  goBack: () => void;
  goToStep: (index: number) => void;
  syncToRemote: () => Promise<void>;
  retrySyncToRemote: () => Promise<void>;
  reset: () => void;
}

const FlowContext = createContext<FlowContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export const FlowProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  const activeSteps = getActiveSteps(state.formData);
  const currentStep = activeSteps[state.currentStepIndex] ?? activeSteps[0];

  // ── On mount: load from local storage, then try remote ──
  useEffect(() => {
    (async () => {
      const local = await loadLocal();
      if (local) {
        dispatch({
          type: 'HYDRATE',
          payload: {
            currentStepIndex: local.currentStep,
            formData: local.formData,
            completedSteps: local.completedSteps,
            remoteId: local.id ?? null,
          },
        });

        // If we have a remote id, try to refresh from remote
        if (local.id) {
          const result = await fetchProgress(local.id);
          if (result.success) {
            dispatch({
              type: 'HYDRATE',
              payload: {
                currentStepIndex: result.data.currentStep,
                formData: result.data.formData,
                completedSteps: result.data.completedSteps,
                remoteId: result.data.id ?? local.id,
              },
            });
          }
        }
      } else {
        dispatch({ type: 'SET_LOADED' });
      }
    })();
  }, []);

  // ── Auto-save locally whenever state changes ──
  useEffect(() => {
    if (!state.isLoaded) return;
    const payload: ProgressPayload = {
      id: state.remoteId ?? undefined,
      currentStep: state.currentStepIndex,
      formData: state.formData,
      completedSteps: state.completedSteps,
      updatedAt: new Date().toISOString(),
    };
    saveLocal(payload);
  }, [
    state.currentStepIndex,
    state.formData,
    state.completedSteps,
    state.isLoaded,
    state.remoteId,
  ]);

  // ── Sync to remote ──
  const syncToRemote = useCallback(async () => {
    dispatch({ type: 'SET_SYNCING', payload: true });
    dispatch({ type: 'SET_SYNC_ERROR', payload: null });

    const payload: Omit<ProgressPayload, 'id'> = {
      currentStep: state.currentStepIndex,
      formData: state.formData,
      completedSteps: state.completedSteps,
      updatedAt: new Date().toISOString(),
    };

    const result = state.remoteId
      ? await updateProgress(state.remoteId, payload)
      : await saveProgress(payload);

    if (result.success) {
      if (!state.remoteId && result.data.id) {
        dispatch({ type: 'SET_REMOTE_ID', payload: result.data.id });
      }
    } else {
      dispatch({ type: 'SET_SYNC_ERROR', payload: result.error });
    }

    dispatch({ type: 'SET_SYNCING', payload: false });
  }, [state.currentStepIndex, state.formData, state.completedSteps, state.remoteId]);

  const updateField = useCallback((data: Partial<FormData>) => {
    dispatch({ type: 'UPDATE_FIELD', payload: data });
  }, []);

  const goNext = useCallback(() => {
    dispatch({ type: 'NEXT_STEP' });
    // Fire-and-forget sync on every step advance
    syncToRemote();
  }, [syncToRemote]);

  const goBack = useCallback(() => {
    dispatch({ type: 'PREV_STEP' });
  }, []);

  const goToStep = useCallback((index: number) => {
    dispatch({ type: 'GO_TO_STEP', payload: index });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
    clearLocal();
  }, []);

  return (
    <FlowContext.Provider
      value={{
        state,
        activeSteps,
        currentStep,
        totalSteps: activeSteps.length,
        updateField,
        goNext,
        goBack,
        goToStep,
        syncToRemote,
        retrySyncToRemote: syncToRemote,
        reset,
      }}>
      {children}
    </FlowContext.Provider>
  );
};

export function useFlow(): FlowContextValue {
  const ctx = useContext(FlowContext);
  if (!ctx) throw new Error('useFlow must be used inside FlowProvider');
  return ctx;
}
