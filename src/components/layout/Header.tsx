"use client";

import { Leaf, Heart, ShoppingBag, Search, ChevronDown } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const categories = [
  { name: "Bình sữa & Phụ kiện", href: "#" },
  { name: "Tã bỉm cho bé", href: "#" },
  { name: "Thực phẩm dinh dưỡng", href: "#" },
  { name: "Thời trang sơ sinh", href: "#" },
  { name: "Đồ chơi & Giáo dục", href: "#" },
  { name: "Dụng cụ chăm sóc bé", href: "#" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-8">
        <div className="flex items-center shrink-0 cursor-pointer" onClick={() => window.location.href = '/'}>
          <div className="relative w-32 h-12 md:w-40 md:h-16">
            <Image 
              src="/logo.png"
              alt="ANC Logo"
              fill
              sizes="(max-width: 768px) 128px, 160px"
              className="object-contain object-left"
              priority
            />
          </div>
        </div>

        <div className="hidden lg:flex flex-1 max-w-md relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/40 group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Tìm kiếm sản phẩm cho bé..." 
            className="pl-10 bg-primary/5 border-transparent focus:bg-white focus:border-primary/20 transition-all rounded-full h-11"
          />
        </div>

        <nav className="hidden md:flex items-center shrink-0">
          <div className="relative group py-2">
            <button className="flex items-center gap-1.5 text-lg font-semibold text-foreground/70 hover:text-primary transition-all group-hover:scale-105">
              Sản phẩm
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-50">
              <div className="bg-white rounded-2xl shadow-2xl border border-primary/10 overflow-hidden min-w-[240px] p-2">
                {categories.map((cat) => (
                  <a
                    key={cat.name}
                    href={cat.href}
                    className="block px-4 py-3 text-base font-medium text-foreground/60 hover:text-primary hover:bg-primary/5 rounded-xl transition-colors"
                  >
                    {cat.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hover:bg-primary/10 text-foreground/70 hover:text-primary">
            <Heart className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="icon" className="hover:bg-primary/10 text-foreground/70 hover:text-primary relative">
            <ShoppingBag className="h-6 w-6" />
            <span className="absolute top-1 right-1 h-4 w-4 bg-action text-[10px] text-white flex items-center justify-center rounded-full">0</span>
          </Button>
          <Button className="hidden sm:flex bg-action text-action-foreground hover:bg-action/90 px-6 rounded-full font-semibold shadow-md">
            Đăng nhập
          </Button>
        </div>
      </div>
    </header>
  );
}
