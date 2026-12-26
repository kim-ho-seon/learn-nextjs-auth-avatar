import { get } from '@/lib/fetch';

export async function fetchMe() {
  try {
    return await get('/users/me');
  } catch {
    return null;
  }
}

export async function fetchMyAvatar() {
  try {
    return await get('/users/me/avatar');
  } catch {
    return null;
  }
}
