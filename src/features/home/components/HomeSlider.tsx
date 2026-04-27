"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export function HomeSlider() {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchImages() {
      try {
        const { data, error } = await supabase.storage
          .from("home-slider")
          .list("", {
            limit: 10,
            offset: 0,
            sortBy: { column: "name", order: "asc" },
          });

        if (error) {
          console.error("Error fetching slider images:", error);
          return;
        }

        if (data) {
          const urls = data
            .filter((file) => file.name !== ".emptyFolderPlaceholder")
            .map((file) => {
              const { data: publicUrlData } = supabase.storage
                .from("home-slider")
                .getPublicUrl(file.name);
              return publicUrlData.publicUrl;
            });
          setImages(urls);
        }
      } catch (err) {
        console.error("Unexpected error fetching slider images:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchImages();
  }, [supabase]);

  if (loading) {
    return <div className="w-full h-[300px] md:h-[500px] lg:h-[600px] bg-primary/10 animate-pulse" />;
  }

  if (images.length === 0) {
    return (
      <div className="w-full h-[300px] md:h-[500px] lg:h-[600px] bg-primary/5 flex items-center justify-center border-b border-primary/10">
        <div className="text-center space-y-2">
          <p className="text-foreground/60 font-medium">Chưa có ảnh trong Slider</p>
          <p className="text-sm text-foreground/40">Vui lòng upload ảnh lên Supabase Storage (bucket: home-slider)</p>
        </div>
      </div>
    );
  }

  return (
    <section className="w-full relative bg-background border-b border-primary/5 group">
      <Carousel
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
        opts={{
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="m-0">
          {images.map((url, index) => (
            <CarouselItem key={index} className="p-0">
              <div className="relative w-full h-[300px] md:h-[500px] lg:h-[600px]">
                <Image
                  src={url}
                  alt={`ANC Việt Nam Slider Image ${index + 1}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* Navigation buttons: hidden by default, shown on hover of the section */}
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-foreground border-none opacity-0 group-hover:opacity-100 transition-opacity" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-foreground border-none opacity-0 group-hover:opacity-100 transition-opacity" />
      </Carousel>
    </section>
  );
}
