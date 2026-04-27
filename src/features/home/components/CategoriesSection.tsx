"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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

export function CategoriesSection() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto">
        <motion.div 
          className="text-center mb-20 space-y-6"
          {...fadeIn}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Danh mục nổi bật</h2>
          <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto leading-relaxed">Khám phá các sản phẩm thiết yếu được lựa chọn kỹ lưỡng, đảm bảo an toàn tuyệt đối cho làn da mỏng manh và sức khỏe của bé.</p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
        >
          {[
            { title: "Bỉm tã hữu cơ", desc: "Thấm hút tốt, mềm mại, chống hăm", icon: "🍼", color: "bg-sage-50" },
            { title: "Sữa công thức", desc: "Đầy đủ dưỡng chất, dễ tiêu hóa", icon: "🥛", color: "bg-orange-50" },
            { title: "Quần áo sơ sinh", desc: "100% cotton tự nhiên, thoáng mát", icon: "👕", color: "bg-green-50" },
          ].map((cat, i) => (
            <motion.div key={i} variants={fadeIn}>
              <Card className="group cursor-pointer hover:shadow-2xl transition-all duration-500 border-none bg-white shadow-sm overflow-hidden rounded-2xl">
                <div className={`h-48 ${cat.color} flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-700 ease-out`}>
                  {cat.icon}
                </div>
                <CardHeader className="text-center">
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{cat.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-foreground/60 pb-8">
                  {cat.desc}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
