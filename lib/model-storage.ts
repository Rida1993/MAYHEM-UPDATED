import { createClient } from "@supabase/supabase-js"

export class ModelStorageError extends Error {}

export async function uploadModel(handle: string, bytes: Buffer) {
  const url = process.env.SUPABASE_URL?.trim()
  const key = process.env.SUPABASE_SECRET_KEY?.trim() || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  if (!url || !key) {
    throw new ModelStorageError("Set SUPABASE_URL and SUPABASE_SECRET_KEY on the server before uploading a GLB.")
  }

  const { storage } = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
  const bucket = "3dmodels"
  const info = await storage.getBucket(bucket)
  if (info.error || !info.data?.public) {
    throw new ModelStorageError("Check the Supabase key and make sure the 3dmodels bucket exists and is public.")
  }

  const models = storage.from(bucket)
  const path = handle + "/" + crypto.randomUUID() + ".glb"
  const { error } = await models.upload(path, bytes, {
    contentType: "model/gltf-binary", cacheControl: "31536000", upsert: false,
  })
  if (error) {
    throw new ModelStorageError("Supabase rejected the GLB upload. Check the bucket permissions, file size and allowed file types.")
  }
  return {
    url: models.getPublicUrl(path).data.publicUrl,
    async discard() {
      try {
        const result = await models.remove([path])
        if (result.error) throw result.error
      } catch {
        console.warn("Could not clean up unused GLB", path)
      }
    },
  }
}
