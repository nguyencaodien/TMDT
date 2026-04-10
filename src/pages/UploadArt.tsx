import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Upload, Image as ImageIcon, X, Info, Gavel, ShoppingCart, CheckCircle2, PlusCircle } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

export default function UploadArt() {
  const navigate = useNavigate();
  const [type, setType] = useState<'fixed' | 'auction'>('fixed');
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageUpload = () => {
    // Mock image upload
    const newImage = `https://picsum.photos/seed/${Date.now()}/800/600`;
    setImages([...images, newImage]);
    toast.success("Đã tải ảnh lên thành công!");
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Tác phẩm của bạn đã được đăng tải thành công!");
      navigate('/marketplace');
    }, 2000);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-black tracking-tight mb-2">ĐĂNG TÁC PHẨM MỚI</h1>
        <p className="text-muted-foreground italic">Chia sẻ tâm huyết của bạn với cộng đồng yêu nghệ thuật</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Image Upload */}
        <div className="md:col-span-1 space-y-6">
          <Card className="border-dashed border-2 bg-muted/30 overflow-hidden">
            <CardContent className="p-0">
              {images.length > 0 ? (
                <div className="relative aspect-square">
                  <img src={images[0]} alt="Main" className="w-full h-full object-cover" />
                  <Button 
                    variant="destructive" 
                    size="icon" 
                    className="absolute top-2 right-2 h-8 w-8 rounded-full"
                    onClick={() => removeImage(0)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div 
                  className="aspect-square flex flex-col items-center justify-center p-8 text-center cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={handleImageUpload}
                >
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <Upload className="h-8 w-8 text-primary" />
                  </div>
                  <p className="font-bold">Tải ảnh chính</p>
                  <p className="text-xs text-muted-foreground mt-2">Định dạng JPG, PNG. Tối đa 5MB.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid grid-cols-3 gap-2">
            {images.slice(1).map((img, i) => (
              <div key={i} className="relative aspect-square rounded-lg overflow-hidden border bg-muted">
                <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover" />
                <button 
                  className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-0.5"
                  onClick={() => removeImage(i + 1)}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            {images.length < 4 && (
              <button 
                type="button"
                className="aspect-square rounded-lg border-2 border-dashed flex items-center justify-center hover:bg-muted transition-colors"
                onClick={handleImageUpload}
              >
                <PlusCircle className="h-5 w-5 text-muted-foreground" />
              </button>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex gap-3">
            <Info className="h-5 w-5 text-blue-500 shrink-0" />
            <p className="text-xs text-blue-700 leading-relaxed">
              <strong>Mẹo:</strong> Chụp ảnh dưới ánh sáng tự nhiên và từ nhiều góc độ để người mua dễ dàng hình dung tác phẩm.
            </p>
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="md:col-span-2 space-y-8">
          <Card className="rounded-3xl shadow-sm border-none bg-muted/20">
            <CardHeader>
              <CardTitle>Thông tin cơ bản</CardTitle>
              <CardDescription>Mô tả chi tiết giúp tác phẩm của bạn dễ dàng được tìm thấy hơn.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="font-bold">Tên tác phẩm</Label>
                <Input id="title" placeholder="Ví dụ: Hoàng hôn trên phố" required className="h-12" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category" className="font-bold">Chất liệu / Thể loại</Label>
                  <Input id="category" placeholder="Sơn dầu, Màu nước..." required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tags" className="font-bold">Tags (cách nhau bằng dấu phẩy)</Label>
                  <Input id="tags" placeholder="phong canh, sinh vien..." />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="font-bold">Mô tả câu chuyện của bạn</Label>
                <Textarea 
                  id="description" 
                  placeholder="Chia sẻ về cảm hứng sáng tác, ý nghĩa của bức tranh..." 
                  className="min-h-[150px] resize-none"
                  required
                />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-sm border-none bg-muted/20">
            <CardHeader>
              <CardTitle>Hình thức bán</CardTitle>
              <CardDescription>Chọn cách bạn muốn giao dịch tác phẩm này.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="fixed" className="w-full" onValueChange={(v) => setType(v as any)}>
                <TabsList className="grid w-full grid-cols-2 h-14 mb-6">
                  <TabsTrigger value="fixed" className="gap-2 text-lg font-bold">
                    <ShoppingCart className="h-5 w-5" /> Bán giá cố định
                  </TabsTrigger>
                  <TabsTrigger value="auction" className="gap-2 text-lg font-bold">
                    <Gavel className="h-5 w-5" /> Đấu giá
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="fixed" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="price" className="font-bold">Giá bán mong muốn (VNĐ)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">đ</span>
                      <Input id="price" type="number" placeholder="500.000" className="pl-8 h-12 text-lg font-bold" />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="auction" className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startingBid" className="font-bold">Giá khởi điểm (VNĐ)</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">đ</span>
                        <Input id="startingBid" type="number" placeholder="200.000" className="pl-8 h-12 text-lg font-bold" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="duration" className="font-bold">Thời gian đấu giá</Label>
                      <Input id="duration" type="number" placeholder="Số ngày (ví dụ: 3)" className="h-12" />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <div className="flex items-center gap-4 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              className="h-14 px-8 font-bold"
              onClick={() => navigate(-1)}
            >
              Hủy bỏ
            </Button>
            <Button 
              type="submit" 
              className="flex-1 h-14 text-lg font-bold gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Đang xử lý..."
              ) : (
                <>
                  <CheckCircle2 className="h-6 w-6" /> Đăng tác phẩm ngay
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
