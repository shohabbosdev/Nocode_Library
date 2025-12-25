import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Trophy, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const contestBooks = [
  {
    id: '1',
    title: "Kelajak orzusi",
    author: 'Anvar Obidjon',
    cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=200&h=280&fit=crop',
    rank: 1,
  },
  {
    id: '2',
    title: "Shum bola",
    author: "G'afur G'ulom",
    cover: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=200&h=280&fit=crop',
    rank: 2,
  },
  {
    id: '3',
    title: "Yulduzli tunlar",
    author: "Pirimqul Qodirov",
    cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=280&fit=crop',
    rank: 3,
  },
];

export function SpecialCollections() {
  const { t } = useTranslation();

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="p-2 rounded-xl bg-gold/20">
            <Trophy className="h-6 w-6 text-gold" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            {t('specialCollections.title')}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground mb-10 max-w-xl"
        >
          {t('specialCollections.subtitle')}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {contestBooks.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50 hover:border-gold/30 transition-all hover:shadow-lg">
                <div className="flex gap-4">
                  {/* Rank Badge */}
                  <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-gold text-foreground flex items-center justify-center font-display font-bold shadow-lg">
                    {book.rank}
                  </div>
                  
                  {/* Book Cover */}
                  <div className="w-20 h-28 rounded-lg overflow-hidden shadow-book flex-shrink-0">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Book Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-lg line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {book.author}
                    </p>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-gold text-gold"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button asChild variant="outline" className="gap-2">
            <Link to="/collections">
              {t('specialCollections.viewAll')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
