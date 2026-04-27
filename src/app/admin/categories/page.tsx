"use client";

import { DataTable } from "@/features/admin/components/DataTable";
import { Badge } from "@/components/ui/badge";

interface Category {
  [key: string]: unknown;
  id: number;
  name: string;
  slug: string;
  productCount: number;
  status: string;
  createdAt: string;
}

// Dữ liệu mẫu — sẽ được thay thế bằng fetch từ Supabase
const sampleCategories: Category[] = [
  {
    id: 1,
    name: "Tã bỉm",
    slug: "ta-bim",
    productCount: 24,
    status: "active",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    name: "Sữa công thức",
    slug: "sua-cong-thuc",
    productCount: 18,
    status: "active",
    createdAt: "2024-01-15",
  },
  {
    id: 3,
    name: "Bình sữa & Phụ kiện",
    slug: "binh-sua-phu-kien",
    productCount: 32,
    status: "active",
    createdAt: "2024-02-01",
  },
  {
    id: 4,
    name: "Thời trang sơ sinh",
    slug: "thoi-trang-so-sinh",
    productCount: 15,
    status: "active",
    createdAt: "2024-02-10",
  },
  {
    id: 5,
    name: "Đồ chơi & Giáo dục",
    slug: "do-choi-giao-duc",
    productCount: 0,
    status: "draft",
    createdAt: "2024-03-05",
  },
];

const statusMap: Record<string, { label: string; variant: "default" | "secondary" }> = {
  active: { label: "Hoạt động", variant: "default" },
  draft: { label: "Nháp", variant: "secondary" },
};

export default function AdminCategoriesPage() {
  const columns = [
    {
      key: "name",
      label: "Tên danh mục",
      render: (item: Category) => (
        <span className="font-medium text-foreground">{item.name}</span>
      ),
    },
    {
      key: "slug",
      label: "Slug",
      render: (item: Category) => (
        <code className="text-xs bg-muted px-2 py-1 rounded-md text-foreground/60 font-mono">
          {item.slug}
        </code>
      ),
    },
    {
      key: "productCount",
      label: "Sản phẩm",
      render: (item: Category) => (
        <span className="text-foreground/70">{item.productCount} sản phẩm</span>
      ),
    },
    {
      key: "status",
      label: "Trạng thái",
      render: (item: Category) => {
        const s = statusMap[item.status] || statusMap.draft;
        return <Badge variant={s.variant}>{s.label}</Badge>;
      },
    },
    {
      key: "createdAt",
      label: "Ngày tạo",
      render: (item: Category) => (
        <span className="text-foreground/50 text-sm">
          {new Date(item.createdAt).toLocaleDateString("vi-VN")}
        </span>
      ),
    },
  ];

  return (
    <DataTable<Category>
      title="Danh mục"
      description="Quản lý danh mục sản phẩm của cửa hàng."
      columns={columns}
      data={sampleCategories}
      searchPlaceholder="Tìm kiếm danh mục..."
      addLabel="Thêm danh mục"
      onAdd={() => alert("Mở form thêm danh mục")}
      onEdit={(item) => alert(`Chỉnh sửa: ${item.name}`)}
      onDelete={(item) => alert(`Xoá: ${item.name}`)}
    />
  );
}
