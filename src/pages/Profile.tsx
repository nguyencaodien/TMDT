import { useState } from 'react';
import { MOCK_ARTS } from '@/mockData';
import ArtCard from '@/components/ArtCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Settings, LogOut, MapPin, GraduationCap, Calendar, Heart, Gavel, ShoppingBag, Palette } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '@/AuthContext';
import { auth, signOut } from '@/firebase';
import { toast } from 'sonner';

export default function Profile() {
  const { user, loading } = useAuth();
  const userListings = MOCK_ARTS.filter(art => art.artistId === user?.id);
  const userBids = MOCK_ARTS.filter(art => art.type === 'auction').slice(0, 2);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Đã đăng xuất.");
    } catch (error) {
      toast.error("Lỗi khi đăng xuất.");
    }
  };

  if (loading) return <div className="container mx-auto p-20 text-center">Đang tải hồ sơ...</div>;
  if (!user) return <div className="container mx-auto p-20 text-center">Vui lòng đăng nhập để xem hồ sơ.</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar: User Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden bg-muted/20">
            <div className="h-24 bg-primary/10 w-full" />
            <CardContent className="px-6 pb-8 -mt-12 text-center">
              <Avatar className="h-24 w-24 mx-auto border-4 border-background shadow-lg mb-4">
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-black tracking-tight">{user.name}</h2>
              <p className="text-muted-foreground text-sm mb-4">{user.email}</p>
              
              <div className="flex flex-col gap-3 text-left bg-background/50 p-4 rounded-2xl border border-border/50">
                <div className="flex items-center gap-2 text-sm">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <span>{user.university || "Chưa cập nhật trường"}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Việt Nam</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <Button variant="outline" className="gap-2 rounded-xl">
                  <Settings className="h-4 w-4" /> Cài đặt
                </Button>
                <Button variant="ghost" className="gap-2 rounded-xl text-destructive hover:bg-destructive/10" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" /> Đăng xuất
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-none shadow-sm bg-muted/20">
            <CardHeader>
              <CardTitle className="text-lg">Thống kê</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Tác phẩm đã bán</span>
                <Badge variant="secondary">12</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Đánh giá</span>
                <div className="flex items-center gap-1">
                  <span className="font-bold">4.9</span>
                  <span className="text-yellow-500">★</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Người theo dõi</span>
                <span className="font-bold">156</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content: Tabs */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="listings" className="w-full">
            <TabsList className="w-full justify-start h-14 bg-transparent border-b rounded-none gap-8 px-0">
              <TabsTrigger 
                value="listings" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full px-2 gap-2 text-lg font-bold"
              >
                <Palette className="h-5 w-5" /> Tác phẩm của tôi
              </TabsTrigger>
              <TabsTrigger 
                value="bids" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full px-2 gap-2 text-lg font-bold"
              >
                <Gavel className="h-5 w-5" /> Đang đấu giá
              </TabsTrigger>
              <TabsTrigger 
                value="purchases" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full px-2 gap-2 text-lg font-bold"
              >
                <ShoppingBag className="h-5 w-5" /> Đã mua
              </TabsTrigger>
              <TabsTrigger 
                value="favorites" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-full px-2 gap-2 text-lg font-bold"
              >
                <Heart className="h-5 w-5" /> Yêu thích
              </TabsTrigger>
            </TabsList>

            <TabsContent value="listings" className="py-8">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {userListings.map(art => (
                  <ArtCard key={art.id} art={art} />
                ))}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="border-2 border-dashed rounded-3xl flex flex-col items-center justify-center p-8 text-center bg-muted/10 hover:bg-muted/30 transition-colors cursor-pointer"
                >
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <Palette className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg">Đăng tác phẩm mới</h3>
                  <p className="text-sm text-muted-foreground mt-2">Tiếp tục hành trình nghệ thuật của bạn</p>
                </motion.div>
              </div>
            </TabsContent>

            <TabsContent value="bids" className="py-8">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {userBids.map(art => (
                  <ArtCard key={art.id} art={art} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="purchases" className="py-20 text-center">
              <div className="max-w-xs mx-auto space-y-4">
                <div className="bg-muted p-6 rounded-full inline-block">
                  <ShoppingBag className="h-10 w-10 text-muted-foreground opacity-50" />
                </div>
                <h3 className="text-xl font-bold">Chưa có đơn hàng nào</h3>
                <p className="text-muted-foreground">Bạn chưa mua tác phẩm nào. Hãy khám phá chợ tranh để tìm thấy bức họa ưng ý nhé!</p>
                <Button className="font-bold">Khám phá ngay</Button>
              </div>
            </TabsContent>

            <TabsContent value="favorites" className="py-20 text-center">
              <div className="max-w-xs mx-auto space-y-4">
                <div className="bg-muted p-6 rounded-full inline-block">
                  <Heart className="h-10 w-10 text-muted-foreground opacity-50" />
                </div>
                <h3 className="text-xl font-bold">Danh sách yêu thích trống</h3>
                <p className="text-muted-foreground">Lưu lại những tác phẩm bạn yêu thích để dễ dàng theo dõi sau này.</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
