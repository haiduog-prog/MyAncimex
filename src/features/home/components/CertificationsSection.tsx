"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

export function CertificationsSection() {
  const [certificates, setCertificates] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchCertificates() {
      try {
        const { data, error } = await supabase.storage
          .from("home-certificate-icon")
          .list("", {
            limit: 20,
            offset: 0,
            sortBy: { column: "name", order: "asc" },
          });

        if (error) {
          console.error("Error fetching certificates:", error);
          return;
        }

        if (data) {
          const urls = data
            .filter((file) => file.name !== ".emptyFolderPlaceholder")
            .map((file) => {
              const { data: publicUrlData } = supabase.storage
                .from("home-certificate-icon")
                .getPublicUrl(file.name);
              return publicUrlData.publicUrl;
            });
          setCertificates(urls);
        }
      } catch (err) {
        console.error("Unexpected error fetching certificates:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCertificates();
  }, [supabase]);

  if (loading) {
    return (
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="h-10 w-64 bg-primary/10 animate-pulse mx-auto mb-12 rounded-lg" />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-square bg-primary/5 animate-pulse rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (certificates.length === 0) return null;

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16 space-y-4"
          {...fadeIn}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">Chứng nhận quốc tế</h2>
          <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto">
            Sản phẩm của chúng tôi tự hào đạt được các chứng nhận uy tín nhất thế giới, 
            đảm bảo tiêu chuẩn vàng về an toàn và chất lượng cho bé yêu.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
        >
          {certificates.map((url, index) => (
            <motion.div 
              key={index}
              variants={fadeIn}
              className="relative group w-full aspect-square flex items-center justify-center p-6 bg-primary/5 rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-500 border border-transparent hover:border-primary/10"
            >
              <div className="relative w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110">
                <Image
                  src={url}
                  alt={`International Certificate ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
