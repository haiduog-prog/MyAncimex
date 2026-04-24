"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, ShieldCheck, Heart, ShoppingBag, Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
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

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">BabyVibe</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Trang chủ</a>
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Sản phẩm</a>
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Câu chuyện</a>
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Liên hệ</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5" />
            </Button>
            <Button className="hidden md:flex bg-action text-action-foreground hover:bg-action/90">
              Đăng nhập
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative px-4 pt-16 pb-20 md:pt-24 md:pb-32 bg-gradient-to-b from-primary/10 to-background overflow-hidden">
          <div className="container mx-auto flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              className="flex-1 space-y-6 text-center md:text-left z-10"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-none px-3 py-1 text-sm rounded-full">
                🌿 100% Organic & Tự nhiên
              </Badge>
              <h1 className="text-4xl md:text-6xl font-extrabold text-foreground tracking-tight leading-tight">
                Chăm sóc bé yêu <br className="hidden md:block" />
                <span className="text-primary italic font-serif">an toàn và trọn vẹn</span>
              </h1>
              <p className="text-lg text-foreground/70 max-w-lg mx-auto md:mx-0">
                BabyVibe mang đến các sản phẩm mẹ và bé chuẩn hữu cơ, chứng nhận quốc tế. Để hành trình làm mẹ thêm nhẹ nhàng và an tâm tuyệt đối.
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

        {/* Brand Showcase */}
        <section className="py-12 bg-white border-y border-primary/5">
          <div className="container mx-auto px-4">
            <p className="text-center text-sm font-semibold text-foreground/40 uppercase tracking-widest mb-8">Đối tác phân phối chính thức</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {["HAPPi", "Nature Love Mere", "Natural Blossom", "Penelope", "Burabi", "Jiffi", "Agii", "Bamboobebe", "Emong"].map((brand) => (
                <span key={brand} className="text-xl md:text-2xl font-bold text-foreground/80 hover:text-primary transition-colors cursor-default">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-24 px-4 bg-background">
          <div className="container mx-auto">
            <motion.div 
              className="text-center mb-16 space-y-4"
              {...fadeIn}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Danh mục nổi bật</h2>
              <p className="text-foreground/60 max-w-2xl mx-auto">Khám phá các sản phẩm thiết yếu được lựa chọn kỹ lưỡng, đảm bảo an toàn tuyệt đối cho làn da mỏng manh và sức khỏe của bé.</p>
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

        {/* Our Mission & Story */}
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
                <div className="space-y-4">
                  <Badge variant="outline" className="text-primary border-primary/20">Câu chuyện thương hiệu</Badge>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">Sứ mệnh của chúng tôi</h2>
                  <p className="text-lg text-foreground/80 leading-relaxed italic">
                    "ANC Imex Vietnam luôn cố gắng nỗ lực trở thành công ty uy tín tại Việt Nam trong việc phát triển & mang lại những sản phẩm hỗ trợ ba mẹ trong hành trình nuôi con."
                  </p>
                </div>
                <div className="space-y-4 text-foreground/70 leading-relaxed">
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

        {/* Feature Highlights */}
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
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-foreground/60 leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background pt-20 pb-12 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold tracking-tight">BabyVibe</span>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">Công ty TNHH Thương Mại Xuất Nhập Khẩu ANC Việt Nam</p>
              <div className="flex items-start gap-3 text-sm text-background/70 leading-relaxed">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Tòa nhà Austnam 109 Trường Chinh, Thành Phố Hà Nội.</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-background/70">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>098.272.9292</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-background/70">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>ancvnsp@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-6">
            <h4 className="font-bold text-lg text-white border-b border-white/10 pb-2 inline-block">Hotline Hỗ Trợ</h4>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Phone className="h-4 w-4" />
                  <span className="font-bold">Chăm sóc khách hàng: 0985.871.001</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-background/50 ml-6 italic">
                  <Clock className="h-3 w-3 mt-0.5" />
                  <span>T2 - T6: 08h30 - 12h00 & 13h00 - 17h30 <br /> Thứ 7: 09h00 - 12h00</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="font-bold">Trung tâm bảo hành: 08.4545.0503</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-background/50 ml-6 italic">
                  <Clock className="h-3 w-3 mt-0.5" />
                  <span>T2 - T6: 08h30 - 12h00 & 13h00 - 17h30 <br /> Thứ 7: 09h00 - 12h00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <h4 className="font-bold text-lg text-white border-b border-white/10 pb-2 inline-block">Khám phá</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="hover:text-primary transition-colors cursor-pointer">Sản phẩm mới</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Thương hiệu</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Cẩm nang làm mẹ</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Về BabyVibe</li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-6">
            <h4 className="font-bold text-lg text-white border-b border-white/10 pb-2 inline-block">Hỗ trợ</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="hover:text-primary transition-colors cursor-pointer">Chính sách bảo hành</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Chính sách đổi trả</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Vận chuyển</li>
              <li className="hover:text-primary transition-colors cursor-pointer">FAQ</li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/40">
          <p>© {new Date().getFullYear()} BabyVibe. Phân phối chính thức bởi ANC Imex Vietnam.</p>
          <div className="flex gap-6">
            <span className="hover:text-primary transition-colors cursor-pointer">Facebook</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Instagram</span>
            <span className="hover:text-primary transition-colors cursor-pointer">TikTok</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
