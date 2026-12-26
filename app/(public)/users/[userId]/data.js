import { get } from '@/lib/fetch';

export async function fetchUser(userId) {
  try {
    return await get(`/users/${userId}`);
  } catch {
    return null;
  }
}

export async function fetchUserAvatar(userId) {
  try {
    return await get(`/users/${userId}/avatar`);
  } catch {
    return null;
  }
}
