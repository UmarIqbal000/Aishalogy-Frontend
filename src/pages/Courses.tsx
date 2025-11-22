import { useState } from 'react';
import { GraduationCap, Star, Clock, Award, Filter } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  description: string;
  price: string;
  modules: number;
  duration: string;
  rating: number;
  students: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  instructor: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: 'Acne Mastery: Complete Treatment Guide',
    description: 'Learn evidence-based strategies to treat and prevent acne at any age. From understanding causes to mastering treatments.',
    price: '$79',
    modules: 8,
    duration: '4 hours',
    rating: 4.9,
    students: 1250,
    level: 'Beginner',
    category: 'Acne',
    instructor: 'Dr. Sarah Chen',
  },
  {
    id: 2,
    title: 'Anti-Aging Essentials',
    description: 'Comprehensive guide to slowing skin aging through proven ingredients, treatments, and lifestyle changes.',
    price: '$99',
    modules: 10,
    duration: '5 hours',
    rating: 4.8,
    students: 2100,
    level: 'Intermediate',
    category: 'Anti-Aging',
    instructor: 'Dr. Michael Roberts',
  },
  {
    id: 3,
    title: 'Sensitive Skin Science',
    description: 'Understand reactive skin and learn to build a gentle, effective routine that strengthens your barrier.',
    price: '$69',
    modules: 6,
    duration: '3 hours',
    rating: 5.0,
    students: 890,
    level: 'Beginner',
    category: 'Sensitivity',
    instructor: 'Dr. Emily Park',
  },
  {
    id: 4,
    title: 'Ingredient Deep Dive: Retinoids',
    description: 'Master the most researched anti-aging ingredient. Learn application, side effects, and how to maximize results.',
    price: '$59',
    modules: 5,
    duration: '2.5 hours',
    rating: 4.9,
    students: 1680,
    level: 'Advanced',
    category: 'Ingredients',
    instructor: 'Dr. James Liu',
  },
  {
    id: 5,
    title: 'Hydration & Barrier Health',
    description: 'Deep dive into skin moisture, TEWL, and building an unbreakable moisture barrier for all skin types.',
    price: '$79',
    modules: 7,
    duration: '3.5 hours',
    rating: 4.7,
    students: 1450,
    level: 'Intermediate',
    category: 'Hydration',
    instructor: 'Dr. Sarah Chen',
  },
  {
    id: 6,
    title: 'Pigmentation Solutions',
    description: 'Science-backed approaches to treating dark spots, melasma, and hyperpigmentation safely and effectively.',
    price: '$89',
    modules: 9,
    duration: '4.5 hours',
    rating: 4.8,
    students: 1120,
    level: 'Intermediate',
    category: 'Pigmentation',
    instructor: 'Dr. Maya Patel',
  },
];

export default function Courses() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');

  const categories = ['All', 'Acne', 'Anti-Aging', 'Sensitivity', 'Hydration', 'Pigmentation', 'Ingredients'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter((course) => {
    const categoryMatch = selectedCategory === 'All' || course.category === selectedCategory;
    const levelMatch = selectedLevel === 'All' || course.level === selectedLevel;
    return categoryMatch && levelMatch;
  });

  return (
    <div className="bg-white min-h-screen">
      <section className="relative py-20 bg-gradient-to-br from-[#E8F6F3] to-[#F6D7D0]/30 overflow-hidden">
        <div className="absolute top-10 right-20 w-64 h-64 bg-[#6FB5B0]/20 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-['Playfair_Display'] text-[#1A3C40] mb-6">
              Expert-Led Skincare <span className="text-[#6FB5B0]">Courses</span>
            </h1>
            <p className="text-xl text-[#1A3C40]/70 leading-relaxed">
              Learn from board-certified dermatologists and transform your understanding of skincare
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-[#E8F6F3]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center space-x-2 text-[#1A3C40]">
              <Filter className="w-5 h-5 text-[#6FB5B0]" />
              <span className="font-medium">Filter by:</span>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1A3C40] block">Category</label>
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

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1A3C40] block">Level</label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-4 py-2 border-2 border-[#E8F6F3] rounded-full text-sm text-[#1A3C40] focus:outline-none focus:border-[#6FB5B0] bg-white"
                >
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8">
            <p className="text-[#1A3C40]/70">
              Showing <span className="font-semibold text-[#1A3C40]">{filteredCourses.length}</span> course
              {filteredCourses.length !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-[#E8F6F3]"
              >
                <div className="h-48 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] flex items-center justify-center relative overflow-hidden">
                  <GraduationCap className="w-16 h-16 text-white opacity-80 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium">
                    {course.level}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="px-3 py-1 bg-[#E8F6F3] text-[#6FB5B0] rounded-full font-medium">
                      {course.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-[#6FB5B0] text-[#6FB5B0]" />
                      <span className="font-medium text-[#1A3C40]">{course.rating}</span>
                      <span className="text-[#1A3C40]/60">({course.students})</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-['Playfair_Display'] text-[#1A3C40] group-hover:text-[#6FB5B0] transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-[#1A3C40]/70 text-sm leading-relaxed line-clamp-2">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-[#1A3C40]/70 pt-2">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <GraduationCap className="w-4 h-4" />
                        <span>{course.modules} modules</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 text-xs text-[#1A3C40]/60">
                    By {course.instructor}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#E8F6F3]">
                    <span className="text-2xl font-bold text-[#1A3C40]">{course.price}</span>
                    <button className="px-6 py-2.5 bg-gradient-to-r from-[#6FB5B0] to-[#1A3C40] text-white rounded-full text-sm font-medium hover:shadow-lg hover:shadow-[#6FB5B0]/30 transition-all duration-300 hover:scale-105">
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-[#E8F6F3] to-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-12 shadow-xl text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-['Playfair_Display'] text-[#1A3C40] mb-4">
              Why Choose Our Courses?
            </h2>
            <p className="text-lg text-[#1A3C40]/70 mb-8 max-w-2xl mx-auto">
              Every course is created by board-certified dermatologists with years of clinical experience. You'll receive certificates upon completion and lifetime access to all materials.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-[#6FB5B0]">50K+</div>
                <p className="text-sm text-[#1A3C40]/70">Happy Students</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-[#6FB5B0]">4.8</div>
                <p className="text-sm text-[#1A3C40]/70">Average Rating</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-[#6FB5B0]">100%</div>
                <p className="text-sm text-[#1A3C40]/70">Money-Back Guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
