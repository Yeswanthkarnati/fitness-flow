import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProgressPayload } from '../types';
import { PROGRESS_STORAGE_KEY } from '../utils/constants';

export async function saveLocal(payload: ProgressPayload): Promise<void> {
  try {
    await AsyncStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {
    console.warn('[LocalStorage] Failed to save:', e);
  }
}

export async function loadLocal(): Promise<ProgressPayload | null> {
  try {
    const raw = await AsyncStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ProgressPayload;
  } catch (e) {
    console.warn('[LocalStorage] Failed to load:', e);
    return null;
  }
}

export async function clearLocal(): Promise<void> {
  try {
    await AsyncStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch (e) {
    console.warn('[LocalStorage] Failed to clear:', e);
  }
}
