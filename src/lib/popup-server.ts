import { createServerFn } from "@tanstack/react-start";
import { supabase } from "./supabase";

export const getPopupConfig = createServerFn({ method: "GET" }).handler(
  async () => {
    const { data, error } = await supabase
      .from("popup_config")
      .select("*")
      .eq("id", 1)
      .single();

    if (error || !data) {
      console.error("Error fetching popup config:", error);
      return { enabled: false, imageUrl: "" };
    }
    return data;
  }
);

export const updatePopupConfig = createServerFn({ method: "POST" })
  .handler(async (ctx: { data: { enabled?: boolean; imageUrl?: string } }) => {
    const { data } = ctx;
    
    // First ensure a row exists
    const { data: current } = await supabase
      .from("popup_config")
      .select("*")
      .eq("id", 1)
      .single();
      
    if (!current) {
      await supabase.from("popup_config").insert({ id: 1, enabled: false, imageUrl: "" });
    }

    const { data: updated, error } = await supabase
      .from("popup_config")
      .update(data)
      .eq("id", 1)
      .select()
      .single();
      
    if (error) {
      console.error("Error updating popup config:", error);
    }
    return updated || { enabled: false, imageUrl: "" };
  });

export const uploadPoster = createServerFn({ method: "POST" })
  .handler(async (ctx: { data: { base64: string; extension: string } }) => {
    const { data } = ctx;
    const { base64, extension } = data;
    const base64Data = base64.split(",")[1] || base64;
    const buffer = Buffer.from(base64Data, "base64");
    const filename = `popup-poster-${Date.now()}.${extension}`;
    
    const { error: uploadError } = await supabase.storage
      .from("assets")
      .upload(filename, buffer, {
        contentType: `image/${extension === 'jpg' ? 'jpeg' : extension}`,
        upsert: true
      });

    if (uploadError) {
      console.error("Error uploading poster:", uploadError);
      throw new Error("Upload failed");
    }
    
    const { data: publicUrlData } = supabase.storage.from("assets").getPublicUrl(filename);
    return { imageUrl: publicUrlData.publicUrl };
  });
