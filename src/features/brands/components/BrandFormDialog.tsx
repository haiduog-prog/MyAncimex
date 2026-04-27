"use client";

import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Upload, Image as ImageIcon, Loader2 } from "lucide-react";
import type { Brand } from "@/features/brands/types";
import { createBrand, updateBrand } from "@/features/brands/actions";
import Image from "next/image";

interface BrandFormDialogProps {
  open: boolean;
  onClose: () => void;
  brand?: Brand | null;
  onSuccess: () => void;
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function BrandFormDialog({
  open,
  onClose,
  brand,
  onSuccess,
}: BrandFormDialogProps) {
  const isEditing = !!brand;
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [country, setCountry] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"active" | "draft">("active");
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset form khi mở dialog
  useEffect(() => {
    if (open) {
      if (brand) {
        setName(brand.name);
        setSlug(brand.slug);
        setCountry(brand.country);
        setDescription((brand.description as string) || "");
        setStatus(brand.status);
        setLogoPreview(brand.logo_url);
        setLogoFile(null);
      } else {
        setName("");
        setSlug("");
        setCountry("");
        setDescription("");
        setStatus("active");
        setLogoPreview(null);
        setLogoFile(null);
      }
      setError(null);
    }
  }, [open, brand]);

  // Auto-generate slug khi thay đổi name (chỉ khi thêm mới)
  const handleNameChange = (value: string) => {
    setName(value);
    if (!isEditing) {
      setSlug(generateSlug(value));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setLogoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.set("name", name);
      formData.set("slug", slug);
      formData.set("country", country);
      formData.set("description", description);
      formData.set("status", status);
      if (logoFile) {
        formData.set("logo", logoFile);
      }

      const result = isEditing
        ? await updateBrand(brand!.id, formData)
        : await createBrand(formData);

      if (result.error) {
        setError(result.error);
      } else {
        onSuccess();
        onClose();
      }
    } catch (err) {
      setError("Có lỗi xảy ra. Vui lòng thử lại.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-bold text-foreground">
              {isEditing ? "Chỉnh sửa nhãn hàng" : "Thêm nhãn hàng mới"}
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-muted transition-colors"
            >
              <X className="h-5 w-5 text-foreground/50" />
            </button>
          </div>

          {/* Form */}
          <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Logo Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Logo nhãn hàng
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative border-2 border-dashed border-border/50 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all group"
              >
                {logoPreview ? (
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden">
                    <Image
                      src={logoPreview}
                      alt="Logo preview"
                      fill
                      className="object-contain"
                      sizes="96px"
                    />
                  </div>
                ) : (
                  <>
                    <div className="h-14 w-14 rounded-2xl bg-muted flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
                      <ImageIcon className="h-7 w-7 text-foreground/30 group-hover:text-primary transition-colors" />
                    </div>
                    <p className="text-sm text-foreground/50">
                      Nhấn để tải lên logo
                    </p>
                    <p className="text-xs text-foreground/30 mt-1">
                      PNG, JPG, SVG (tối đa 2MB)
                    </p>
                  </>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Tên nhãn hàng <span className="text-red-500">*</span>
              </label>
              <Input
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Ví dụ: HAPPi"
                className="rounded-xl"
              />
            </div>

            {/* Slug */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Slug (URL)
              </label>
              <Input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="vi-du-happi"
                className="rounded-xl font-mono text-sm"
              />
            </div>

            {/* Country */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Quốc gia <span className="text-red-500">*</span>
              </label>
              <Input
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Ví dụ: Hàn Quốc"
                className="rounded-xl"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Mô tả
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Giới thiệu ngắn gọn về nhãn hàng..."
                rows={3}
                className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Trạng thái
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStatus("active")}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                    status === "active"
                      ? "bg-primary text-white border-primary shadow-md"
                      : "bg-white text-foreground/60 border-border hover:border-primary/30"
                  }`}
                >
                  Hoạt động
                </button>
                <button
                  type="button"
                  onClick={() => setStatus("draft")}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                    status === "draft"
                      ? "bg-foreground/10 text-foreground border-foreground/20 shadow-md"
                      : "bg-white text-foreground/60 border-border hover:border-foreground/20"
                  }`}
                >
                  Nháp
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="ghost"
                onClick={onClose}
                className="rounded-xl"
                disabled={loading}
              >
                Huỷ
              </Button>
              <Button
                type="submit"
                disabled={loading || !name || !country}
                className="bg-action text-white hover:bg-action/90 rounded-xl px-6 shadow-md"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Đang lưu...
                  </>
                ) : isEditing ? (
                  "Cập nhật"
                ) : (
                  "Thêm nhãn hàng"
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
