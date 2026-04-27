"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 }
};

export function MissionSection() {
  return (
    <section className="relative w-full min-h-[500px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Full Width Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://iqqbycqdqiswlcbzxsab.supabase.co/storage/v1/object/public/home/Banner-web-ANC-1-scaled.png" 
          alt="ANC Imex Vietnam Mission" 
          fill 
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Dark/Soft Overlay for Readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center space-y-8"
          {...fadeIn}
        >
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-widest uppercase">
            SỨ MỆNH CỦA CHÚNG TÔI
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
          <p className="text-xl md:text-3xl text-white/90 leading-relaxed font-medium drop-shadow-lg italic">
            "ANC Imex Vietnam luôn cố gắng nỗ lực trở thành công ty uy tín tại Việt Nam trong việc phát triển & mang lại những sản phẩm hỗ trợ ba mẹ trong hành trình nuôi con."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
