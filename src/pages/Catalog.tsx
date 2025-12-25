import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, Filter, Grid, List, SlidersHorizontal } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BookCard, Book } from '@/components/BookCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Extended sample books data
const allBooks: Book[] = [
  {
    id: '1',
    title: "O'tkan kunlar",
    author: 'Abdulla Qodiriy',
    isbn: '978-9943-00-123-4',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop',
    status: 'available',
    category: 'fiction',
    year: 1926,
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    isbn: '978-0735211292',
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop',
    status: 'available',
    category: 'science',
    year: 2018,
  },
  {
    id: '3',
    title: 'Война и мир',
    author: 'Лев Толстой',
    isbn: '978-5-17-090123-4',
    cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop',
    status: 'borrowed',
    category: 'fiction',
    year: 1869,
  },
  {
    id: '4',
    title: 'Dasturlash asoslari',
    author: 'Mahmud Xolmatov',
    isbn: '978-9943-00-456-7',
    cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop',
    status: 'available',
    category: 'technology',
    year: 2023,
  },
  {
    id: '5',
    title: 'Temur tuzuklari',
    author: 'Amir Temur',
    isbn: '978-9943-00-789-0',
    cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300&h=400&fit=crop',
    status: 'reserved',
    category: 'history',
    year: 1400,
  },
  {
    id: '6',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0132350884',
    cover: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=300&h=400&fit=crop',
    status: 'available',
    category: 'technology',
    year: 2008,
  },
  {
    id: '7',
    title: "Boburnoma",
    author: 'Zahiriddin Muhammad Bobur',
    isbn: '978-9943-00-111-2',
    cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop',
    status: 'available',
    category: 'history',
    year: 1530,
  },
  {
    id: '8',
    title: 'The Art of War',
    author: 'Sun Tzu',
    isbn: '978-1590302255',
    cover: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=300&h=400&fit=crop',
    status: 'borrowed',
    category: 'philosophy',
    year: -500,
  },
];

const categories = [
  'all',
  'fiction',
  'science',
  'history',
  'technology',
  'art',
  'philosophy',
  'children',
  'academic',
];

const Catalog = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('title');

  const filteredBooks = useMemo(() => {
    let result = [...allBooks];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.isbn.includes(query)
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter((book) => book.category === selectedCategory);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          return a.author.localeCompare(b.author);
        case 'year':
          return b.year - a.year;
        default:
          return 0;
      }
    });

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-secondary/30 py-12 border-b border-border/40">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl"
            >
              <h1 className="font-display text-4xl font-bold mb-4">
                {t('common.catalog')}
              </h1>
              <p className="text-muted-foreground">
                {t('catalog.subtitle')}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters & Search */}
        <section className="sticky top-16 z-40 bg-background/80 backdrop-blur-xl border-b border-border/40 py-4">
          <div className="container">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t('common.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-secondary/50 border-transparent focus:border-primary/50"
                />
              </div>

              {/* Category Filter */}
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-[180px] bg-secondary/50 border-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder={t('catalog.categoryPlaceholder')} />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat === 'all' ? 'Barchasi' : t(`categories.${cat}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full md:w-[150px] bg-secondary/50 border-transparent">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  <SelectValue placeholder={t('catalog.sortPlaceholder')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="title">{t('catalog.sortByTitle')}</SelectItem>
                  <SelectItem value="author">{t('catalog.sortByAuthor')}</SelectItem>
                  <SelectItem value="year">{t('catalog.sortByYear')}</SelectItem>
                </SelectContent>
              </Select>

              {/* View Mode Toggle */}
              <div className="flex gap-1 p-1 bg-secondary/50 rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                  className="h-8 w-8"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                  className="h-8 w-8"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Active Filters */}
            {(searchQuery || selectedCategory !== 'all') && (
              <div className="flex flex-wrap gap-2 mt-4">
                {searchQuery && (
                  <Badge variant="secondary" className="gap-1">
                    {t('catalog.searchFilter', { query: searchQuery })}
                    <button
                      onClick={() => setSearchQuery('')}
                      className="ml-1 hover:text-destructive"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {selectedCategory !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    {t(`categories.${selectedCategory}`)}
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className="ml-1 hover:text-destructive"
                    >
                      ×
                    </button>
                  </Badge>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Results */}
        <section className="py-8">
          <div className="container">
            {/* Results Count */}
            <p className="text-sm text-muted-foreground mb-6">
              {t('catalog.booksFound', { count: filteredBooks.length })}
            </p>

            {/* Books Grid/List */}
            {filteredBooks.length > 0 ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                    : 'flex flex-col gap-4'
                }
              >
                {filteredBooks.map((book, index) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <BookCard book={book} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">
                  {t('catalog.noBooksFound')}
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                >
                  {t('catalog.clearFilters')}
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Catalog;
