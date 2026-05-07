import { createServerFn } from "@tanstack/react-start";
import { supabase } from "./supabase";

export interface Property {
  id: string;
  name: string;
  location: string;
  price: string;
  tag: string;
  imgUrl: string;
}

export const getProperties = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .order("created_at", { ascending: false });
    
  if (error) {
    console.error("Error fetching properties:", error);
    return [];
  }
  return data as Property[];
});

export const saveProperty = createServerFn({ method: "POST" })
  .handler(async (ctx: { data: { id?: string; name: string; location: string; price: string; tag: string; base64?: string; extension?: string; imgUrl?: string } }) => {
    const { data } = ctx;
    let finalImgUrl = data.imgUrl || "";

    // Handle new image upload
    if (data.base64 && data.extension) {
      const base64Data = data.base64.split(",")[1] || data.base64;
      const buffer = Buffer.from(base64Data, "base64");
      const filename = `prop-${Date.now()}.${data.extension}`;
      
      const { error: uploadError } = await supabase.storage
        .from("assets")
        .upload(filename, buffer, {
          contentType: `image/${data.extension === 'jpg' ? 'jpeg' : data.extension}`,
          upsert: true
        });

      if (uploadError) {
        console.error("Error uploading image:", uploadError);
      } else {
        const { data: publicUrlData } = supabase.storage.from("assets").getPublicUrl(filename);
        finalImgUrl = publicUrlData.publicUrl;
      }
    }

    const payload = {
      name: data.name,
      location: data.location,
      price: data.price,
      tag: data.tag,
      imgUrl: finalImgUrl,
    };

    if (data.id) {
      // Update existing
      const { data: updated, error } = await supabase
        .from("properties")
        .update(payload)
        .eq("id", data.id)
        .select()
        .single();
      
      if (error) console.error("Update error:", error);
      return updated as Property;
    } else {
      // Add new
      const { data: inserted, error } = await supabase
        .from("properties")
        .insert(payload)
        .select()
        .single();
        
      if (error) console.error("Insert error:", error);
      return inserted as Property;
    }
  });

export const deleteProperty = createServerFn({ method: "POST" })
  .handler(async (ctx: { data: { id: string } }) => {
    const { id } = ctx.data;
    const { error } = await supabase.from("properties").delete().eq("id", id);
    if (error) {
      console.error("Delete error:", error);
      return { success: false };
    }
    return { success: true };
  });
