import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BookOpen, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  cover: string;
  status: 'available' | 'borrowed' | 'reserved';
  category: string;
  year: number;
}

interface BookCardProps {
  book: Book;
  onReserve?: (book: Book) => void;
}

export function BookCard({ book, onReserve }: BookCardProps) {
  const { t } = useTranslation();

  const statusConfig = {
    available: {
      label: t('books.available'),
      variant: 'default' as const,
      icon: CheckCircle,
      className: 'bg-accent text-accent-foreground',
    },
    borrowed: {
      label: t('books.borrowed'),
      variant: 'secondary' as const,
      icon: Clock,
      className: 'bg-muted text-muted-foreground',
    },
    reserved: {
      label: t('books.reserved'),
      variant: 'outline' as const,
      icon: BookOpen,
      className: 'bg-primary/10 text-primary border-primary/30',
    },
  };

  const status = statusConfig[book.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group bg-card rounded-2xl overflow-hidden shadow-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
    >
      {/* Cover Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={book.cover}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <Badge className={`gap-1 ${status.className}`}>
            <StatusIcon className="h-3 w-3" />
            {status.label}
          </Badge>
        </div>

        {/* Quick Action */}
        {book.status === 'available' && (
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button 
              size="sm" 
              className="w-full shadow-lg"
              onClick={() => onReserve?.(book)}
            >
              {t('books.reserve')}
            </Button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <h3 className="font-display font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
          {book.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-1">
          {book.author}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{t(`categories.${book.category}`)}</span>
          <span>{book.year}</span>
        </div>
      </div>
    </motion.div>
  );
}
