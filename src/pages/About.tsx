import { Heart, Award, Users, Target, Microscope, BookOpen } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-[#E8F6F3] to-[#F6D7D0]/30 overflow-hidden">
        <div className="absolute top-10 right-20 w-64 h-64 bg-[#6FB5B0]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-80 h-80 bg-[#F6D7D0]/30 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-['Playfair_Display'] text-[#1A3C40] mb-6 leading-tight">
              Empowering Healthier Skin Through{' '}
              <span className="text-[#6FB5B0]">Science</span>
            </h1>
            <p className="text-xl text-[#1A3C40]/70 leading-relaxed">
              At Aisalogy, we believe everyone deserves access to personalized, evidence-based skincare guidance.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-['Playfair_Display'] text-[#1A3C40]">Our Mission</h2>
              <p className="text-lg text-[#1A3C40]/70 leading-relaxed">
                We're on a mission to demystify skincare by combining cutting-edge AI technology with dermatological expertise. Too often, people struggle with conflicting advice and products that don't work for their unique skin.
              </p>
              <p className="text-lg text-[#1A3C40]/70 leading-relaxed">
                Aisalogy bridges the gap between science and personalization, offering tailored recommendations, educational courses, and expert insights that empower you to make informed decisions about your skin health.
              </p>
              <div className="flex items-center space-x-4 pt-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-[#1A3C40]">Science + Care</p>
                  <p className="text-sm text-[#1A3C40]/70">Your skin journey, our expertise</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-[400px] rounded-3xl bg-gradient-to-br from-[#6FB5B0]/20 to-[#F6D7D0]/20 flex items-center justify-center">
                <Microscope className="w-32 h-32 text-[#6FB5B0]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-[#E8F6F3] to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] text-[#1A3C40] mb-4">
              What Makes Us Different
            </h2>
            <p className="text-lg text-[#1A3C40]/70 max-w-2xl mx-auto">
              We combine technology, expertise, and personalization
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] rounded-2xl flex items-center justify-center mb-6">
                <Microscope className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-['Playfair_Display'] text-[#1A3C40] mb-4">
                Evidence-Based
              </h3>
              <p className="text-[#1A3C40]/70 leading-relaxed">
                Every recommendation is backed by peer-reviewed research and dermatological science, not marketing hype.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-['Playfair_Display'] text-[#1A3C40] mb-4">
                Truly Personalized
              </h3>
              <p className="text-[#1A3C40]/70 leading-relaxed">
                Our AI analyzes your unique skin profile, lifestyle, and goals to create recommendations tailored specifically for you.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] rounded-2xl flex items-center justify-center mb-6">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-['Playfair_Display'] text-[#1A3C40] mb-4">
                Education First
              </h3>
              <p className="text-[#1A3C40]/70 leading-relaxed">
                We don't just tell you what to use—we teach you why, empowering you to understand your skin better.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 md:order-1">
              <div className="w-full h-[400px] rounded-3xl bg-gradient-to-br from-[#F6D7D0]/30 to-[#E8F6F3] flex items-center justify-center">
                <Award className="w-32 h-32 text-[#6FB5B0]" />
              </div>
            </div>

            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-4xl font-['Playfair_Display'] text-[#1A3C40]">
                Clinical Credibility
              </h2>
              <p className="text-lg text-[#1A3C40]/70 leading-relaxed">
                Our platform is developed in collaboration with board-certified dermatologists, cosmetic chemists, and skincare researchers who ensure every piece of content meets the highest standards of accuracy.
              </p>
              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#E8F6F3] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Award className="w-5 h-5 text-[#6FB5B0]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A3C40] mb-1">Board-Certified Experts</h4>
                    <p className="text-[#1A3C40]/70 text-sm">
                      All courses and content reviewed by licensed dermatologists
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#E8F6F3] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Microscope className="w-5 h-5 text-[#6FB5B0]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A3C40] mb-1">Research-Backed</h4>
                    <p className="text-[#1A3C40]/70 text-sm">
                      References to clinical studies and scientific literature
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#E8F6F3] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Users className="w-5 h-5 text-[#6FB5B0]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A3C40] mb-1">Trusted Community</h4>
                    <p className="text-[#1A3C40]/70 text-sm">
                      Join thousands of users on their journey to healthier skin
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-[#1A3C40] to-[#6FB5B0]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] text-white mb-6">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="space-y-3">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Empathy</h3>
              <p className="text-white/80 text-sm">
                We understand skin struggles are personal and emotional
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto">
                <Microscope className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Integrity</h3>
              <p className="text-white/80 text-sm">
                Honest, transparent, science-first approach always
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Excellence</h3>
              <p className="text-white/80 text-sm">
                Commitment to the highest standards of quality
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
