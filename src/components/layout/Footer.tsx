import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-12 px-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4 space-y-6">
          <div className="flex items-center">
            <div className="relative w-40 h-16">
              <Image 
                src="/logo.png"
                alt="ANC Logo"
                fill
                className="object-contain object-left"
              />
            </div>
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
            <li className="hover:text-primary transition-colors cursor-pointer">Về ANC Việt Nam</li>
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
        <p>© {new Date().getFullYear()} ANC Việt Nam. Phân phối chính thức bởi ANC Imex Vietnam.</p>
        <div className="flex gap-6">
          <span className="hover:text-primary transition-colors cursor-pointer">Facebook</span>
          <span className="hover:text-primary transition-colors cursor-pointer">Instagram</span>
          <span className="hover:text-primary transition-colors cursor-pointer">TikTok</span>
        </div>
      </div>
    </footer>
  );
}
