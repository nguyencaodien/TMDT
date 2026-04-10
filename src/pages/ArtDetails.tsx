import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { MOCK_ARTS } from '@/mockData';
import { Art, Bid } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Gavel, ShoppingCart, Clock, User, Share2, Heart, ArrowLeft, Info, History } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function ArtDetails() {
  const { id } = useParams();
  const [art, setArt] = useState<Art | null>(null);
  const [bidAmount, setBidAmount] = useState<number>(0);
  const [bids, setBids] = useState<Bid[]>([]);

  useEffect(() => {
    const foundArt = MOCK_ARTS.find(a => a.id === id);
    if (foundArt) {
      setArt(foundArt);
      setBidAmount((foundArt.currentBid || foundArt.startingBid || 0) + 50000);
      
      // Mock some bids
      if (foundArt.type === 'auction') {
        setBids([
          { id: 'b1', artId: foundArt.id, bidderId: 'u2', bidderName: 'Trần Thị Bình', amount: foundArt.currentBid || 0, timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
          { id: 'b2', artId: foundArt.id, bidderId: 'u3', bidderName: 'Lê Hoàng Nam', amount: (foundArt.currentBid || 0) - 100000, timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
        ]);
      }
    }
  }, [id]);

  if (!art) return <div className="container mx-auto p-20 text-center">Đang tải...</div>;

  const isAuction = art.type === 'auction';
  const timeLeft = isAuction && art.endTime ? formatDistanceToNow(new Date(art.endTime), { addSuffix: true, locale: vi }) : null;

  const handleBid = () => {
    if (bidAmount <= (art.currentBid || art.startingBid || 0)) {
      toast.error("Giá thầu phải cao hơn giá hiện tại!");
      return;
    }
    toast.success(`Bạn đã đặt giá thầu ${bidAmount.toLocaleString('vi-VN')}đ thành công!`);
    // In real app, update Firebase here
  };

  const handleBuy = () => {
    toast.success(`Đã thêm "${art.title}" vào giỏ hàng!`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" className="mb-6 gap-2" render={<Link to="/marketplace" />} nativeButton={false}>
        <ArrowLeft className="h-4 w-4" /> Quay lại chợ tranh
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="aspect-square rounded-3xl overflow-hidden bg-muted shadow-xl border border-border/50">
            <img 
              src={art.imageUrl} 
              alt={art.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-24 h-24 rounded-xl overflow-hidden border-2 border-transparent hover:border-primary cursor-pointer transition-all flex-shrink-0">
                <img src={art.imageUrl} alt="thumbnail" className="w-full h-full object-cover opacity-70 hover:opacity-100" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Info Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-6"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant={isAuction ? "destructive" : "secondary"} className="px-3 py-1">
                {isAuction ? "Đấu giá trực tiếp" : "Giá cố định"}
              </Badge>
              <Badge variant="outline" className="px-3 py-1">{art.category}</Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">{art.title}</h1>
            <div className="flex items-center gap-4 py-2">
              <div className="flex items-center gap-2">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${art.artistName}`} />
                  <AvatarFallback>{art.artistName[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Nghệ sĩ</p>
                  <p className="font-bold hover:text-primary cursor-pointer transition-colors">{art.artistName}</p>
                </div>
              </div>
              <Separator orientation="vertical" className="h-8" />
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="rounded-full">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <Card className="bg-muted/30 border-none shadow-none rounded-3xl">
            <CardContent className="p-6 space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">
                    {isAuction ? "Giá thầu hiện tại" : "Giá bán niêm yết"}
                  </p>
                  <p className="text-4xl font-black text-primary">
                    {(isAuction ? art.currentBid : art.price)?.toLocaleString('vi-VN')}đ
                  </p>
                </div>
                {isAuction && (
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground font-medium mb-1">Kết thúc sau</p>
                    <div className="flex items-center gap-2 text-destructive font-bold text-lg">
                      <Clock className="h-5 w-5" />
                      <span>{timeLeft}</span>
                    </div>
                  </div>
                )}
              </div>

              {isAuction ? (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">đ</span>
                      <Input 
                        type="number" 
                        className="pl-8 h-12 text-lg font-bold"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(Number(e.target.value))}
                      />
                    </div>
                    <Button className="h-12 px-8 font-bold gap-2" onClick={handleBid}>
                      <Gavel className="h-5 w-5" /> Đặt giá thầu
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground text-center">
                    Bước giá tối thiểu: 50.000đ. Bằng cách đặt giá thầu, bạn đồng ý với các điều khoản của chúng tôi.
                  </p>
                </div>
              ) : (
                <Button className="w-full h-14 text-lg font-bold gap-2" onClick={handleBuy}>
                  <ShoppingCart className="h-6 w-6" /> Mua ngay tác phẩm
                </Button>
              )}
            </CardContent>
          </Card>

          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full grid grid-cols-2 h-12">
              <TabsTrigger value="description" className="gap-2"><Info className="h-4 w-4" /> Mô tả</TabsTrigger>
              <TabsTrigger value="history" className="gap-2"><History className="h-4 w-4" /> {isAuction ? "Lịch sử thầu" : "Chi tiết"}</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="py-4">
              <p className="text-muted-foreground leading-relaxed">
                {art.description}
                <br /><br />
                Tác phẩm được sáng tác trong quá trình học tập tại trường, thể hiện cái nhìn cá nhân về thế giới xung quanh. Sử dụng chất liệu cao cấp đảm bảo độ bền màu theo thời gian.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {art.tags.map(tag => (
                  <Badge key={tag} variant="outline" className="bg-muted/50">#{tag}</Badge>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="history" className="py-4">
              {isAuction ? (
                <ScrollArea className="h-[200px] w-full pr-4">
                  <div className="space-y-4">
                    {bids.map((bid, i) => (
                      <div key={bid.id} className={`flex justify-between items-center p-3 rounded-xl ${i === 0 ? 'bg-primary/5 border border-primary/20' : 'bg-muted/50'}`}>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{bid.bidderName[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-bold">{bid.bidderName} {i === 0 && <Badge className="ml-2 h-4 text-[8px] uppercase">Cao nhất</Badge>}</p>
                            <p className="text-[10px] text-muted-foreground">{formatDistanceToNow(new Date(bid.timestamp), { addSuffix: true, locale: vi })}</p>
                          </div>
                        </div>
                        <p className="font-black text-primary">{bid.amount.toLocaleString('vi-VN')}đ</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              ) : (
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Chất liệu</span>
                    <span className="font-medium">{art.category}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Kích thước</span>
                    <span className="font-medium">60 x 80 cm</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Năm sáng tác</span>
                    <span className="font-medium">2026</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Tình trạng</span>
                    <span className="font-medium">Mới (Nguyên bản)</span>
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
