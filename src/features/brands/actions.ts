"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

/**
 * Lấy danh sách tất cả nhãn hàng, sắp xếp theo tên
 */
export async function getBrands() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("brands")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    console.error("Error fetching brands:", error);
    return [];
  }
  return data;
}

/**
 * Lấy thông tin một nhãn hàng theo ID
 */
export async function getBrandById(id: string) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("brands")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching brand:", error);
    return null;
  }
  return data;
}

/**
 * Thêm nhãn hàng mới
 */
export async function createBrand(formData: FormData) {
  const supabase = await createServerSupabaseClient();

  const name = formData.get("name") as string;
  const slug = formData.get("slug") as string;
  const country = formData.get("country") as string;
  const description = formData.get("description") as string;
  const status = formData.get("status") as string;
  const logoFile = formData.get("logo") as File | null;

  let logo_url: string | null = null;

  // Upload logo nếu có
  if (logoFile && logoFile.size > 0) {
    const fileExt = logoFile.name.split(".").pop();
    const fileName = `${slug}-${Date.now()}.${fileExt}`;
    const filePath = `brands/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("brand")
      .upload(filePath, logoFile, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Error uploading logo:", uploadError);
      return { error: "Upload logo thất bại: " + uploadError.message };
    }

    const { data: publicUrlData } = supabase.storage
      .from("brand")
      .getPublicUrl(filePath);

    logo_url = publicUrlData.publicUrl;
  }

  const { error } = await supabase.from("brands").insert({
    name,
    slug,
    country,
    description: description || null,
    status,
    logo_url,
  });

  if (error) {
    console.error("Error creating brand:", error);
    return { error: "Thêm nhãn hàng thất bại: " + error.message };
  }

  revalidatePath("/admin/brands");
  return { success: true };
}

/**
 * Cập nhật thông tin nhãn hàng
 */
export async function updateBrand(id: string, formData: FormData) {
  const supabase = await createServerSupabaseClient();

  const name = formData.get("name") as string;
  const slug = formData.get("slug") as string;
  const country = formData.get("country") as string;
  const description = formData.get("description") as string;
  const status = formData.get("status") as string;
  const logoFile = formData.get("logo") as File | null;

  const updateData: Record<string, unknown> = {
    name,
    slug,
    country,
    description: description || null,
    status,
    updated_at: new Date().toISOString(),
  };

  // Upload logo mới nếu có
  if (logoFile && logoFile.size > 0) {
    const fileExt = logoFile.name.split(".").pop();
    const fileName = `${slug}-${Date.now()}.${fileExt}`;
    const filePath = `brands/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("brand")
      .upload(filePath, logoFile, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Error uploading logo:", uploadError);
      return { error: "Upload logo thất bại: " + uploadError.message };
    }

    const { data: publicUrlData } = supabase.storage
      .from("brand")
      .getPublicUrl(filePath);

    updateData.logo_url = publicUrlData.publicUrl;
  }

  const { error } = await supabase
    .from("brands")
    .update(updateData)
    .eq("id", id);

  if (error) {
    console.error("Error updating brand:", error);
    return { error: "Cập nhật nhãn hàng thất bại: " + error.message };
  }

  revalidatePath("/admin/brands");
  return { success: true };
}

/**
 * Xoá nhãn hàng theo ID
 */
export async function deleteBrand(id: string) {
  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.from("brands").delete().eq("id", id);

  if (error) {
    console.error("Error deleting brand:", error);
    return { error: "Xoá nhãn hàng thất bại: " + error.message };
  }

  revalidatePath("/admin/brands");
  return { success: true };
}
