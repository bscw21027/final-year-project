"use client";
import { useState, useRef } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { UploadButton } from "@/utils/uploadthing";
import { useRouter } from 'next/navigation';

interface EditBrandDialogProps {
  brandId: string;
  brandName: string;
  profilePicUrl: string;
  coverPhotoUrl: string;
  onBrandUpdated?: () => void;
  clerkUserId?: string; // add this prop
}

export default function EditBrandDialog({ brandId, brandName, profilePicUrl, coverPhotoUrl, onBrandUpdated, clerkUserId }: EditBrandDialogProps) {
  const [form, setForm] = useState({
    brandId,
    brandName,
    profilePicUrl,
    coverPhotoUrl,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updatingProfilePic, setUpdatingProfilePic] = useState(false);
  const [updatingCoverPhoto, setUpdatingCoverPhoto] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const profileUploadBtnRef = useRef<HTMLDivElement>(null);
  const coverUploadBtnRef = useRef<HTMLDivElement>(null);
  const dialogCloseRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/seller/update-brand", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, clerkUserId }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Failed to update brand");
      }
      onBrandUpdated && onBrandUpdated();
      // Update local form state with new brand name
      setForm((prev) => ({
        ...prev,
        brandName: form.brandName,
      }));
      // Close dialog after save
      dialogCloseRef.current?.click();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to update brand");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!brandId || !clerkUserId) return;
    if (!window.confirm('Are you sure you want to delete this brand? This action cannot be undone.')) return;
    setDeleting(true);
    try {
      const res = await fetch('/api/seller/delete-brand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brandId, clerkUserId }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Failed to delete brand');
      }
      router.push('/');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete brand');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-300 hover:bg-gray-400 text-primary text-xs font-semibold shadow transition"
              type="button"
            >
              {/* Plus icon from react-icons */}
              <span className="text-base">
            <svg className="hidden" /> {/* fallback for SSR */}
            {require('react').createElement(require('react-icons/md').MdEdit)}
              </span>
              Edit
            </button>
      </DialogTrigger>
      <DialogContent className="max-w-lg w-full p-0 overflow-hidden rounded-2xl shadow-2xl bg-white dark:bg-gray-900">
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <h2 className="text-2xl font-bold mb-4 text-center text-blue-700 dark:text-blue-200">Edit Brand</h2>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-200">Brand Name</Label>
              <Input
                name="brandName"
                value={form.brandName}
                onChange={handleChange}
                required
                className="rounded-lg border-gray-300 dark:border-gray-700 focus:ring-blue-500 focus:border-blue-500 text-base px-4 py-2"
                placeholder="Enter your brand name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-200">Profile Picture</Label>
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 group relative flex flex-col items-center">
                  {form.profilePicUrl ? (
                    <img src={form.profilePicUrl} alt="Profile" className="w-16 h-16 rounded-full border-2 border-blue-400 object-cover shadow mb-2" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-400 shadow mb-2">No Image</div>
                  )}
                  <div ref={profileUploadBtnRef}>
                    <UploadButton
                      endpoint="imageUploader"
                      appearance={{
                        button: "hidden",
                        container: "hidden"
                      }}
                      onUploadBegin={() => setUpdatingProfilePic(true)}
                      onClientUploadComplete={(res) => {
                        setUpdatingProfilePic(false);
                        if (res && res[0]?.url) {
                          setForm((prev) => ({ ...prev, profilePicUrl: res[0].url }));
                        } else {
                          setError("Upload failed: No URL returned from server.");
                        }
                      }}
                      onUploadError={(err) => {
                        setUpdatingProfilePic(false);
                        setError(err.message || "Failed to upload profile picture.");
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    className="mt-1 px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded text-xs font-medium border border-blue-200 shadow disabled:opacity-60 disabled:cursor-not-allowed"
                    onClick={() => {
                      const btn = profileUploadBtnRef.current?.querySelector('input[type="file"]') as HTMLInputElement | null;
                      btn?.click();
                    }}
                    disabled={updatingProfilePic}
                  >
                    {updatingProfilePic ? (
                      <span className="flex items-center gap-1"><svg className="animate-spin h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg> Updating...</span>
                    ) : (
                      'Change'
                    )}
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-200">Cover Photo</Label>
              <div className="flex flex-col gap-2 items-center">
                <div className="w-full h-32 rounded-lg border-2 border-blue-400 bg-gray-100 dark:bg-gray-800 flex items-center justify-center relative overflow-hidden mb-2" >
                  {form.coverPhotoUrl ? (
                    <img src={form.coverPhotoUrl} alt="Cover" className="w-full h-32 object-cover" />
                  ) : (
                    <span className="text-gray-400">No Image</span>
                  )}
                  <div ref={coverUploadBtnRef}>
                    <UploadButton
                      endpoint="imageUploader"
                      appearance={{
                        button: "hidden",
                        container: "hidden"
                      }}
                      onUploadBegin={() => setUpdatingCoverPhoto(true)}
                      onClientUploadComplete={(res) => {
                        setUpdatingCoverPhoto(false);
                        if (res && res[0]?.url) {
                          setForm((prev) => ({ ...prev, coverPhotoUrl: res[0].url }));
                        } else {
                          setError("Upload failed: No URL returned from server.");
                        }
                      }}
                      onUploadError={(err) => {
                        setUpdatingCoverPhoto(false);
                        setError(err.message || "Failed to upload cover photo.");
                      }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  className="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded text-xs font-medium border border-blue-200 shadow disabled:opacity-60 disabled:cursor-not-allowed"
                  onClick={() => {
                    const btn = coverUploadBtnRef.current?.querySelector('input[type="file"]') as HTMLInputElement | null;
                    btn?.click();
                  }}
                  disabled={updatingCoverPhoto}
                >
                  {updatingCoverPhoto ? (
                    <span className="flex items-center gap-1"><svg className="animate-spin h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg> Updating...</span>
                  ) : (
                    'Change'
                  )}
                </button>
              </div>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm text-center mt-2">{error}</p>}
          <div className="flex justify-between gap-3 mt-6">
            <Button type="button" variant="destructive" className="rounded-lg px-5 py-2" onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Deleting...' : 'Delete Brand'}
            </Button>
            <div className="flex gap-3">
            <DialogClose asChild>
              <Button ref={dialogCloseRef} variant="outline" className="rounded-lg px-5 py-2">Cancel</Button>
            </DialogClose>
            <Button type="submit" variant="default" className="rounded-lg px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow" disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
