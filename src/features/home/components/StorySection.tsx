"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export function StorySection() {
  return (
    <section className="py-24 px-4 bg-primary/5">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            className="flex-1 relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
            {...fadeIn}
          >
            <Image 
              src="/trust-image.png" 
              alt="Mother and Baby trust" 
              fill 
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
          <motion.div 
            className="flex-1 space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <Badge variant="outline" className="text-primary border-primary/20 px-4 py-1 text-base">Câu chuyện thương hiệu</Badge>
              <h2 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">Về ANC Việt Nam</h2>
            </div>
            <div className="space-y-6 text-lg md:text-xl text-foreground/70 leading-relaxed">
              <p>
                Được thành lập vào năm 2020, ANC Imex Vietnam tự hào là nhà phân phối chính thức của các thương hiệu nổi tiếng về sản phẩm chăm sóc mẹ & bé tại Việt Nam như: <strong>HAPPi, Nature Love Mere, Natural Blossom, Penelope, Burabi, Jiffi, Agii, Bamboobebe, Emong,….</strong>
              </p>
              <p>
                Chúng tôi không chỉ bán sản phẩm, chúng tôi mang đến giải pháp và sự đồng hành tận tâm cho mọi gia đình Việt.
              </p>
            </div>
            <Button className="bg-action text-white rounded-full px-8 group">
              Khám phá câu chuyện
              <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
