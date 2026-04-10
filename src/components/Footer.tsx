import { Link } from 'react-router-dom';
import { Palette, Github, Twitter, Instagram, Mail } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
              <Palette className="h-8 w-8 text-primary" />
              <span>ArtStudent</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Nền tảng thương mại điện tử C2C kết nối các nghệ sĩ sinh viên với những người yêu nghệ thuật. Mua bán và đấu giá tranh nguyên bản an toàn, dễ dàng.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest">Khám phá</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/marketplace" className="text-muted-foreground hover:text-primary transition-colors">Chợ tranh</Link></li>
              <li><Link to="/auctions" className="text-muted-foreground hover:text-primary transition-colors">Đấu giá trực tiếp</Link></li>
              <li><Link to="/artists" className="text-muted-foreground hover:text-primary transition-colors">Nghệ sĩ nổi bật</Link></li>
              <li><Link to="/categories" className="text-muted-foreground hover:text-primary transition-colors">Thể loại</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest">Hỗ trợ</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/help" className="text-muted-foreground hover:text-primary transition-colors">Trung tâm trợ giúp</Link></li>
              <li><Link to="/shipping" className="text-muted-foreground hover:text-primary transition-colors">Vận chuyển & Giao nhận</Link></li>
              <li><Link to="/safety" className="text-muted-foreground hover:text-primary transition-colors">An toàn giao dịch</Link></li>
              <li><Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors">Điều khoản sử dụng</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest">Bản tin</h4>
            <p className="text-sm text-muted-foreground mb-4">Đăng ký để nhận thông tin về các bộ sưu tập mới nhất.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email của bạn" 
                className="bg-background border rounded-lg px-3 py-2 text-sm flex-1 focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="bg-primary text-primary-foreground rounded-lg px-4 py-2 text-sm font-bold hover:opacity-90 transition-opacity">
                Gửi
              </button>
            </div>
          </div>
        </div>
        
        <Separator className="mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2026 ArtStudent Marketplace. Được phát triển bởi cộng đồng sinh viên mỹ thuật.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-primary transition-colors">Chính sách bảo mật</Link>
            <Link to="/cookies" className="hover:text-primary transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
