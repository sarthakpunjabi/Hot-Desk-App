import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Calendar, Clock, Eye } from 'lucide-react';
// Removed ImageWithFallback import since we're using placeholder URLs

// Mock news data
type NewsItem = {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  views: number;
  image: string;
  featured?: boolean;
};

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: 'New Coffee Station Opens on Floor 3',
    excerpt: 'Premium coffee machines and seating area now available for all employees.',
    content: 'We are excited to announce the opening of our new coffee station on Floor 3. The station features premium espresso machines, a variety of coffee beans, and comfortable seating areas for impromptu meetings.',
    category: 'Facilities',
    author: 'Facilities Team',
    publishedAt: '2024-01-15T10:00:00Z',
    readTime: '2 min read',
    views: 124,
    image: 'https://images.unsplash.com/photo-1707598973296-255b29445512?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB3b3Jrc3BhY2UlMjBjb2ZmZWUlMjBzdGF0aW9ufGVufDF8fHx8MTc1ODU3Njg1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: true
  },
  {
    id: 2,
    title: 'Desk Booking System Updates',
    excerpt: 'New features including extended booking windows and utility status indicators.',
    content: 'Our desk booking system has been updated with several new features to improve your experience. You can now book desks up to 2 weeks in advance and see real-time utility status.',
    category: 'Technology',
    author: 'IT Department',
    publishedAt: '2024-01-14T14:30:00Z',
    readTime: '3 min read',
    views: 87,
    image: 'https://images.unsplash.com/photo-1667430806405-70ef5bc4970f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNrJTIwYm9va2luZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU4NTc2ODY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
  {
    id: 3,
    title: 'Wellness Wednesday: Yoga Classes',
    excerpt: 'Join us for weekly yoga sessions in the meditation room every Wednesday.',
    content: 'Starting this week, we are offering free yoga classes every Wednesday from 12:00 PM to 1:00 PM in our newly renovated meditation room. All skill levels welcome!',
    category: 'Wellness',
    author: 'HR Team',
    publishedAt: '2024-01-13T09:15:00Z',
    readTime: '1 min read',
    views: 56,
    image: 'https://images.unsplash.com/photo-1523001021477-53f37adf2df3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwb2ZmaWNlJTIwd2VsbG5lc3N8ZW58MXx8fHwxNzU4NTc2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
  {
    id: 4,
    title: 'Q1 Town Hall Meeting',
    excerpt: 'CEO will present quarterly results and answer questions this Friday.',
    content: 'Join us for our Q1 Town Hall meeting this Friday at 3:00 PM in the main auditorium. Our CEO will present quarterly results and there will be time for Q&A.',
    category: 'Company',
    author: 'Executive Team',
    publishedAt: '2024-01-12T16:45:00Z',
    readTime: '1 min read',
    views: 203,
    image: 'https://images.unsplash.com/photo-1615914143778-1a1a6e50c5dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBvZmZpY2V8ZW58MXx8fHwxNzU4NDU0MjkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
];

const categories = ['All', 'Facilities', 'Technology', 'Wellness', 'Company'];

export function NewsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  const filteredNews = selectedCategory === 'All'
    ? newsItems
    : newsItems.filter(item => item.category === selectedCategory);

  const featuredNews = newsItems.filter(item => item.featured);
  const regularNews = filteredNews.filter(item => !item.featured);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const prevSlide = () => {
    if (featuredNews.length === 0) return;
    setCurrentSlide((s) => (s - 1 + featuredNews.length) % featuredNews.length);
  };

  const nextSlide = () => {
    if (featuredNews.length === 0) return;
    setCurrentSlide((s) => (s + 1) % featuredNews.length);
  };

  const NewsCard: React.FC<{ item: NewsItem; featured?: boolean }> = ({ item, featured = false }) => (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)" }}
      transition={{ duration: 0.2 }}
    >
      <Card
        className={`cursor-pointer transition-all duration-200 hover:border-primary/50 ${
          featured ? 'border-primary/20' : ''
        }`}
        onClick={() => setSelectedArticle(item)}
      >
        <div className="relative">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-48 object-cover rounded-t-lg"
          />
          {featured && (
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
              Featured
            </Badge>
          )}
          <Badge
            variant="secondary"
            className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm"
          >
            {item.category}
          </Badge>
        </div>

        <CardHeader>
          <CardTitle className="line-clamp-2 text-lg">{item.title}</CardTitle>
          <p className="text-muted-foreground text-sm line-clamp-2">{item.excerpt}</p>
        </CardHeader>

        <CardContent className="pt-0">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>{formatDate(item.publishedAt)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{item.readTime}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Eye className="h-3 w-3" />
              <span>{item.views}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Company News</h2>
        <div className="flex space-x-2">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Featured News Carousel */}
      {featuredNews.length > 0 && selectedCategory === 'All' && (
        <div className="relative">
          <h3 className="text-lg font-medium mb-4">Featured Stories</h3>
          <div className="relative overflow-hidden rounded-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                transition={{ duration: 0.3 }}
              >
                <NewsCard item={featuredNews[currentSlide]} featured />
              </motion.div>
            </AnimatePresence>

            {featuredNews.length > 1 && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                  onClick={prevSlide}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                  onClick={nextSlide}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>

                {/* Dots Indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {featuredNews.map((_, index) => (
                    <button
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentSlide ? 'bg-primary' : 'bg-primary/30'
                      }`}
                      onClick={() => setCurrentSlide(index)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Regular News Grid */}
      <div>
        <h3 className="text-lg font-medium mb-4">Latest Updates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularNews.map(item => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm"
                  onClick={() => setSelectedArticle(null)}
                >
                  ✕
                </Button>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <Badge>{selectedArticle.category}</Badge>
                  <span className="text-sm text-muted-foreground">
                    by {selectedArticle.author}
                  </span>
                </div>

                <h1 className="text-2xl font-semibold">{selectedArticle.title}</h1>

                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(selectedArticle.publishedAt)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{selectedArticle.readTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="h-4 w-4" />
                    <span>{selectedArticle.views} views</span>
                  </div>
                </div>

                <div className="prose prose-sm max-w-none">
                  <p>{selectedArticle.content}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}