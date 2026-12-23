"use client";

import { useState, type ChangeEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { saveGuitar } from "../actions";

type Guitar = {
  id?: string;
  brand?: string;
  name?: string;
  slug?: string;
  type?: string;
  price?: number;
  year?: string;
  condition?: string;
  status?: string;
  description?: string;
  details?: string[];
  image_urls?: string[];
};

export default function GuitarForm({ guitar }: { guitar?: Guitar }) {
  const [imageUrls, setImageUrls] = useState(guitar?.image_urls?.join("\n") || "");
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  async function uploadImages(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setUploadMessage("");
    try {
      const supabase = createClient();
      const uploadedUrls: string[] = [];
      for (const file of files) {
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
          throw new Error("Formats acceptés : JPG, PNG et WebP.");
        }
        if (file.size > 10 * 1024 * 1024) {
          throw new Error("Chaque image doit faire 10 Mo maximum.");
        }
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const path = `${crypto.randomUUID()}-${safeName}`;
        const { error } = await supabase.storage.from("guitar-photos").upload(path, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });
        if (error) throw error;
        uploadedUrls.push(supabase.storage.from("guitar-photos").getPublicUrl(path).data.publicUrl);
      }
      setImageUrls((current) => [current.trim(), ...uploadedUrls].filter(Boolean).join("\n"));
      setUploadMessage(`${uploadedUrls.length} photo(s) ajoutée(s). Pensez à enregistrer l'instrument.`);
    } catch (error) {
      setUploadMessage(error instanceof Error ? error.message : "L'envoi des photos a échoué.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return <form action={saveGuitar} className="mt-8 grid gap-6 bg-[#f8f7f3] p-6 sm:grid-cols-2 sm:p-9">
    {guitar?.id && <input type="hidden" name="id" value={guitar.id}/>}
    <label className="text-xs uppercase tracking-widest">Marque *<input required name="brand" defaultValue={guitar?.brand} placeholder="Fender, Gibson, Martin…" className="admin-input"/></label>
    <label className="text-xs uppercase tracking-widest">Nom du modèle *<input required name="name" defaultValue={guitar?.name} placeholder="Stratocaster Custom Shop…" className="admin-input"/></label>
    <label className="text-xs uppercase tracking-widest">Slug URL *<input required name="slug" defaultValue={guitar?.slug} placeholder="fender-stratocaster-1963" className="admin-input"/></label>
    <label className="text-xs uppercase tracking-widest">Type<select name="type" defaultValue={guitar?.type || "Électrique"} className="admin-input"><option>Électrique</option><option>Acoustique</option><option>Classique</option><option>Basse</option><option>Autre</option></select></label>
    <label className="text-xs uppercase tracking-widest">Prix (€) *<input required min="0" step="0.01" type="number" name="price" defaultValue={guitar?.price ?? ""} className="admin-input"/></label>
    <label className="text-xs uppercase tracking-widest">Année<input name="year" defaultValue={guitar?.year} placeholder="2022" className="admin-input"/></label>
    <label className="text-xs uppercase tracking-widest">État<input name="condition" defaultValue={guitar?.condition} placeholder="Excellent état" className="admin-input"/></label>
    <label className="text-xs uppercase tracking-widest">Disponibilité<select name="status" defaultValue={guitar?.status || "Disponible"} className="admin-input"><option>Disponible</option><option>Réservée</option><option>Vendue</option></select></label>
    <label className="text-xs uppercase tracking-widest sm:col-span-2">Description<textarea name="description" rows={4} defaultValue={guitar?.description} className="admin-input"/></label>
    <label className="text-xs uppercase tracking-widest sm:col-span-2">Caractéristiques <span className="normal-case tracking-normal text-[var(--muted)]">(une par ligne)</span><textarea name="details" rows={4} defaultValue={guitar?.details?.join("\n")} placeholder={"Corps acajou\nTable érable\nÉtui rigide inclus"} className="admin-input"/></label>
    <div className="sm:col-span-2">
      <label className="block text-xs uppercase tracking-widest">Photos de l'instrument</label>
      <p className="mt-2 text-xs normal-case tracking-normal text-[var(--muted)]">Importez directement des photos JPG, PNG ou WebP (10 Mo maximum par image), ou collez des URL HTTPS ci-dessous.</p>
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={uploading} onChange={uploadImages} className="mt-4 block w-full text-sm file:mr-4 file:border-0 file:bg-[#eae7df] file:px-4 file:py-3 file:text-xs file:uppercase file:tracking-wider disabled:opacity-50"/>
      {uploadMessage && <p role="status" className="mt-3 text-xs text-[var(--muted)]">{uploadMessage}</p>}
      <label className="mt-5 block text-xs uppercase tracking-widest">URLs des photos <span className="normal-case tracking-normal text-[var(--muted)]">(une par ligne, première image = couverture)</span><textarea name="image_urls" rows={5} value={imageUrls} onChange={(event) => setImageUrls(event.target.value)} placeholder="https://…" className="admin-input"/></label>
      <p className="mt-2 text-xs text-[var(--muted)]">{imageUrls.split("\n").filter((url) => url.trim()).length} photo(s) renseignée(s).</p>
    </div>
    <div className="sm:col-span-2"><button disabled={uploading} className="button disabled:cursor-not-allowed disabled:opacity-50">{uploading ? "Envoi des photos…" : "Enregistrer l'instrument"}</button></div>
  </form>;
}
