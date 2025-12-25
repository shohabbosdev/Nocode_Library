import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BookOpen, Users, BookMarked, Sparkles } from 'lucide-react';

const stats = [
  { key: 'totalBooks', value: '5,200+', icon: BookOpen },
  { key: 'activeReaders', value: '1,800+', icon: Users },
  { key: 'booksLoaned', value: '12,500+', icon: BookMarked },
  { key: 'newArrivals', value: '150+', icon: Sparkles },
];

export function StatsSection() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-2xl md:text-3xl font-display font-bold">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {t(`stats.${stat.key}`)}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
