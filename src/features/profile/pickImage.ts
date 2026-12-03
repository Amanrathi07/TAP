import * as ImagePicker from "expo-image-picker";
import { uploadImage } from "@/lib/api";

/** Opens the photo library, uploads the chosen image and returns its hosted URL (or null if cancelled). */
export async function pickAndUploadImage(aspect: [number, number] = [4, 5]): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect,
    quality: 0.8,
  });
  if (result.canceled || !result.assets[0]) return null;
  const asset = result.assets[0];
  return uploadImage(asset.uri, asset.mimeType ?? "image/jpeg");
}
