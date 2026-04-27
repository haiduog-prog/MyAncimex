"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Brand } from "@/features/brands/types";

export function BrandCarousel({ brands }: { brands: Brand[] }) {
  if (!brands || brands.length === 0) {
    return null;
  }

  return (
    <div className="px-8 md:px-12">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {brands.map((brand, index) => (
            <CarouselItem
              key={brand.id || index}
              className="pl-2 md:pl-4 basis-1/2 md:basis-1/4 lg:basis-1/6"
            >
              <div className="flex flex-col items-center justify-center space-y-4 group">
                <div className="relative w-full h-24 bg-white rounded-xl flex items-center justify-center p-4 transition-transform duration-300 group-hover:scale-105 border border-transparent hover:border-primary/20">
                  {brand.logo_url ? (
                    <Image
                      src={brand.logo_url}
                      alt={brand.name}
                      fill
                      className="object-contain p-2"
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 16vw"
                    />
                  ) : (
                    <span className="text-foreground/30 font-bold text-xl">
                      {brand.name.substring(0, 3).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="text-sm font-medium text-foreground/70 group-hover:text-primary transition-colors text-center">
                  {brand.name}
                </span>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex -left-12 h-10 w-10 border-transparent bg-transparent hover:bg-primary/10" />
        <CarouselNext className="hidden md:flex -right-12 h-10 w-10 border-transparent bg-transparent hover:bg-primary/10" />
      </Carousel>
    </div>
  );
}
