import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, ShieldCheck, Heart, ShoppingBag } from "lucide-react";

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

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative px-4 pt-20 pb-24 md:pt-32 md:pb-36 bg-gradient-to-b from-primary/10 to-background overflow-hidden">
          <div className="container mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6 text-center md:text-left z-10">
              <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-none px-3 py-1 text-sm rounded-full">
                🌿 100% Organic & Tự nhiên
              </Badge>
              <h1 className="text-4xl md:text-6xl font-extrabold text-foreground tracking-tight">
                Chăm sóc bé yêu <br className="hidden md:block" />
                <span className="text-primary">an toàn và trọn vẹn</span>
              </h1>
              <p className="text-lg text-foreground/70 max-w-lg mx-auto md:mx-0">
                BabyVibe mang đến các sản phẩm mẹ và bé chuẩn hữu cơ, chứng nhận quốc tế. Để hành trình làm mẹ thêm nhẹ nhàng và an tâm tuyệt đối.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <Button size="lg" className="bg-action text-action-foreground hover:bg-action/90 rounded-full px-8 text-base shadow-lg shadow-action/20">
                  Mua sắm ngay
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 text-base border-primary/20 hover:bg-primary/10">
                  Tìm hiểu thêm
                </Button>
              </div>
            </div>
            <div className="flex-1 relative w-full max-w-md md:max-w-xl aspect-square z-10">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl opacity-50 animate-pulse"></div>
              {/* Replace with actual high quality image later */}
              <div className="relative w-full h-full bg-primary/10 rounded-3xl border border-primary/20 flex items-center justify-center overflow-hidden shadow-2xl">
                <Leaf className="h-32 w-32 text-primary/40" />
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
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 px-4 bg-background">
          <div className="container mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl font-bold text-foreground">Danh mục nổi bật</h2>
              <p className="text-foreground/60 max-w-2xl mx-auto">Khám phá các sản phẩm thiết yếu được lựa chọn kỹ lưỡng, đảm bảo an toàn tuyệt đối cho làn da mỏng manh và sức khỏe của bé.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Bỉm tã hữu cơ", desc: "Thấm hút tốt, mềm mại, chống hăm", icon: "🍼", color: "bg-blue-50" },
                { title: "Sữa công thức", desc: "Đầy đủ dưỡng chất, dễ tiêu hóa", icon: "🥛", color: "bg-orange-50" },
                { title: "Quần áo sơ sinh", desc: "100% cotton tự nhiên, thoáng mát", icon: "👕", color: "bg-green-50" },
              ].map((cat, i) => (
                <Card key={i} className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-none bg-white shadow-md overflow-hidden">
                  <div className={`h-40 ${cat.color} flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500`}>
                    {cat.icon}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl text-center group-hover:text-primary transition-colors">{cat.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center text-foreground/60">
                    {cat.desc}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="py-20 px-4 bg-primary/5">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-4 flex flex-col items-center">
                <div className="h-16 w-16 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold">Chất lượng hàng đầu</h3>
                <p className="text-foreground/60">100% sản phẩm có nguồn gốc rõ ràng, đạt chứng nhận quốc tế.</p>
              </div>
              <div className="space-y-4 flex flex-col items-center">
                <div className="h-16 w-16 bg-highlight/20 rounded-full flex items-center justify-center text-highlight-foreground">
                  <Leaf className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold">Thân thiện môi trường</h3>
                <p className="text-foreground/60">Bao bì phân hủy sinh học, quy trình sản xuất xanh và sạch.</p>
              </div>
              <div className="space-y-4 flex flex-col items-center">
                <div className="h-16 w-16 bg-action/10 rounded-full flex items-center justify-center text-action">
                  <Heart className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold">Chăm sóc tận tâm</h3>
                <p className="text-foreground/60">Hỗ trợ tư vấn 24/7 bởi các chuyên gia dinh dưỡng và nhi khoa.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">BabyVibe</span>
            </div>
            <p className="text-sm text-background/70">Nền tảng thương mại điện tử đồ mẹ và bé chuẩn hữu cơ cao cấp.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Về chúng tôi</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Câu chuyện BabyVibe</li>
              <li>Chứng nhận chất lượng</li>
              <li>Blog làm mẹ</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Hỗ trợ khách hàng</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Chính sách đổi trả</li>
              <li>Hướng dẫn mua hàng</li>
              <li>Câu hỏi thường gặp</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Kết nối</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Facebook</li>
              <li>Instagram</li>
              <li>Tiktok</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto mt-12 pt-8 border-t border-background/20 text-center text-sm text-background/50">
          © {new Date().getFullYear()} BabyVibe. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
