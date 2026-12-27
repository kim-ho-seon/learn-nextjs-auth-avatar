import {get} from "@/lib/fetch";

export async function fetchMe() {
  try {
    return await get("/users/me", {withAuth: true});
  } catch {
    return null;
  }
}

export async function fetchMyAvatar() {
  try {
    return await get("/users/me/avatar", {withAuth: true});
  } catch {
    return null;
  }
}
