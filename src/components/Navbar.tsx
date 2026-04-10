import { Link } from 'react-router-dom';
import { Palette, ShoppingBag, Gavel, User, PlusCircle, Search, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AuthModal from './AuthModal';
import { useAuth } from '@/AuthContext';
import { auth, signOut } from '@/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from 'sonner';

export default function Navbar() {
  const { user, loading } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Đã đăng xuất.");
    } catch (error) {
      toast.error("Lỗi khi đăng xuất.");
    }
  };
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
          <Palette className="h-8 w-8 text-primary" />
          <span>ArtStudent</span>
        </Link>

        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Tìm kiếm tranh, nghệ sĩ..."
              className="w-full pl-9 bg-muted/50 border-none focus-visible:ring-1"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/marketplace" className="hidden sm:flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
            <ShoppingBag className="h-4 w-4" />
            Chợ Tranh
          </Link>
          <Link to="/auctions" className="hidden sm:flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
            <Gavel className="h-4 w-4" />
            Đấu Giá
          </Link>
          
          {user ? (
            <>
              <Button variant="ghost" size="icon" render={<Link to="/upload" />} nativeButton={false}>
                <PlusCircle className="h-5 w-5" />
              </Button>
              <Link to="/profile">
                <Avatar className="h-8 w-8 border border-border">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleLogout} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                <LogOut className="h-5 w-5" />
              </Button>
            </>
          ) : (
            <AuthModal>
              <Button size="sm" className="hidden sm:flex font-bold">
                Đăng nhập
              </Button>
            </AuthModal>
          )}
        </div>
      </div>
    </nav>
  );
}
