"use client";

import { useEffect, useState, useCallback } from "react";
import { DataTable } from "@/features/admin/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { BrandFormDialog } from "@/features/brands/components/BrandFormDialog";
import { getBrands, deleteBrand } from "@/features/brands/actions";
import type { Brand } from "@/features/brands/types";
import Image from "next/image";

const statusMap: Record<
  string,
  { label: string; variant: "default" | "secondary" }
> = {
  active: { label: "Hoạt động", variant: "default" },
  draft: { label: "Nháp", variant: "secondary" },
};

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);

  const fetchBrands = useCallback(async () => {
    setLoading(true);
    const data = await getBrands();
    setBrands(data as Brand[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchBrands();
  }, [fetchBrands]);

  const handleAdd = () => {
    setEditingBrand(null);
    setDialogOpen(true);
  };

  const handleEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setDialogOpen(true);
  };

  const handleDelete = async (brand: Brand) => {
    if (!confirm(`Bạn chắc chắn muốn xoá nhãn hàng "${brand.name}"?`)) return;
    const result = await deleteBrand(brand.id);
    if (result.error) {
      alert(result.error);
    } else {
      fetchBrands();
    }
  };

  const columns = [
    {
      key: "name",
      label: "Nhãn hàng",
      render: (item: Brand) => (
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-muted shrink-0 border border-border/30">
            {item.logo_url ? (
              <Image
                src={item.logo_url}
                alt={item.name}
                fill
                className="object-contain p-1"
                sizes="40px"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-foreground/20 text-xs font-bold">
                {item.name.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <span className="font-medium text-foreground">{item.name}</span>
            <p className="text-xs text-foreground/40 font-mono">{item.slug}</p>
          </div>
        </div>
      ),
    },
    {
      key: "country",
      label: "Quốc gia",
      render: (item: Brand) => (
        <span className="text-foreground/70">{item.country}</span>
      ),
    },
    {
      key: "status",
      label: "Trạng thái",
      render: (item: Brand) => {
        const s = statusMap[item.status] || statusMap.draft;
        return <Badge variant={s.variant}>{s.label}</Badge>;
      },
    },
    {
      key: "created_at",
      label: "Ngày tạo",
      render: (item: Brand) => (
        <span className="text-foreground/50 text-sm">
          {new Date(item.created_at).toLocaleDateString("vi-VN")}
        </span>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-48 bg-muted animate-pulse rounded-lg" />
        <div className="bg-white rounded-2xl border p-8 space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-muted animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <DataTable<Brand>
        title="Nhãn hàng"
        description="Quản lý các nhãn hàng / thương hiệu phân phối."
        columns={columns}
        data={brands}
        searchPlaceholder="Tìm kiếm nhãn hàng..."
        addLabel="Thêm nhãn hàng"
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <BrandFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        brand={editingBrand}
        onSuccess={fetchBrands}
      />
    </>
  );
}
