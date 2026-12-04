import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, ImagePlus, RefreshCw, X, ExternalLink } from "lucide-react";
import { AdminLayout, PageHeader } from "@/components/admin/AdminLayout.jsx";
import { adsApi } from "@/lib/api-client.js";
import { publicationDate, safeUrl } from "@/lib/news-format";
import { Button, Input, Label, Select, Switch, Badge } from "@/components/admin/ui.jsx";

const SLOTS = [
  { value: "BANNER_TOP", label: "হেডার ব্যানার", ratio: "4 / 1", size: "১২০০ × ৩০০" },
  { value: "HOME_IN_FEED", label: "প্রথম পাঁচটি খবরের পরে", ratio: "3 / 2", size: "১২০০ × ৮০০" },
  { value: "SIDEBAR", label: "সাইডবার", ratio: "1 / 1", size: "৬০০ × ৬০০" },
  { value: "HOME_BOTTOM", label: "প্রচ্ছদের নিচে", ratio: "3 / 2", size: "১২০০ × ৮০০" },
  { value: "IN_ARTICLE", label: "সংবাদের ভেতর", ratio: "4 / 1", size: "১২০০ × ৩০০" },
];

export default function AdsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("ALL");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");
  const [slot, setSlot] = useState("BANNER_TOP");
  const [targetUrl, setTargetUrl] = useState("");
  const [startDate, setStartDate] = useState(() => publicationDate(new Date()));
  const [endDate, setEndDate] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [saving, setSaving] = useState(false);
  const selectedSlot = SLOTS.find((placement) => placement.value === slot);
  const scheduledToday = publicationDate(new Date());

  const load = () => {
    setLoading(true);
    setError(null);
    adsApi
      .adminList(filter === "ALL" ? undefined : filter)
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch((e) => setError(e.message || "বিজ্ঞাপন লোড ব্যর্থ"))
      .finally(() => setLoading(false));
  };

  useEffect(load, [filter]);

  useEffect(() => {
    if (imagePreview.startsWith("blob:")) {
      return () => URL.revokeObjectURL(imagePreview);
    }
  }, [imagePreview]);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setSlot("BANNER_TOP");
    setTargetUrl("");
    setStartDate(publicationDate(new Date()));
    setEndDate("");
    setIsActive(true);
    setImageFile(null);
    setImagePreview("");
    setShowForm(false);
  };

  const startEdit = (ad) => {
    setEditingId(ad.id);
    setTitle(ad.title || "");
    setSlot(ad.slot || "BANNER_TOP");
    setTargetUrl(ad.target_url || "");
    setStartDate(ad.start_date || publicationDate(new Date()));
    setEndDate(ad.end_date || "");
    setIsActive(Boolean(ad.is_active));
    setImageFile(null);
    setImagePreview(ad.image_url || "");
    setShowForm(true);
  };

  const handleImageChange = (file) => {
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!safeUrl(targetUrl.trim())) {
      setError("বিজ্ঞাপনের জন্য একটি বৈধ HTTP বা HTTPS লিংক দিন।");
      return;
    }
    if (!startDate || !endDate || endDate < startDate) {
      setError("সঠিক শুরুর ও শেষের তারিখ দিন।");
      return;
    }
    if (!editingId && !imageFile) {
      setError("বিজ্ঞাপনের ছবি আপলোড করা আবশ্যক");
      return;
    }

    setSaving(true);
    setError(null);

    const fields = {
      title: title.trim(),
      slot,
      target_url: targetUrl.trim(),
      start_date: startDate,
      end_date: endDate,
      is_active: isActive,
    };

    try {
      if (imageFile) {
        const form = new FormData();
        for (const [key, value] of Object.entries(fields)) {
          form.append(key, String(value));
        }
        form.append("image", imageFile);

        if (editingId) {
          await adsApi.updateWithImage(editingId, form);
        } else {
          await adsApi.createWithImage(form);
        }
      } else {
        await adsApi.update(editingId, fields);
      }

      resetForm();
      load();
    } catch (err) {
      setError(err.message || "বিজ্ঞাপন সংরক্ষণ ব্যর্থ হয়েছে");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("আপনি কি নিশ্চিতভাবে এই বিজ্ঞাপনটি মুছে ফেলতে চান?")) return;
    try {
      await adsApi.remove(id);
      setItems((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      alert(err.message || "মুছে ফেলা ব্যর্থ হয়েছে");
    }
  };

  const handleToggle = async (ad) => {
    try {
      const updated = await adsApi.update(ad.id, { is_active: !ad.is_active });
      setItems((prev) => prev.map((a) => (a.id === ad.id ? { ...a, is_active: updated.is_active } : a)));
    } catch (err) {
      alert(err.message || "স্ট্যাটাস পরিবর্তন ব্যর্থ হয়েছে");
    }
  };

  return (
    <AdminLayout>
      <PageHeader
        title="বিজ্ঞাপন ব্যবস্থাপনা"
        description="বিজ্ঞাপনের ছবি, অবস্থান ও প্রকাশের সময় ঠিক করুন"
      >
        <Button variant="outline" size="sm" onClick={load} disabled={loading}>
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          রিফ্রেশ
        </Button>
        {!showForm && (
          <Button variant="default" size="sm" onClick={() => {
            setStartDate(publicationDate(new Date()));
            setShowForm(true);
          }}>
            <Plus className="w-4 h-4" />
            নতুন বিজ্ঞাপন
          </Button>
        )}
      </PageHeader>

      {error && (
        <div className="mb-4 p-3 rounded border border-red-200 bg-red-50 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* New / Edit Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 bg-white border border-neutral-200 rounded-lg p-6 shadow-sm space-y-4 max-w-2xl">
          <div className="flex items-center justify-between border-b pb-3">
            <h2 className="font-bold text-neutral-900 text-sm">
              {editingId ? "বিজ্ঞাপন সম্পাদনা" : "নতুন বিজ্ঞাপন যোগ"}
            </h2>
            <button
              type="button"
              onClick={resetForm}
              aria-label="ফর্ম বন্ধ করুন"
              className="p-1 text-neutral-400 hover:text-neutral-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div>
            <Label htmlFor="title">শিরোনাম (ঐচ্ছিক)</Label>
            <Input
              id="title"
              maxLength={200}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="যেমন: গ্রামীণফোন ক্যাম্পেইন"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="slot">বিজ্ঞাপনের অবস্থান *</Label>
              <Select id="slot" value={slot} onChange={setSlot} options={SLOTS} />
            </div>
            <div>
              <Label htmlFor="target_url">গন্তব্য লিংক *</Label>
              <Input
                id="target_url"
                type="url"
                required
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="start_date">শুরুর তারিখ *</Label>
              <Input id="start_date" type="date" required value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="end_date">শেষের তারিখ *</Label>
              <Input id="end_date" type="date" required min={startDate} value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
          </div>

          <div>
            <Label htmlFor="ad_image">বিজ্ঞাপনের ছবি *</Label>
            {selectedSlot && (
              <p id="ad-image-guide" className="mb-2 text-xs text-neutral-600">
                প্রস্তাবিত মাপ {selectedSlot.size} পিক্সেল
              </p>
            )}
            {imagePreview ? (
              <div className="relative max-w-sm rounded-md border border-neutral-200 bg-neutral-50 p-2">
                <div style={{ aspectRatio: selectedSlot?.ratio }} className="grid place-items-center overflow-hidden">
                  <img src={imagePreview} alt="বিজ্ঞাপনের পূর্বরূপ" className="h-full w-full object-contain" />
                </div>
                <button
                  type="button"
                  aria-label="ছবি বদলান"
                  onClick={() => {
                    setImageFile(null);
                    setImagePreview("");
                  }}
                  className="absolute top-2 right-2 p-1 bg-black/70 text-white rounded-full hover:bg-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-neutral-300 rounded-lg p-4 cursor-pointer hover:bg-neutral-50">
                <ImagePlus className="w-6 h-6 text-neutral-400 mb-1" />
                <span className="text-xs text-neutral-600">ছবি বাছাই করুন</span>
                <input
                  id="ad_image"
                  type="file"
                  accept="image/*"
                  aria-describedby={selectedSlot ? "ad-image-guide" : undefined}
                  onChange={(e) => handleImageChange(e.target.files?.[0] || null)}
                  className="sr-only"
                />
              </label>
            )}
          </div>

          <div className="flex items-center justify-between border-t pt-3">
            <div>
              <Label htmlFor="ad_active">সক্রিয় বিজ্ঞাপন</Label>
              <span className="text-[11px] text-neutral-600">চালু থাকলে নির্ধারিত তারিখে দেখা যাবে</span>
            </div>
            <Switch id="ad_active" checked={isActive} onCheckedChange={setIsActive} />
          </div>

          <div className="flex justify-end gap-2 border-t pt-4">
            <Button type="button" variant="outline" onClick={resetForm}>
              বাতিল
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "সংরক্ষণ হচ্ছে…" : editingId ? "আপডেট করুন" : "বিজ্ঞাপন তৈরি করুন"}
            </Button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {[{ value: "ALL", label: "সব স্লট" }, ...SLOTS].map((s) => (
          <button
            key={s.value}
            type="button"
            onClick={() => setFilter(s.value)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
              filter === s.value
                ? "bg-[#C8102E] text-white border-[#C8102E]"
                : "bg-white border-[#E2E8F0] text-[#1F2937] hover:bg-[#F8FAFC]"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Ads List */}
      <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b bg-neutral-50/80 text-neutral-600 font-semibold uppercase tracking-wider">
                <th className="px-4 py-3">বিজ্ঞাপন</th>
                <th className="px-4 py-3">অবস্থান (Slot)</th>
                <th className="px-4 py-3">ভিউ / ক্লিক</th>
                <th className="px-4 py-3">স্ট্যাটাস</th>
                <th className="px-4 py-3 text-right">পদক্ষেপ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-neutral-400">
                    লোড হচ্ছে…
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-neutral-400">
                    কোনো বিজ্ঞাপন পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                items.map((ad) => (
                  <tr key={ad.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {ad.image_url && (
                          <img
                            src={ad.image_url}
                            alt=""
                            className="w-12 h-12 rounded border object-contain bg-neutral-50 shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-neutral-900 text-sm truncate">{ad.title || `বিজ্ঞাপন #${ad.id}`}</p>
                          {ad.target_url && (
                            <a
                              href={ad.target_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[11px] text-blue-600 hover:underline inline-flex items-center gap-1 mt-0.5 truncate max-w-xs"
                            >
                              <ExternalLink className="w-3 h-3 shrink-0" />
                              {ad.target_url}
                            </a>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">
                      {SLOTS.find((placement) => placement.value === ad.slot)?.label || ad.slot}
                      {ad.start_date && ad.end_date && (
                        <p className="mt-0.5 text-xs">{ad.start_date} – {ad.end_date}</p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">
                      <span>{ad.impressions || 0} ভিউ</span> • <span>{ad.clicks || 0} ক্লিক</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggle(ad)}
                        aria-label={ad.is_active ? "বিজ্ঞাপন বন্ধ করুন" : "বিজ্ঞাপন চালু করুন"}
                        className="cursor-pointer"
                      >
                        {!ad.is_active ? <Badge variant="secondary">নিষ্ক্রিয়</Badge>
                          : ad.start_date > scheduledToday ? <Badge variant="secondary">নির্ধারিত</Badge>
                          : ad.end_date < scheduledToday ? <Badge variant="secondary">মেয়াদ শেষ</Badge>
                          : <Badge variant="success">চলছে</Badge>}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => startEdit(ad)}
                          className="p-1.5 text-neutral-500 hover:text-neutral-900 rounded hover:bg-neutral-100"
                          title="সম্পাদনা"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(ad.id)}
                          className="p-1.5 text-red-500 hover:text-red-700 rounded hover:bg-red-50"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
