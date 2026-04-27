"use client";

import { ShieldCheck, Leaf, Heart } from "lucide-react";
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
  transition: { staggerChildren: 0.2 }
};

export function FeatureHighlights() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
        >
          {[
            { title: "Chất lượng hàng đầu", desc: "100% sản phẩm có nguồn gốc rõ ràng, đạt chứng nhận quốc tế.", icon: <ShieldCheck className="h-8 w-8" />, color: "bg-primary/20 text-primary" },
            { title: "Thân thiện môi trường", desc: "Bao bì phân hủy sinh học, quy trình sản xuất xanh và sạch.", icon: <Leaf className="h-8 w-8" />, color: "bg-highlight/20 text-highlight-foreground" },
            { title: "Chăm sóc tận tâm", desc: "Hỗ trợ tư vấn 24/7 bởi các chuyên gia dinh dưỡng và nhi khoa.", icon: <Heart className="h-8 w-8" />, color: "bg-action/10 text-action" },
          ].map((feature, i) => (
            <motion.div key={i} className="space-y-4 flex flex-col items-center" variants={fadeIn}>
              <div className={`h-20 w-20 ${feature.color} rounded-2xl flex items-center justify-center shadow-inner`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-foreground">{feature.title}</h3>
              <p className="text-lg text-foreground/60 leading-relaxed max-w-[280px]">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
