import { ArrowRight, Microscope, GraduationCap, BookOpen, Star, Award, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="bg-white">
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[#ecfdf5] via-white to-[#F6D7D0]/30">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#10b981]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#F6D7D0]/30 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[#10b981]/30 text-sm font-medium text-[#064e3b]">
                Science + Personalization
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-sans text-[#064e3b] leading-tight">
                Understand Your Skin. Unlock Your Best{' '}
                <span className="text-[#10b981]">Glow</span>
              </h1>
              <p className="text-lg text-[#064e3b]/70 leading-relaxed max-w-xl">
                AI-guided skincare built for you. Personalized recommendations backed by dermatology science and expert guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/quiz"
                  className="group px-8 py-4 bg-gradient-to-r from-[#10b981] to-[#064e3b] text-white rounded-full font-medium hover:shadow-xl hover:shadow-[#10b981]/30 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <span>Take the Quiz</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/courses"
                  className="px-8 py-4 bg-white border-2 border-[#10b981] text-[#064e3b] rounded-full font-medium hover:bg-[#ecfdf5] transition-all duration-300 text-center"
                >
                  Explore Courses
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="/hero-page-img1-Photoroom.png" 
                  alt="Science-Based Skincare" 
                  className="w-full h-full object-cover scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-y border-[#ecfdf5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            <div className="flex items-center space-x-2">
              <Award className="w-6 h-6 text-[#10b981]" />
              <span className="text-sm font-medium text-[#064e3b]">Dermatologist Approved</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-6 h-6 text-[#10b981]" />
              <span className="text-sm font-medium text-[#064e3b]">1K+ Users</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-6 h-6 text-[#10b981]" />
              <span className="text-sm font-medium text-[#064e3b]">4.5 Rating</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-sans text-[#064e3b] mb-4">
              How It Works
            </h2>
            <p className="text-lg text-[#064e3b]/70 max-w-2xl mx-auto">
              Three simple steps to healthier, more radiant skin
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative p-8 bg-gradient-to-br from-[#ecfdf5] to-white rounded-3xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#10b981] to-[#064e3b] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Microscope className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-sans text-[#064e3b] mb-4">
                Analyze Your Skin
              </h3>
              <p className="text-[#064e3b]/70 leading-relaxed">
                Take our AI-powered quiz to understand your unique skin type, concerns, and needs with personalized insights.
              </p>
            </div>

            <div className="group relative p-8 bg-gradient-to-br from-white to-[#F6D7D0]/20 rounded-3xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#10b981] to-[#064e3b] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-sans text-[#064e3b] mb-4">
                Learn From Experts
              </h3>
              <p className="text-[#064e3b]/70 leading-relaxed">
                Access dermatologist-led courses covering everything from acne treatment to anti-aging strategies.
              </p>
            </div>

            <div className="group relative p-8 bg-gradient-to-br from-[#ecfdf5] to-white rounded-3xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#10b981] to-[#064e3b] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-sans text-[#064e3b] mb-4">
                Read Science Guides
              </h3>
              <p className="text-[#064e3b]/70 leading-relaxed">
                Dive into our magazine with evidence-based articles on ingredients, routines, and the latest research.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-[#ecfdf5] to-[#F6D7D0]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-sans text-[#064e3b] mb-4">
              Find Your Perfect Routine
            </h2>
            <p className="text-lg text-[#064e3b]/70 max-w-2xl mx-auto">
              Answer a few questions and get personalized product recommendations
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-12">
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="flex-1 h-2 bg-[#ecfdf5] rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-gradient-to-r from-[#10b981] to-[#064e3b] rounded-full"></div>
                </div>
                <span className="text-sm font-medium text-[#064e3b]">1 of 3</span>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-sans text-[#064e3b]">
                  What's your primary skin concern?
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {['Acne & Breakouts', 'Fine Lines & Wrinkles', 'Dryness & Hydration', 'Dark Spots'].map((concern) => (
                    <button
                      key={concern}
                      className="p-4 border-2 border-[#ecfdf5] rounded-2xl text-left hover:border-[#10b981] hover:bg-[#ecfdf5] transition-all duration-300"
                    >
                      <span className="font-medium text-[#064e3b]">{concern}</span>
                    </button>
                  ))}
                </div>
              </div>

              <Link
                to="/quiz"
                className="block w-full py-4 bg-gradient-to-r from-[#10b981] to-[#064e3b] text-white rounded-full font-medium hover:shadow-xl hover:shadow-[#10b981]/30 transition-all duration-300 hover:scale-105 text-center"
              >
                Start Full Quiz
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-sans text-[#064e3b] mb-4">
              Featured Courses
            </h2>
            <p className="text-lg text-[#064e3b]/70 max-w-2xl mx-auto">
              Expert-led programs to transform your skin
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Acne Mastery', modules: 8, rating: 4.9, price: '$79', color: 'from-[#10b981]' },
              { title: 'Anti-Aging Essentials', modules: 10, rating: 4.8, price: '$99', color: 'from-[#F6D7D0]' },
              { title: 'Sensitive Skin Science', modules: 6, rating: 5.0, price: '$69', color: 'from-[#ecfdf5]' },
            ].map((course, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`h-48 bg-gradient-to-br ${course.color} to-[#064e3b] flex items-center justify-center`}>
                  <GraduationCap className="w-16 h-16 text-white opacity-80" />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#10b981]">{course.modules} Modules</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-[#10b981] text-[#10b981]" />
                      <span className="text-sm font-medium text-[#064e3b]">{course.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-sans text-[#064e3b]">{course.title}</h3>
                  <p className="text-[#064e3b]/70 text-sm">
                    Comprehensive guide to understanding and treating your specific concerns with proven methods.
                  </p>
                  <div className="flex items-center justify-between pt-4">
                    <span className="text-2xl font-bold text-[#064e3b]">{course.price}</span>
                    <button className="px-6 py-2 bg-gradient-to-r from-[#10b981] to-[#064e3b] text-white rounded-full text-sm font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/courses"
              className="inline-flex items-center space-x-2 text-[#10b981] font-medium hover:text-[#064e3b] transition-colors"
            >
              <span>View All Courses</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-[#064e3b] to-[#10b981]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-sans text-white mb-4">
              From Our Magazine
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Latest insights and research-backed articles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Understanding Retinol: A Complete Guide', category: 'Ingredients' },
              { title: 'The Science of Hyaluronic Acid', category: 'Hydration' },
              { title: 'Debunking Common Skincare Myths', category: 'Education' },
            ].map((article, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-[#ecfdf5] to-[#F6D7D0]/30 flex items-center justify-center">
                  <BookOpen className="w-16 h-16 text-[#10b981]" />
                </div>
                <div className="p-6 space-y-4">
                  <span className="inline-block px-3 py-1 bg-[#ecfdf5] text-[#10b981] text-xs font-medium rounded-full">
                    {article.category}
                  </span>
                  <h3 className="text-xl font-sans text-[#064e3b] group-hover:text-[#10b981] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-[#064e3b]/70 text-sm">
                    Discover evidence-based insights to help you make informed decisions about your skincare routine.
                  </p>
                  <button className="text-[#10b981] font-medium text-sm flex items-center space-x-2 group-hover:translate-x-2 transition-transform">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/magazine"
              className="px-8 py-4 bg-white text-[#064e3b] rounded-full font-medium hover:shadow-xl transition-all duration-300 hover:scale-105 inline-block"
            >
              Visit Magazine
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
