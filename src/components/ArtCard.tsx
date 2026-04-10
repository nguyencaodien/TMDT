import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Gavel, ShoppingCart, Clock } from 'lucide-react';
import { Art } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';

interface ArtCardProps {
  art: Art;
  key?: string | number;
}

export default function ArtCard({ art }: ArtCardProps) {
  const isAuction = art.type === 'auction';
  const timeLeft = isAuction && art.endTime ? formatDistanceToNow(new Date(art.endTime), { addSuffix: true, locale: vi }) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden h-full flex flex-col group border-none shadow-sm hover:shadow-md transition-shadow">
        <Link to={`/art/${art.id}`} className="relative aspect-[4/3] overflow-hidden">
          <img
            src={art.imageUrl}
            alt={art.title}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-2 right-2 flex gap-2">
            <Badge variant={isAuction ? "destructive" : "secondary"} className="font-semibold">
              {isAuction ? "Đấu giá" : "Giá cố định"}
            </Badge>
          </div>
        </Link>
        <CardHeader className="p-4 pb-2">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">
              {art.title}
            </h3>
          </div>
          <p className="text-sm text-muted-foreground">bởi {art.artistName}</p>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex-grow">
          <div className="mt-2 flex flex-wrap gap-1">
            {art.tags.slice(0, 3).map(tag => (
              <span key={tag} className="text-[10px] uppercase tracking-wider text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                #{tag}
              </span>
            ))}
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex flex-col gap-3">
          <div className="flex justify-between items-end w-full">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                {isAuction ? "Giá hiện tại" : "Giá bán"}
              </p>
              <p className="text-xl font-black text-primary">
                {(isAuction ? art.currentBid : art.price)?.toLocaleString('vi-VN')}đ
              </p>
            </div>
            {isAuction && (
              <div className="flex items-center gap-1 text-xs text-destructive font-medium">
                <Clock className="h-3 w-3" />
                <span>{timeLeft}</span>
              </div>
            )}
          </div>
          <Button className="w-full gap-2" variant={isAuction ? "outline" : "default"}>
            {isAuction ? (
              <>
                <Gavel className="h-4 w-4" /> Đấu giá ngay
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" /> Mua ngay
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
