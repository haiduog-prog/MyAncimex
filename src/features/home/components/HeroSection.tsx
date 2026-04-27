"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative px-4 pt-16 pb-20 md:pt-24 md:pb-32 bg-gradient-to-b from-primary/10 to-background overflow-hidden">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          className="flex-1 space-y-6 text-center md:text-left z-10"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-none px-4 py-1.5 text-base rounded-full">
            🌿 100% Organic & Tự nhiên
          </Badge>
          <h1 className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight leading-[1.1]">
            Chăm sóc bé yêu <br className="hidden md:block" />
            <span className="text-primary italic font-serif">an toàn và trọn vẹn</span>
          </h1>
          <p className="text-xl text-foreground/70 max-w-xl mx-auto md:mx-0 leading-relaxed">
            ANC Việt Nam mang đến các sản phẩm mẹ và bé chuẩn hữu cơ, chứng nhận quốc tế. Để hành trình làm mẹ thêm nhẹ nhàng và an tâm tuyệt đối.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <Button size="lg" className="bg-action text-action-foreground hover:bg-action/90 rounded-full px-8 text-base shadow-lg shadow-action/20 group">
              Mua sắm ngay
              <ShoppingBag className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 text-base border-primary/20 hover:bg-primary/10">
              Tìm hiểu thêm
            </Button>
          </div>
        </motion.div>
        
        <motion.div 
          className="flex-1 relative w-full max-w-lg md:max-w-xl aspect-[4/3] z-10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl opacity-50 animate-pulse"></div>
          <div className="relative w-full h-full rounded-3xl border border-primary/20 overflow-hidden shadow-2xl">
            <Image 
              src="/hero-baby.png" 
              alt="Organic Baby Care" 
              fill 
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              priority
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/50 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-highlight flex items-center justify-center">
                <ShieldCheck className="h-6 w-6 text-highlight-foreground" />
              </div>
              <div>
                <p className="font-semibold text-sm">Chứng nhận an toàn</p>
                <p className="text-xs text-foreground/60">EcoCert, USDA Organic</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
