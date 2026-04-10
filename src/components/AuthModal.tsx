import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Palette, Mail, Lock, Chrome } from 'lucide-react';
import { toast } from 'sonner';
import { auth, googleProvider, signInWithPopup } from '@/firebase';

export default function AuthModal({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [isOpen, setIsOpen] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Đăng nhập bằng Google thành công!");
      setIsOpen(false);
    } catch (error) {
      console.error("Google Login Error:", error);
      toast.error("Lỗi đăng nhập bằng Google.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info("Tính năng đăng nhập bằng email đang được phát triển. Vui lòng sử dụng Google.");
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger render={<span>{children}</span>} />
      <DialogContent className="sm:max-w-[400px] rounded-[2rem]">
        <DialogHeader className="items-center text-center">
          <div className="bg-primary/10 p-3 rounded-2xl mb-2">
            <Palette className="h-8 w-8 text-primary" />
          </div>
          <DialogTitle className="text-2xl font-black tracking-tight">
            {mode === 'login' ? "Chào mừng trở lại!" : "Tham gia ArtStudent"}
          </DialogTitle>
          <DialogDescription>
            {mode === 'login' 
              ? "Đăng nhập để tiếp tục khám phá và đấu giá tranh." 
              : "Tạo tài khoản để bắt đầu bán và mua tranh nghệ thuật."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email sinh viên</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="email" type="email" placeholder="name@student.edu.vn" className="pl-10" required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Mật khẩu</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="password" type="password" className="pl-10" required />
            </div>
          </div>

          <Button type="submit" className="w-full font-bold h-11">
            {mode === 'login' ? "Đăng nhập" : "Đăng ký ngay"}
          </Button>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Hoặc tiếp tục với</span>
            </div>
          </div>

          <Button type="button" variant="outline" className="w-full gap-2 h-11 font-bold" onClick={handleGoogleLogin}>
            <Chrome className="h-4 w-4" /> Google
          </Button>
        </form>

        <div className="text-center text-sm">
          <span className="text-muted-foreground">
            {mode === 'login' ? "Chưa có tài khoản?" : "Đã có tài khoản?"}
          </span>{" "}
          <button 
            className="text-primary font-bold hover:underline"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          >
            {mode === 'login' ? "Đăng ký" : "Đăng nhập"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
