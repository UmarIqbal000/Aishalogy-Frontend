import { useState } from 'react';
import { BookOpen, Clock, ArrowRight, TrendingUp } from 'lucide-react';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  featured: boolean;
}

const articles: Article[] = [
  {
    id: 1,
    title: 'Understanding Retinol: A Complete Beginner\'s Guide',
    excerpt: 'Everything you need to know about this gold-standard anti-aging ingredient, from choosing the right strength to avoiding common mistakes.',
    category: 'Ingredients',
    readTime: '8 min',
    date: '2025-01-15',
    featured: true,
  },
  {
    id: 2,
    title: 'The Science Behind Hyaluronic Acid',
    excerpt: 'Learn how this moisture-binding molecule can hold up to 1000x its weight in water and why it\'s essential for hydrated, plump skin.',
    category: 'Hydration',
    readTime: '6 min',
    date: '2025-01-12',
    featured: true,
  },
  {
    id: 3,
    title: 'Debunking 10 Common Skincare Myths',
    excerpt: 'Separate fact from fiction as we tackle the most persistent skincare myths with evidence-based explanations.',
    category: 'Education',
    readTime: '10 min',
    date: '2025-01-10',
    featured: true,
  },
  {
    id: 4,
    title: 'How to Build a Morning Routine for Acne-Prone Skin',
    excerpt: 'Step-by-step guide to creating an effective morning routine that treats acne without causing irritation.',
    category: 'Acne',
    readTime: '7 min',
    date: '2025-01-08',
    featured: false,
  },
  {
    id: 5,
    title: 'Niacinamide vs. Vitamin C: Which Is Right for You?',
    excerpt: 'A detailed comparison of two powerhouse ingredients and how to decide which one deserves a spot in your routine.',
    category: 'Ingredients',
    readTime: '9 min',
    date: '2025-01-05',
    featured: false,
  },
  {
    id: 6,
    title: 'The Truth About Chemical vs. Physical Sunscreen',
    excerpt: 'Understanding the differences between mineral and chemical sunscreens to make the best choice for your skin type.',
    category: 'Sun Protection',
    readTime: '6 min',
    date: '2025-01-03',
    featured: false,
  },
  {
    id: 7,
    title: 'Anti-Aging Strategies That Actually Work',
    excerpt: 'Evidence-based approaches to preventing and treating signs of aging, from topicals to lifestyle changes.',
    category: 'Anti-Aging',
    readTime: '11 min',
    date: '2025-01-01',
    featured: false,
  },
  {
    id: 8,
    title: 'Understanding Your Skin Barrier and How to Repair It',
    excerpt: 'The crucial role of your skin barrier in overall skin health and practical tips for strengthening it.',
    category: 'Skin Health',
    readTime: '8 min',
    date: '2024-12-28',
    featured: false,
  },
  {
    id: 9,
    title: 'Treating Hyperpigmentation: A Dermatologist\'s Guide',
    excerpt: 'Professional insights on treating dark spots, melasma, and post-inflammatory hyperpigmentation safely.',
    category: 'Pigmentation',
    readTime: '9 min',
    date: '2024-12-25',
    featured: false,
  },
];

