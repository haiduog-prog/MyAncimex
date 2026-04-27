"use client";

import { DataTable } from "@/features/admin/components/DataTable";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

interface Product {
  [key: string]: unknown;
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: string;
  image: string;
}

// Dữ liệu mẫu — sẽ được thay thế bằng fetch từ Supabase
const sampleProducts: Product[] = [
  {
    id: 1,
    name: "Bỉm Hữu Cơ HAPPi - Size S",
    category: "Tã bỉm",
    price: 350000,
    stock: 120,
    status: "active",
    image: "/logo.png",
  },
  {
    id: 2,
    name: "Sữa Bétta Brain 800g",
    category: "Sữa công thức",
    price: 620000,
    stock: 45,
    status: "active",
    image: "/logo.png",
  },
  {
    id: 3,
    name: "Bình sữa Natural Blossom 260ml",
    category: "Bình sữa & Phụ kiện",
    price: 280000,
    stock: 0,
    status: "out_of_stock",
    image: "/logo.png",
  },
  {
    id: 4,
    name: "Áo liền quần Bamboobebe 0-6M",
    category: "Thời trang sơ sinh",
    price: 195000,
    stock: 78,
    status: "active",
    image: "/logo.png",
  },
];

const statusMap: Record<string, { label: string; variant: "default" | "outline" | "secondary" | "destructive" }> = {
  active: { label: "Đang bán", variant: "default" },
  out_of_stock: { label: "Hết hàng", variant: "destructive" },
  draft: { label: "Nháp", variant: "secondary" },
};

export default function AdminProductsPage() {
  const columns = [
    {
      key: "name",
      label: "Sản phẩm",
      render: (item: Product) => (
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-muted shrink-0">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <div>
            <p className="font-medium text-foreground text-sm leading-tight">
              {item.name}
            </p>
            <p className="text-xs text-foreground/50 mt-0.5">{item.category}</p>
          </div>
        </div>
      ),
    },
    {
      key: "price",
      label: "Giá bán",
      render: (item: Product) => (
        <span className="font-semibold text-foreground">
          {item.price.toLocaleString("vi-VN")}₫
        </span>
      ),
    },
    {
      key: "stock",
      label: "Tồn kho",
      render: (item: Product) => (
        <span
          className={`font-medium ${
            item.stock === 0
              ? "text-red-500"
              : item.stock < 20
              ? "text-amber-500"
              : "text-foreground"
          }`}
        >
          {item.stock}
        </span>
      ),
    },
    {
      key: "status",
      label: "Trạng thái",
      render: (item: Product) => {
        const s = statusMap[item.status] || statusMap.draft;
        return <Badge variant={s.variant}>{s.label}</Badge>;
      },
    },
  ];

  return (
    <DataTable<Product>
      title="Sản phẩm"
      description="Quản lý danh sách sản phẩm của cửa hàng."
      columns={columns}
      data={sampleProducts}
      searchPlaceholder="Tìm kiếm sản phẩm..."
      addLabel="Thêm sản phẩm"
      onAdd={() => alert("Mở form thêm sản phẩm")}
      onEdit={(item) => alert(`Chỉnh sửa: ${item.name}`)}
      onDelete={(item) => alert(`Xoá: ${item.name}`)}
    />
  );
}
