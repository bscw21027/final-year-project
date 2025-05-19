// ...existing code or imports...
// This is a placeholder. Replace with your actual UploadThing upload logic.
export async function uploadFiles(files: File[], endpoint: string): Promise<{ url: string }[]> {
    const formData = new FormData();
    files.forEach(file => formData.append("files", file));
    formData.append("endpoint", endpoint); // <-- Correct key for UploadThing

    const res = await fetch("/api/uploadthing", {
        method: "POST",
        body: formData,
    });

    // if (!res.ok) throw new Error("Upload failed due to server error");
    // Debug: log status and response text if not ok
    if (!res.ok) {
        const text = await res.text();
        console.error("UploadThing error:", res.status, text);
        throw new Error(text || "Upload failed");
    }
    return await res.json();
}
