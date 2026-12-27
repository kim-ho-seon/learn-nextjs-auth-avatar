"use server";

import {redirect} from "next/navigation";
import {patch} from "@/lib/fetch";
import {revalidatePath} from "next/cache";

export async function updateAvatar(avatar) {
  await patch("/users/me/avatar", avatar, {withAuth: true});
  revalidatePath("/me");
  redirect("/me");
}

export async function updateMe(formData) {
  const data = Object.fromEntries(formData);
  await patch("/users/me", data, {withAuth: true});
  revalidatePath("/me");
  redirect("/me");
}
