import {
  generateUploadButton,
  generateUploadDropzone,
} from "@uploadthing/react";
import type { OurFileRouter } from "@/app/api/uploadthing/core";

export const UploadButton = generateUploadButton<OurFileRouter>();
export const UploadDropzone = generateUploadDropzone<OurFileRouter>();

export async function uploadFiles(
  files: File[],
  endpoint: string
): Promise<{ url: string }[]> {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));
  formData.append("ut-params", JSON.stringify({ endpoint }));

  const res = await fetch("/api/uploadthing", {
    method: "POST",
    body: formData,
  });

  // Debug: log status and response text if not ok
  if (!res.ok) {
    const text = await res.text();
    console.error("UploadThing error:", res.status, text);
    throw new Error(text || "Upload failed");
  }
  return await res.json(); // Should be [{ url: string }]
}
