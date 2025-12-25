import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { BookCard, Book } from '@/components/BookCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Sample featured books data
const featuredBooks: Book[] = [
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
];

export function FeaturedBooks() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-secondary/20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
                {t('featuredBooks.title')}
              </h2>
              <p className="text-muted-foreground">
                {t('featuredBooks.subtitle')}
              </p>
            </div>
          </div>
          <Button asChild variant="ghost" className="hidden sm:flex gap-2">
            <Link to="/catalog">
              {t('featuredBooks.viewAll')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBooks.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <BookCard book={book} />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button asChild variant="outline" className="gap-2">
            <Link to="/catalog">
              {t('featuredBooks.viewAll')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
