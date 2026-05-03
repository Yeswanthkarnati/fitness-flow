import { ProgressPayload } from '../types';
import { MOCKAPI_BASE_URL } from '../utils/constants';

const ENDPOINT = `${MOCKAPI_BASE_URL}/progress`;

export type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

/** POST /progress — creates a new progress record */
export async function saveProgress(
  payload: Omit<ProgressPayload, 'id'>,
): Promise<ApiResult<ProgressPayload>> {
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return { success: false, error: `Server error: ${res.status}` };
    }

    const data: ProgressPayload = await res.json();
    return { success: true, data };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Network error';
    return { success: false, error: msg };
  }
}

/** PUT /progress/:id — updates an existing record */
export async function updateProgress(
  id: string,
  payload: Omit<ProgressPayload, 'id'>,
): Promise<ApiResult<ProgressPayload>> {
  try {
    const res = await fetch(`${ENDPOINT}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return { success: false, error: `Server error: ${res.status}` };
    }

    const data: ProgressPayload = await res.json();
    return { success: true, data };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Network error';
    return { success: false, error: msg };
  }
}

/** GET /progress/:id — retrieves a saved progress record */
export async function fetchProgress(
  id: string,
): Promise<ApiResult<ProgressPayload>> {
  try {
    const res = await fetch(`${ENDPOINT}/${id}`);

    if (res.status === 404) {
      return { success: false, error: 'Progress not found' };
    }

    if (!res.ok) {
      return { success: false, error: `Server error: ${res.status}` };
    }

    const data: ProgressPayload = await res.json();
    return { success: true, data };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Network error';
    return { success: false, error: msg };
  }
}
