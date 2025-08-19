import { Image } from "@/types/images";
import { getSupabaseClient } from "./db";

export async function insertImage(images: Image[]) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.from("images").insert(images);

  if (error) {
    throw error;
  }

  return data;
}

export async function getImagesPage(page: number, limit: number) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("images")
    .select("*")
    .order("created_at", { ascending: true })
    .range((page - 1) * limit, page * limit - 1);

  if (error) {
    throw undefined;
  }

  return data;
}

export async function getImagesByUserUuid(user_uuid: string) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("images")
    .select("*")
    .eq("user_uuid", user_uuid)
    .order("created_at", { ascending: false });

  if (error) {
    throw undefined;
  }

  return data;
}
