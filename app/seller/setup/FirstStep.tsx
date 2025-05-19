'use client'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { Image as ImageIcon, Camera } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { UploadButton } from '@/utils/uploadthing'

export default function FirstStep() {
    const [brandName, setBrandName] = useState('')
    const [profileUrl, setProfileUrl] = useState('')
    const [coverUrl, setCoverUrl] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [coverPreview, setCoverPreview] = useState<string | null>(null)
    const [profilePreview, setProfilePreview] = useState<string | null>(null)
    const router = useRouter()

    // Handler for local preview before upload
    const handleCoverFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setCoverPreview(URL.createObjectURL(file));
        }
    }
    const handleProfileFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setProfilePreview(URL.createObjectURL(file));
        }
    }

    const handleNext = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        try {
            if (!brandName) {
                setError('Brand name is required.')
                setLoading(false)
                return
            }
            if (!profileUrl || !coverUrl) {
                setError('Both profile and cover photos are required.')
                setLoading(false)
                return
            }
            // 2. Call server action to update user and create brand
            const resp = await fetch('/api/seller/setup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    brandName,
                    profileUrl,
                    coverUrl,
                }),
            })
            const contentType = resp.headers.get('content-type')
            if (!resp.ok) {
                let errorMsg = 'Failed to save brand info'
                if (contentType && contentType.includes('application/json')) {
                    const data = await resp.json()
                    errorMsg = data.error || errorMsg
                } else {
                    errorMsg = 'Unexpected server error'
                }
                throw new Error(errorMsg)
            }
            router.push('/seller/dashboard')
        } catch (err: any) {
            setError(err.message || 'Something went wrong')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <form
                className="max-w-lg w-full p-8 bg-white rounded-xl shadow-lg space-y-10"
                onSubmit={handleNext}
            >
                <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-bold text-lg shadow">
                        1
                    </span>
                    <h2 className="text-2xl font-semibold tracking-tight">Enter Your Brand Details</h2>
                </div>
                {/* Cover + Profile Section */}
                <div className="relative mb-10">
                    {/* Cover Photo */}
                    <div
                        className={cn(
                            "w-full h-44 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center transition border relative",
                            coverUrl || coverPreview ? "border-gray-300" : "border-dashed border-gray-300"
                        )}
                    >
                        {!(coverUrl || coverPreview) && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-gray-200/80 group cursor-pointer">
                                <label htmlFor="cover-upload" className="flex flex-col items-center cursor-pointer">
                                    <ImageIcon className="w-10 h-10 text-gray-400 mb-2 group-hover:text-primary transition" />
                                    <input
                                        id="cover-upload"
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleCoverFile}
                                    />
                                    <UploadButton
                                        endpoint="imageUploader"
                                        appearance={{
                                            button: "bg-primary text-white rounded px-4 py-2 text-sm font-medium hover:bg-primary/90 transition border-none shadow-none mt-2",
                                            container: "flex flex-col items-center gap-2"
                                        }}
                                        onClientUploadComplete={res => {
                                            if (res && res[0]?.url) {
                                                setCoverUrl(res[0].url);
                                                setCoverPreview(null);
                                            }
                                        }}
                                        onUploadError={error => setError('Failed to upload cover photo. ' + error.message)}
                                    />
                                    <span className="text-gray-400 text-sm mt-2">Upload cover photo</span>
                                </label>
                            </div>
                        )}
                        {(coverPreview && !coverUrl) && (
                            <img src={coverPreview} alt="Cover Preview" className="absolute top-0 left-0 w-full h-full object-cover rounded-lg" />
                        )}
                        {coverUrl && (
                            <img src={coverUrl} alt="Cover Preview" className="absolute top-0 left-0 w-full h-full object-cover rounded-lg" />
                        )}
                    </div>
                    {/* Profile Photo - circular, overlapping */}
                    <div className="absolute left-8 -bottom-14">
                        <div className="relative group flex flex-col items-center">
                            <div className="w-28 h-28 rounded-lg border-4 border-white bg-gray-200 flex items-center justify-center overflow-hidden shadow-lg group cursor-pointer">
                                {!(profileUrl || profilePreview) ? (
                                    <label htmlFor="profile-upload" className="flex flex-col items-center cursor-pointer z-10">
                                        {/* <Camera className="w-8 h-8 text-gray-400 group-hover:text-primary transition" /> */}
                                        <input
                                            id="profile-upload"
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handleProfileFile}
                                        />
                                        <UploadButton
                                            endpoint="imageUploader"
                                            appearance={{
                                                button: "bg-primary text-white rounded-full px-2 py-0.5 text-xs font-medium hover:bg-primary/90 transition border-none shadow-none mt-2",
                                                container: "flex flex-col items-center gap-2"
                                            }}
                                            onClientUploadComplete={res => {
                                                if (res && res[0]?.url) {
                                                    setProfileUrl(res[0].url);
                                                    setProfilePreview(null);
                                                }
                                            }}
                                            onUploadError={error => setError('Failed to upload profile photo. ' + error.message)}
                                        />
                                        {/* <span className="text-xs text-gray-400 mt-1">Upload profile photo</span> */}
                                    </label>
                                ) : profilePreview && !profileUrl ? (
                                    <img src={profilePreview} alt="Profile Preview" className="w-full h-full object-cover rounded-full" />
                                ) : (
                                    <img src={profileUrl} alt="Profile Preview" className="w-full h-full object-cover rounded-full" />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="h-12" />
                <div className="space-y-2">
                    <Label htmlFor="brandName" className="font-medium">Brand Name</Label>
                    <Input
                        id="brandName"
                        type="text"
                        value={brandName}
                        onChange={e => setBrandName(e.target.value)}
                        required
                        placeholder="Enter your brand name"
                        className="bg-gray-50"
                    />
                    {error && <div className="text-red-500 text-sm">{error}</div>}
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? 'Saving...' : 'Next'}
                    </Button>
                </div>
            </form>
        </div>
    )
}