export default function Magazine() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Acne',
    'Anti-Aging',
    'Hydration',
    'Ingredients',
    'Pigmentation',
    'Education',
    'Sun Protection',
    'Skin Health',
  ];

  const filteredArticles = articles.filter(
    (article) => selectedCategory === 'All' || article.category === selectedCategory
  );

  const featuredArticles = articles.filter((a) => a.featured);
  const trendingArticles = articles.slice(0, 4);

  return (
    <div className="bg-white min-h-screen">
      <section className="relative py-20 bg-gradient-to-br from-[#1A3C40] to-[#6FB5B0] overflow-hidden">
        <div className="absolute top-10 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-['Playfair_Display'] text-white mb-6">
              Skincare <span className="text-[#E8F6F3]">Magazine</span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Evidence-based insights, ingredient deep-dives, and expert guidance for healthier skin
            </p>
          </div>
        </div>
      </section>

      {featuredArticles.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-[#E8F6F3] to-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center space-x-2 mb-8">
              <TrendingUp className="w-6 h-6 text-[#6FB5B0]" />
              <h2 className="text-3xl font-['Playfair_Display'] text-[#1A3C40]">Featured Articles</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {featuredArticles.map((article, index) => (
                <div
                  key={article.id}
                  className={`group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                    index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                >
                  <div
                    className={`bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] flex items-center justify-center ${
                      index === 0 ? 'h-80' : 'h-48'
                    }`}
                  >
                    <BookOpen className={`text-white opacity-80 ${index === 0 ? 'w-24 h-24' : 'w-16 h-16'}`} />
                  </div>
                  <div className={`${index === 0 ? 'p-8' : 'p-6'} space-y-4`}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="px-3 py-1 bg-[#E8F6F3] text-[#6FB5B0] rounded-full font-medium">
                        {article.category}
                      </span>
                      <div className="flex items-center space-x-2 text-[#1A3C40]/60">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <h3
                      className={`font-['Playfair_Display'] text-[#1A3C40] group-hover:text-[#6FB5B0] transition-colors ${
                        index === 0 ? 'text-3xl' : 'text-xl'
                      }`}
                    >
                      {article.title}
                    </h3>
                    <p className={`text-[#1A3C40]/70 leading-relaxed ${index === 0 ? 'text-base' : 'text-sm'}`}>
                      {article.excerpt}
                    </p>
                    <button className="flex items-center space-x-2 text-[#6FB5B0] font-medium group-hover:translate-x-2 transition-transform">
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
            <h2 className="text-3xl font-['Playfair_Display'] text-[#1A3C40]">All Articles</h2>

            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-[#1A3C40]">Filter by:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border-2 border-[#E8F6F3] rounded-full text-sm text-[#1A3C40] focus:outline-none focus:border-[#6FB5B0] bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="group bg-white rounded-3xl overflow-hidden border-2 border-[#E8F6F3] hover:border-[#6FB5B0] hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-[#E8F6F3] to-[#F6D7D0]/30 flex items-center justify-center">
                  <BookOpen className="w-16 h-16 text-[#6FB5B0] group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="px-3 py-1 bg-[#E8F6F3] text-[#6FB5B0] rounded-full font-medium">
                      {article.category}
                    </span>
                    <div className="flex items-center space-x-2 text-[#1A3C40]/60">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-['Playfair_Display'] text-[#1A3C40] group-hover:text-[#6FB5B0] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-[#1A3C40]/70 text-sm leading-relaxed line-clamp-3">{article.excerpt}</p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-[#1A3C40]/60">{new Date(article.date).toLocaleDateString()}</span>
                    <button className="flex items-center space-x-2 text-[#6FB5B0] font-medium text-sm group-hover:translate-x-2 transition-transform">
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-[#E8F6F3] to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <h2 className="text-4xl font-['Playfair_Display'] text-[#1A3C40]">
                Stay Updated
              </h2>
              <p className="text-lg text-[#1A3C40]/70 leading-relaxed">
                Subscribe to our newsletter for weekly skincare insights, new course announcements, and exclusive content delivered straight to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 border-2 border-[#6FB5B0]/30 rounded-full focus:outline-none focus:border-[#6FB5B0] bg-white"
                />
                <button className="px-8 py-4 bg-gradient-to-r from-[#6FB5B0] to-[#1A3C40] text-white rounded-full font-medium hover:shadow-lg hover:shadow-[#6FB5B0]/30 transition-all duration-300 hover:scale-105">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-[#1A3C40]/60">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-xl font-['Playfair_Display'] text-[#1A3C40] mb-6">Trending Now</h3>
              <div className="space-y-4">
                {trendingArticles.map((article, index) => (
                  <div key={article.id} className="flex items-start space-x-3 group cursor-pointer">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm font-semibold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-[#1A3C40] group-hover:text-[#6FB5B0] transition-colors line-clamp-2">
                        {article.title}
                      </h4>
                      <p className="text-xs text-[#1A3C40]/60 mt-1">{article.readTime} read</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
