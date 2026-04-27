import { getBrands } from "@/features/brands/actions";
import { BrandCarousel } from "@/features/home/components/BrandCarousel";
import type { Brand } from "@/features/brands/types";

export async function BrandShowcase() {
  // Fetch active brands from Supabase
  const brands = await getBrands() as Brand[];
  
  // Lọc chỉ lấy các brand đang active
  const activeBrands = brands.filter(brand => brand.status === 'active');

  // Nếu chưa có dữ liệu, không render section này
  if (!activeBrands || activeBrands.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-white border-y border-primary/5">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-center text-xl md:text-2xl font-bold text-foreground uppercase tracking-widest mb-12">
          Thương hiệu
        </h2>
        <BrandCarousel brands={activeBrands} />
      </div>
    </section>
  );
}
