import { motion } from 'motion/react';
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ArtCard from '@/components/ArtCard';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { db, collection, query, orderBy, limit, onSnapshot, OperationType, handleFirestoreError } from '@/firebase';
import { Art } from '@/types';

export default function Home() {
  const [featuredArts, setFeaturedArts] = useState<Art[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const path = 'arts';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(4));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const arts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Art));
      setFeaturedArts(arts);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-muted">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/hero/1920/1080?blur=2"
            alt="Hero background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="container relative z-10 px-4 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-4 px-4 py-1 text-sm font-medium bg-primary/10 text-primary border-primary/20">
              Dành riêng cho cộng đồng sinh viên mỹ thuật
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-[0.9]">
              NƠI NGHỆ THUẬT <br />
              <span className="text-primary italic">SINH VIÊN</span> TỎA SÁNG
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Sàn thương mại điện tử C2C giúp sinh viên mua bán và đấu giá các tác phẩm nghệ thuật nguyên bản một cách dễ dàng và an toàn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="h-14 px-8 text-lg font-bold gap-2" render={<Link to="/marketplace" />} nativeButton={false}>
                Khám phá ngay <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold" render={<Link to="/upload" />} nativeButton={false}>
                Bán tranh của bạn
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Sparkles,
              title: "Tác phẩm độc bản",
              description: "Mỗi bức tranh là một câu chuyện riêng biệt từ tâm hồn các nghệ sĩ trẻ."
            },
            {
              icon: TrendingUp,
              title: "Đấu giá sôi nổi",
              description: "Hệ thống đấu giá thời gian thực giúp bạn sở hữu tác phẩm với giá tốt nhất."
            },
            {
              icon: ShieldCheck,
              title: "Giao dịch an toàn",
              description: "Hỗ trợ thanh toán và vận chuyển chuyên nghiệp dành cho tác phẩm nghệ thuật."
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-muted/50 border border-border/50"
            >
              <feature.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black tracking-tight">TÁC PHẨM NỔI BẬT</h2>
            <p className="text-muted-foreground">Những bức tranh đang thu hút nhiều sự quan tâm nhất</p>
          </div>
          <Button variant="ghost" className="gap-2 font-bold" render={<Link to="/marketplace" />} nativeButton={false}>
            Xem tất cả <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-muted animate-pulse rounded-3xl" />
            ))
          ) : featuredArts.length > 0 ? (
            featuredArts.map(art => (
              <ArtCard key={art.id} art={art} />
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              Chưa có tác phẩm nào được đăng tải.
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="bg-primary rounded-[2rem] p-8 md:p-16 text-primary-foreground flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="relative z-10 max-w-xl text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              BẠN LÀ SINH VIÊN <br /> ĐANG TÌM KIẾM CƠ HỘI?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Tham gia cộng đồng ArtStudent ngay hôm nay để giới thiệu tác phẩm của bạn đến với hàng ngàn người yêu nghệ thuật.
            </p>
            <Button size="lg" variant="secondary" className="h-14 px-8 text-lg font-bold" render={<Link to="/register" />} nativeButton={false}>
              Bắt đầu bán ngay
            </Button>
          </div>
          <div className="relative z-10 w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden shadow-2xl rotate-3">
            <img
              src="https://picsum.photos/seed/artist/600/600"
              alt="Artist working"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        </div>
      </section>
    </div>
  );
}
