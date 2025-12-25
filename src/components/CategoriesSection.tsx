import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Atom, 
  History, 
  Cpu, 
  Palette, 
  Brain, 
  Baby, 
  GraduationCap 
} from 'lucide-react';

const categories = [
  { key: 'fiction', icon: BookOpen, color: 'from-amber-500 to-orange-600' },
  { key: 'science', icon: Atom, color: 'from-blue-500 to-cyan-600' },
  { key: 'history', icon: History, color: 'from-stone-500 to-stone-700' },
  { key: 'technology', icon: Cpu, color: 'from-violet-500 to-purple-600' },
  { key: 'art', icon: Palette, color: 'from-pink-500 to-rose-600' },
  { key: 'philosophy', icon: Brain, color: 'from-teal-500 to-emerald-600' },
  { key: 'children', icon: Baby, color: 'from-yellow-400 to-orange-500' },
  { key: 'academic', icon: GraduationCap, color: 'from-indigo-500 to-blue-600' },
];

export function CategoriesSection() {
  const { t } = useTranslation();

  return (
    <section className="py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            {t('categories.title')}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t('categories.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link
                  to={`/catalog?category=${category.key}`}
                  className="group block relative overflow-hidden rounded-2xl aspect-square"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="relative h-full flex flex-col items-center justify-center text-white p-4">
                    <Icon className="h-10 w-10 md:h-12 md:w-12 mb-3 group-hover:scale-110 transition-transform" />
                    <span className="font-display font-semibold text-sm md:text-base text-center">
                      {t(`categories.${category.key}`)}
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
