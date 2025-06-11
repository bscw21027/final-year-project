"use client";
import { useState, useMemo } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { UploadButton } from "@/utils/uploadthing";

type Category = {
  id: string;
  name: string;
};

interface AddProductDialogProps {
  categories: Category[];
  brandName: string;
  type: string;
  onProductAdded?: () => void;
}

export default function AddProductDialog({ categories, brandName, type, onProductAdded }: AddProductDialogProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    categoryId: "",
    type: "",
    size: "",
    color: "",
    price: "",
    discountPrice: "",
    tags: "",
    description: "",
    features: "",
    images: [] as string[],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [featuresList, setFeaturesList] = useState<string[]>([""]);
  const maxFeatures = 4;
  const maxImages = 5;

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    if (form.discountPrice && parseFloat(form.discountPrice) >= parseFloat(form.price)) {
      setError("Discount price must be lower than the regular price.");
      setLoading(false);
      return;
    }
    try {
      if (!form.name.trim() || !form.categoryId || !form.price || !form.images || form.images.length === 0) {
        setError("Name, Category, Price, and at least one image are required.");
        setLoading(false);
        return;
      }
      const res = await fetch("/api/seller/add-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          brand: brandName,
          images: form.images,
          size: form.size.split(/,\s*/).map((s) => s.trim()).filter(Boolean),
          color: form.color.split(/,\s*/).map((c) => c.trim()).filter(Boolean),
          tags: form.tags.split(/,\s*/).map((t) => t.trim()).filter(Boolean),
          features: featuresList.map(f => f.trim()).filter(Boolean),
          price: parseFloat(form.price),
          discountPrice: form.discountPrice ? parseFloat(form.discountPrice) : null,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      onProductAdded && onProductAdded();
      setOpen(false);
      setForm({
        name: "",
        categoryId: "",
        type: "",
        size: "",
        color: "",
        price: "",
        discountPrice: "",
        tags: "",
        description: "",
        features: "",
        images: [],
      });
      setFeaturesList(['']);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to add product");
      }
    } finally {
      setLoading(false);
    }
  };

  const sizeOptions = useMemo(() => {
    const cat = categories.find(c => c.id === form.categoryId)?.name.toLowerCase();
    if (!cat) return [];
    if (cat.includes("cloth")) {
      return ["XS", "S", "M", "L", "XL", "XXL"];
    }
    if (cat.includes("shoe")) {
      return ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47", "48"];
    }
    if (cat.includes("pant")) {
      return ["28", "30", "32", "34", "36", "38", "40", "42"];
    }
    return [];
  }, [form.categoryId, categories]);

  const colorOptions = useMemo(() => {
    const cat = categories.find(c => c.id === form.categoryId)?.name.toLowerCase();
    if (!cat) return [];
    if (cat.includes("cloth") || cat.includes("shoe")) {
      return [
        "Black", "White", "Red", "Blue", "Green", "Yellow", "Brown", "Grey", "Pink", "Purple", "Orange", "Beige", "Navy", "Maroon"
      ];
    }
    return [];
  }, [form.categoryId, categories]);

  const tagOptions = ["New Arrivals", "Trending", "Popular", "Sale"];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {type === 'a' ? (
          <button
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow transition"
              type="button"
            >
              {/* Plus icon from react-icons */}
              <span className="text-base">
            <svg className="hidden" /> {/* fallback for SSR */}
            {require('react').createElement(require('react-icons/md').MdAdd)}
              </span>
              Add
            </button>
        ) : (
          <Button variant="default" className="flex items-center gap-2">
        <span className="text-base">
            <svg className="hidden" /> {/* fallback for SSR */}
            {require('react').createElement(require('react-icons/md').MdAdd)}
              </span>
              Add Product
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-full ">
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-bold mb-2 flex items-center gap-2 text-primary">
            <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 8v8M8 12h8"/></svg>
            Add Product
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            <div className="space-y-4">
              <div>
                <Label>Brand</Label>
                <Input value={brandName} readOnly className="bg-gray-100 dark:bg-gray-800 cursor-not-allowed" />
              </div>
              <div>
                <Label>Name</Label>
                <Input name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div>
                <Label>Category</Label>
                <div className="relative">
                  <select
                    name="categoryId"
                    value={form.categoryId}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm appearance-none pr-10 font-medium hover:border-blue-400 hover:shadow-md"
                  >
                    <option value="" className="text-gray-400">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id} className="text-gray-900 dark:text-gray-100 font-semibold hover:bg-blue-50 dark:hover:bg-blue-800">{cat.name}</option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 dark:text-blue-500">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </div>
              </div>
              <div>
                <Label>Type</Label>
                <Input placeholder="e.g. Polo, Bats, Football" name="type" value={form.type} onChange={handleChange} required />
              </div>
              <div>
                <Label>Sizes {sizeOptions.length > 0 ? <span className="text-xs text-gray-400">(select one or more)</span> : <span className="text-xs text-gray-400">(comma separated)</span>}</Label>
                {sizeOptions.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {sizeOptions.map(option => (
                      <label key={option} className="inline-flex items-center gap-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded cursor-pointer">
                        <input
                          type="checkbox"
                          value={option}
                          checked={form.size.split(",").map(s => s.trim()).includes(option)}
                          onChange={e => {
                            const sizes = form.size.split(",").map(s => s.trim()).filter(Boolean);
                            if (e.target.checked) {
                              setForm(prev => ({ ...prev, size: [...sizes, option].join(",") }));
                            } else {
                              setForm(prev => ({ ...prev, size: sizes.filter(s => s !== option).join(",") }));
                            }
                          }}
                          className="accent-blue-600"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                ) : (
                  <Input name="size" value={form.size} onChange={handleChange} placeholder="e.g. S, M, L or 40, 41, 42" />
                )}
              </div>
              <div>
                <Label>Colors {colorOptions.length > 0 ? <span className="text-xs text-gray-400">(select one or more)</span> : <span className="text-xs text-gray-400">(comma separated)</span>}</Label>
                {colorOptions.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.map(option => (
                      <label key={option} className="inline-flex items-center gap-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded cursor-pointer">
                        <input
                          type="checkbox"
                          value={option}
                          checked={form.color.split(",").map(c => c.trim()).includes(option)}
                          onChange={e => {
                            const colors = form.color.split(",").map(c => c.trim()).filter(Boolean);
                            if (e.target.checked) {
                              setForm(prev => ({ ...prev, color: [...colors, option].join(",") }));
                            } else {
                              setForm(prev => ({ ...prev, color: colors.filter(c => c !== option).join(",") }));
                            }
                          }}
                          className="accent-blue-600"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                ) : (
                  <Input name="color" value={form.color} onChange={handleChange} placeholder="e.g. Black, White, Red" />
                )}
              </div>
              <div>
                <Label>Tags <span className="text-xs text-gray-400">(select one or more)</span></Label>
                <div className="flex gap-2 flex-nowrap overflow-x-auto pb-1">
                  {tagOptions.map(option => (
                    <label key={option} className="inline-flex items-center gap-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded cursor-pointer whitespace-nowrap">
                      <input
                        type="checkbox"
                        value={option}
                        checked={form.tags.split(",").map(t => t.trim()).includes(option)}
                        onChange={e => {
                          let tags = form.tags.split(",").map(t => t.trim()).filter(Boolean);
                          if (e.target.checked) {
                            tags = [...tags, option];
                          } else {
                            tags = tags.filter(t => t !== option);
                          }
                          setForm(prev => ({ ...prev, tags: tags.join(", ") }));
                        }}
                        className="accent-blue-600"
                      />
                      {option}
                    </label>
                  ))}
                </div>
                <Input name="tags" value={form.tags} onChange={e => {
                  let val = e.target.value.replace(/,([^ ])/g, ', $1');
                  setForm(prev => ({ ...prev, tags: val }));
                }} placeholder="Other tags (comma separated)" className="mt-2" />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label>Price</Label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-gray-500 text-sm select-none">Rs.</span>
                  <Input
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <Label>Discount Price</Label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-gray-500 text-sm select-none">Rs.</span>
                  <Input
                    name="discountPrice"
                    value={form.discountPrice}
                    onChange={handleChange}
                    type="number"
                    min="0"
                    step="0.01"
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <Label>Description</Label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  required
                  className="w-full border rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm"
                  placeholder="Enter a detailed product description..."
                ></textarea>
              </div>
              <div>
                <Label>Features <span className="text-xs text-gray-400">(add one per line, max 4)</span></Label>
                <div className="flex flex-col gap-2">
                  {featuresList.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Input
                        type="text"
                        value={feature}
                        onChange={e => {
                          const updated = [...featuresList];
                          updated[idx] = e.target.value;
                          setFeaturesList(updated);
                          setForm(prev => ({ ...prev, features: updated.join('\n') }));
                        }}
                        placeholder={`Feature ${idx + 1}`}
                        className="flex-1"
                        maxLength={100}
                      />
                      {idx === featuresList.length - 1 && featuresList.length < maxFeatures && (
                        <button
                          type="button"
                          className="ml-1 px-2 py-1 rounded bg-blue-100 text-blue-600 hover:bg-blue-200 text-lg font-bold flex items-center justify-center"
                          aria-label="Add feature line"
                          onClick={() => setFeaturesList(list => list.length < maxFeatures ? [...list, ''] : list)}
                          disabled={featuresList.length >= maxFeatures}
                        >
                          +
                        </button>
                      )}
                      {featuresList.length > 1 && (
                        <button
                          type="button"
                          className="ml-1 px-2 py-1 rounded bg-red-100 text-red-600 hover:bg-red-200 text-lg font-bold flex items-center justify-center"
                          aria-label="Remove feature line"
                          onClick={() => {
                            const updated = featuresList.filter((_, i) => i !== idx);
                            setFeaturesList(updated);
                            setForm(prev => ({ ...prev, features: updated.join('\n') }));
                          }}
                        >
                          &minus;
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Label>Product Images <span className="text-red-500">*</span></Label>
                <div className="relative flex flex-col gap-2">
                  <UploadButton
                    endpoint="imageUploader"
                    onClientUploadComplete={res => {
                      if (res && Array.isArray(res)) {
                        setForm(prev => ({ ...prev, images: [...prev.images, ...res.map(r => r.url)] }));
                        setError("");
                      }
                      setLoading(false);
                    }}
                    onUploadError={err => {
                      setError("Image upload failed: " + (err?.message || err?.toString() || "Unknown error"));
                      setLoading(false);
                    }}
                    onUploadBegin={() => setLoading(true)}
                    appearance={{
                      button: "bg-blue-600 text-white rounded px-4 py-2 font-semibold hover:bg-blue-700",
                      container: "flex flex-col gap-2",
                      allowedContent: "text-xs text-gray-500 mt-1"
                    }}
                  />
                  {form.images && form.images.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-1">
                      {form.images.map((url, idx) => (
                        <span key={idx} className="inline-flex items-center relative">
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded flex items-center pr-2">
                            Image {idx + 1}
                            <button
                              type="button"
                              aria-label="Remove image"
                              className="ml-2 text-sm"
                              onClick={() => setForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }))}
                            >
                              ×
                            </button>
                          </span>
                        </span>
                      ))}
                    </div>
                  )}
                  {form.images && form.images.length >= maxImages && (
                    <div className="text-xs text-gray-500 mt-1">Maximum {maxImages} images allowed.</div>
                  )}
                </div>
              </div>
            </div>
          </div>
          {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
          <div className="flex gap-2 justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={loading} className="flex items-center gap-2">
              {loading && (
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                </svg>
              )}
              {loading ? "Adding..." : "Add Product"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
