"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import { useState } from "react";

interface Column<T> {
  key: string;
  label: string;
  render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
  title: string;
  description?: string;
  columns: Column<T>[];
  data: T[];
  searchPlaceholder?: string;
  onAdd?: () => void;
  addLabel?: string;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
}

export function DataTable<T extends Record<string, unknown>>({
  title,
  description,
  columns,
  data,
  searchPlaceholder = "Tìm kiếm...",
  onAdd,
  addLabel = "Thêm mới",
  onEdit,
  onDelete,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuIndex, setOpenMenuIndex] = useState<number | null>(null);
  const pageSize = 10;

  // Simple client-side search filter
  const filteredData = data.filter((item) =>
    Object.values(item).some((val) =>
      String(val).toLowerCase().includes(search.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          {description && (
            <p className="text-foreground/60 mt-1">{description}</p>
          )}
        </div>
        {onAdd && (
          <Button
            onClick={onAdd}
            className="bg-action text-white hover:bg-action/90 rounded-xl px-6 shadow-md"
          >
            <Plus className="h-4 w-4 mr-2" />
            {addLabel}
          </Button>
        )}
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-border/50 shadow-sm">
        <div className="p-4 border-b border-border/50">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40" />
            <Input
              placeholder={searchPlaceholder}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10 rounded-xl border-border/50 bg-muted/30 focus:bg-white"
            />
          </div>
        </div>

        {/* Table */}
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className="font-semibold text-foreground/70 text-xs uppercase tracking-wider"
                >
                  {col.label}
                </TableHead>
              ))}
              {(onEdit || onDelete) && (
                <TableHead className="w-[60px] text-right font-semibold text-foreground/70 text-xs uppercase tracking-wider">
                  Thao tác
                </TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length + (onEdit || onDelete ? 1 : 0)}
                  className="text-center py-16 text-foreground/40"
                >
                  <div className="space-y-2">
                    <p className="text-lg font-medium">Không có dữ liệu</p>
                    <p className="text-sm">
                      {search
                        ? "Không tìm thấy kết quả phù hợp."
                        : "Hãy bắt đầu bằng cách thêm mục mới."}
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((item, rowIndex) => (
                <TableRow key={rowIndex} className="group">
                  {columns.map((col) => (
                    <TableCell key={col.key} className="py-3">
                      {col.render
                        ? col.render(item)
                        : String(item[col.key] ?? "")}
                    </TableCell>
                  ))}
                  {(onEdit || onDelete) && (
                    <TableCell className="text-right py-3">
                      <div className="relative">
                        <button
                          onClick={() =>
                            setOpenMenuIndex(
                              openMenuIndex === rowIndex ? null : rowIndex
                            )
                          }
                          className="p-1.5 rounded-lg hover:bg-muted transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <MoreHorizontal className="h-4 w-4 text-foreground/50" />
                        </button>
                        {openMenuIndex === rowIndex && (
                          <>
                            <div
                              className="fixed inset-0 z-10"
                              onClick={() => setOpenMenuIndex(null)}
                            />
                            <div className="absolute right-0 top-full z-20 mt-1 bg-white rounded-xl border shadow-xl py-1 min-w-[140px]">
                              {onEdit && (
                                <button
                                  className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors text-left"
                                  onClick={() => {
                                    onEdit(item);
                                    setOpenMenuIndex(null);
                                  }}
                                >
                                  <Pencil className="h-3.5 w-3.5 text-foreground/50" />
                                  Chỉnh sửa
                                </button>
                              )}
                              {onDelete && (
                                <button
                                  className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-red-50 text-red-600 transition-colors text-left"
                                  onClick={() => {
                                    onDelete(item);
                                    setOpenMenuIndex(null);
                                  }}
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Xoá
                                </button>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border/50">
            <p className="text-sm text-foreground/50">
              Hiển thị{" "}
              <span className="font-medium text-foreground">
                {(currentPage - 1) * pageSize + 1}
              </span>{" "}
              -{" "}
              <span className="font-medium text-foreground">
                {Math.min(currentPage * pageSize, filteredData.length)}
              </span>{" "}
              / {filteredData.length} kết quả
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="h-8 w-8 rounded-lg"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "ghost"}
                    size="icon"
                    onClick={() => setCurrentPage(page)}
                    className={`h-8 w-8 rounded-lg text-xs ${
                      currentPage === page
                        ? "bg-primary text-white"
                        : ""
                    }`}
                  >
                    {page}
                  </Button>
                )
              )}
              <Button
                variant="ghost"
                size="icon"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="h-8 w-8 rounded-lg"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
