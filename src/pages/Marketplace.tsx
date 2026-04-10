import { useState } from 'react';
import { MOCK_ARTS } from '@/mockData';
import ArtCard from '@/components/ArtCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Marketplace() {
  const [filter, setFilter] = useState<'all' | 'fixed' | 'auction'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const categories = ['Tất cả', 'Sơn dầu', 'Màu nước', 'Trừu tượng', 'Ký họa', 'Điêu khắc', 'Kỹ thuật số'];

  const filteredArts = MOCK_ARTS.filter(art => {
    const matchesType = filter === 'all' || art.type === filter;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         art.artistName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Tất cả' || art.category === selectedCategory;
    return matchesType && matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight">CHỢ TRANH</h1>
            <p className="text-muted-foreground">Khám phá hàng ngàn tác phẩm từ các nghệ sĩ sinh viên</p>
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Tìm kiếm..." 
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
            <Tabs defaultValue="all" className="w-full md:w-auto" onValueChange={(v) => setFilter(v as any)}>
              <TabsList>
                <TabsTrigger value="all">Tất cả</TabsTrigger>
                <TabsTrigger value="fixed">Giá cố định</TabsTrigger>
                <TabsTrigger value="auction">Đấu giá</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              {categories.map(cat => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  size="sm"
                  className="rounded-full whitespace-nowrap"
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground font-medium">
              Hiển thị <span className="text-foreground">{filteredArts.length}</span> tác phẩm
            </p>
          </div>

          {filteredArts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredArts.map(art => (
                <ArtCard key={art.id} art={art} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="bg-muted p-6 rounded-full mb-4">
                <Search className="h-10 w-10 text-muted-foreground opacity-50" />
              </div>
              <h3 className="text-xl font-bold">Không tìm thấy kết quả</h3>
              <p className="text-muted-foreground max-w-xs mx-auto">
                Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc để tìm thấy tác phẩm ưng ý.
              </p>
              <Button 
                variant="link" 
                onClick={() => {
                  setSearchQuery('');
                  setFilter('all');
                  setSelectedCategory('Tất cả');
                }}
              >
                Xóa tất cả bộ lọc
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
