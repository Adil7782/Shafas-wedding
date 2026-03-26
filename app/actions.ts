"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createGuest(formData: FormData) {
  const name = formData.get("name") as string;
  if (!name || name.trim() === "") {
    throw new Error("Name is required");
  }

  const guest = await prisma.guest.create({
    data: { name: name.trim() },
  });

  redirect(`/upload/${guest.id}`);
}

export async function savePhoto(url: string, guestId: string) {
  await prisma.photo.create({
    data: { url, guestId },
  });
  
  revalidatePath("/gallery");
}
