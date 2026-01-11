import { useState, useEffect } from 'react';
import { Filter, Bot, Sparkles, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Header } from '@/components/layout/Header';
import { FilterSidebar } from '@/components/filters/FilterSidebar';
import { SearchBar } from '@/components/filters/SearchBar';
import { ToolCard } from '@/components/tools/ToolCard';
import { useApp } from '@/context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Index() {
  const { getFilteredTools, filters } = useApp();
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const filteredTools = getFilteredTools();
  const activeFiltersCount =
    filters.categories.length +
    filters.pricingModels.length +
    (filters.minRating > 0 ? 1 : 0);

  // Hero slides
  const heroSlides = [
    {
      title: 'Discover the Best AI Tools',
      subtitle:
        'Explore, compare, and review AI tools trusted by organizations worldwide.',
      badge: { icon: <Sparkles className="h-4 w-4 animate-pulse" />, text: 'Discover AI' },
      stats: [
        { icon: <Bot className="h-5 w-5 text-cyan-400 animate-bounce" />, text: '100+ AI Tools' },
        { icon: <Shield className="h-5 w-5 text-purple-400 animate-bounce" />, text: 'Verified Reviews' },
        { icon: <Zap className="h-5 w-5 text-pink-400 animate-bounce" />, text: 'Real-time Updates' },
      ],
    },
    {
      title: 'Optimize Your Workflow',
      subtitle: 'Use AI to automate repetitive tasks and improve productivity.',
      badge: { icon: <Zap className="h-4 w-4 animate-pulse" />, text: 'Automate Tasks' },
      stats: [
        { icon: <Bot className="h-5 w-5 text-cyan-400 animate-bounce" />, text: 'AI Assistants' },
        { icon: <Shield className="h-5 w-5 text-purple-400 animate-bounce" />, text: 'Secure AI' },
        { icon: <Sparkles className="h-5 w-5 text-pink-400 animate-bounce" />, text: 'AI Magic' },
      ],
    },
    {
      title: 'Community Ratings',
      subtitle: 'See what professionals think about AI tools before you decide.',
      badge: { icon: <Shield className="h-4 w-4 animate-pulse" />, text: 'Trusted Reviews' },
      stats: [
        { icon: <Bot className="h-5 w-5 text-cyan-400 animate-bounce" />, text: 'Community Rated' },
        { icon: <Shield className="h-5 w-5 text-purple-400 animate-bounce" />, text: 'Verified Feedback' },
        { icon: <Zap className="h-5 w-5 text-pink-400 animate-bounce" />, text: 'Real-time Updates' },
      ],
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-swipe every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 1000 : -1000, opacity: 1 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -1000 : 1000, opacity: 1 }),
  };

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden text-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Floating Blobs */}
        <div className="absolute inset-0">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 opacity-40 blur-3xl animate-blob"></div>
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 opacity-40 blur-3xl animate-blob animation-delay-2000"></div>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full h-96">
          <AnimatePresence initial={false} custom={1}>
            <motion.div
              key={currentSlide}
              variants={variants}
              custom={1}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'tween', duration: 0.8, ease: 'easeInOut' }}
              className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center"
            >
              {/* Slide Content */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/80 backdrop-blur-md justify-center">
                {heroSlides[currentSlide].badge.icon}
                {heroSlides[currentSlide].badge.text}
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-center">
                {heroSlides[currentSlide].title}
              </h1>

              <p className="mt-4 text-white/70 max-w-xl text-center">
                {heroSlides[currentSlide].subtitle}
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-4">
                {heroSlides[currentSlide].stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-xl backdrop-blur-md hover:scale-105 transition-transform"
                  >
                    {stat.icon} {stat.text}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Main Content */}
      <main className="container py-8 relative z-10">
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Sidebar */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-24 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-5 hover:shadow-xl transition-all duration-500">
              <FilterSidebar />
            </div>
          </aside>

          {/* Tools Content */}
          <div className="flex-1">
            <div className="mb-6 flex gap-3">
              <SearchBar className="flex-1" />
              <Sheet open={filterSheetOpen} onOpenChange={setFilterSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="gap-2 lg:hidden">
                    <Filter className="h-4 w-4" />
                    Filters
                    {activeFiltersCount > 0 && (
                      <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                        {activeFiltersCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-6">
                  <FilterSidebar onClose={() => setFilterSheetOpen(false)} />
                </SheetContent>
              </Sheet>
            </div>

            <div className="mb-4 text-sm text-white/50">
              Showing {filteredTools.length} tool
              {filteredTools.length !== 1 ? 's' : ''}
              {activeFiltersCount > 0 && <span className="ml-1">with active filters</span>}
            </div>

            {filteredTools.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredTools.map((tool, index) => (
                  <motion.div
                    key={tool.id}
                    whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255,255,255,0.3)' }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <ToolCard tool={tool} index={index} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg py-16 text-center">
                <Bot className="h-12 w-12 text-white/50 animate-bounce" />
                <h3 className="mt-4 font-heading text-lg font-semibold">No tools found</h3>
                <p className="mt-2 text-sm text-white/50">
                  Try adjusting your filters or search query
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes blob {
          0%,100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(30px,-50px) scale(1.1); }
          66% { transform: translate(-20px,30px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 8s infinite;
        }
      `}</style>
    </div>
  );
}
