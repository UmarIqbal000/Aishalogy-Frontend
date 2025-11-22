import { useState } from 'react';
import { ArrowRight, ArrowLeft, Sparkles, CheckCircle } from 'lucide-react';

interface QuizAnswer {
  question: string;
  answer: string;
}

const questions = [
  {
    id: 1,
    question: "What's your primary skin concern?",
    options: [
      { value: 'acne', label: 'Acne & Breakouts', description: 'Persistent pimples, blackheads, or cystic acne' },
      { value: 'aging', label: 'Fine Lines & Wrinkles', description: 'Signs of aging, loss of firmness' },
      { value: 'dryness', label: 'Dryness & Dehydration', description: 'Tight, flaky, or rough skin texture' },
      { value: 'pigmentation', label: 'Dark Spots & Pigmentation', description: 'Uneven tone, melasma, or sun damage' },
    ],
  },
  {
    id: 2,
    question: 'How would you describe your skin type?',
    options: [
      { value: 'oily', label: 'Oily', description: 'Shiny, enlarged pores, prone to breakouts' },
      { value: 'dry', label: 'Dry', description: 'Tight, flaky, rough texture' },
      { value: 'combination', label: 'Combination', description: 'Oily T-zone, dry cheeks' },
      { value: 'normal', label: 'Normal', description: 'Balanced, few concerns' },
    ],
  },
  {
    id: 3,
    question: 'How sensitive is your skin?',
    options: [
      { value: 'very', label: 'Very Sensitive', description: 'Reacts to most products, frequent redness' },
      { value: 'somewhat', label: 'Somewhat Sensitive', description: 'Occasional reactions to new products' },
      { value: 'not-very', label: 'Not Very Sensitive', description: 'Rarely have reactions' },
      { value: 'resilient', label: 'Resilient', description: 'Can tolerate most ingredients' },
    ],
  },
  {
    id: 4,
    question: 'What is your current skincare routine?',
    options: [
      { value: 'minimal', label: 'Minimal', description: 'Cleanser only or nothing' },
      { value: 'basic', label: 'Basic', description: 'Cleanser and moisturizer' },
      { value: 'moderate', label: 'Moderate', description: 'Multi-step with serums' },
      { value: 'extensive', label: 'Extensive', description: '7+ products, actives included' },
    ],
  },
  {
    id: 5,
    question: 'What is your daily sun exposure?',
    options: [
      { value: 'minimal', label: 'Minimal', description: 'Mostly indoors' },
      { value: 'moderate', label: 'Moderate', description: 'Some outdoor time daily' },
      { value: 'high', label: 'High', description: 'Outdoor work or activities' },
      { value: 'variable', label: 'Variable', description: 'Depends on the day' },
    ],
  },
];

export default function Quiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (answer: string) => {
    const newAnswers = [
      ...answers.filter((a) => a.question !== questions[currentStep].question),
      { question: questions[currentStep].question, answer },
    ];
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentAnswer = answers.find((a) => a.question === questions[currentStep].question)?.answer;
  const progress = ((currentStep + 1) / questions.length) * 100;

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E8F6F3] via-white to-[#F6D7D0]/30 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] px-12 py-16 text-center">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-['Playfair_Display'] text-white mb-4">
                Your Personalized Results
              </h2>
              <p className="text-white/90 text-lg">Based on your answers, we've created a custom skincare profile</p>
            </div>

            <div className="p-12 space-y-8">
              <div className="bg-gradient-to-br from-[#E8F6F3] to-[#F6D7D0]/20 rounded-3xl p-8">
                <h3 className="text-2xl font-['Playfair_Display'] text-[#1A3C40] mb-4">Your Skin Profile</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-[#6FB5B0]/20">
                    <span className="text-[#1A3C40]/70 font-medium">Primary Concern</span>
                    <span className="text-[#1A3C40] font-semibold capitalize">
                      {answers[0]?.answer.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-[#6FB5B0]/20">
                    <span className="text-[#1A3C40]/70 font-medium">Skin Type</span>
                    <span className="text-[#1A3C40] font-semibold capitalize">{answers[1]?.answer}</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-[#6FB5B0]/20">
                    <span className="text-[#1A3C40]/70 font-medium">Sensitivity Level</span>
                    <span className="text-[#1A3C40] font-semibold capitalize">
                      {answers[2]?.answer.replace('-', ' ')}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-['Playfair_Display'] text-[#1A3C40] mb-6">
                  Recommended For You
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4 p-4 bg-white border-2 border-[#E8F6F3] rounded-2xl hover:border-[#6FB5B0] transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[#1A3C40] mb-1">
                        Customized Routine Guide
                      </h4>
                      <p className="text-sm text-[#1A3C40]/70">
                        Morning and evening routines tailored to your skin profile
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 p-4 bg-white border-2 border-[#E8F6F3] rounded-2xl hover:border-[#6FB5B0] transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[#1A3C40] mb-1">
                        Recommended Course: {answers[0]?.answer === 'acne' ? 'Acne Mastery' : 'Anti-Aging Essentials'}
                      </h4>
                      <p className="text-sm text-[#1A3C40]/70">
                        Expert-led course addressing your specific concerns
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 p-4 bg-white border-2 border-[#E8F6F3] rounded-2xl hover:border-[#6FB5B0] transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#6FB5B0] to-[#1A3C40] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[#1A3C40] mb-1">
                        Ingredient Spotlight Articles
                      </h4>
                      <p className="text-sm text-[#1A3C40]/70">
                        Magazine articles about ingredients perfect for your skin type
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#E8F6F3] rounded-2xl p-6">
                <p className="text-center text-[#1A3C40] mb-4">
                  Want these results emailed to you?
                </p>
                <div className="flex gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 border-2 border-[#6FB5B0]/30 rounded-full focus:outline-none focus:border-[#6FB5B0]"
                  />
                  <button className="px-8 py-3 bg-gradient-to-r from-[#6FB5B0] to-[#1A3C40] text-white rounded-full font-medium hover:shadow-lg transition-all duration-300">
                    Send
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  setShowResults(false);
                  setCurrentStep(0);
                  setAnswers([]);
                }}
                className="w-full py-4 bg-white border-2 border-[#6FB5B0] text-[#1A3C40] rounded-full font-medium hover:bg-[#E8F6F3] transition-all duration-300"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F6F3] via-white to-[#F6D7D0]/30 py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-['Playfair_Display'] text-[#1A3C40] mb-4">
            Skincare Quiz
          </h1>
          <p className="text-lg text-[#1A3C40]/70">
            Answer a few questions to get your personalized skincare recommendations
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-8">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#1A3C40]">
                  Question {currentStep + 1} of {questions.length}
                </span>
                <span className="text-sm font-medium text-[#6FB5B0]">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-[#E8F6F3] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#6FB5B0] to-[#1A3C40] rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl font-['Playfair_Display'] text-[#1A3C40]">
                {questions[currentStep].question}
              </h2>

              <div className="space-y-4">
                {questions[currentStep].options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className={`w-full p-6 border-2 rounded-2xl text-left transition-all duration-300 hover:shadow-lg ${
                      currentAnswer === option.value
                        ? 'border-[#6FB5B0] bg-[#E8F6F3] shadow-md'
                        : 'border-[#E8F6F3] hover:border-[#6FB5B0] hover:bg-[#E8F6F3]/30'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 ${
                          currentAnswer === option.value
                            ? 'border-[#6FB5B0] bg-[#6FB5B0]'
                            : 'border-[#1A3C40]/30'
                        }`}
                      >
                        {currentAnswer === option.value && (
                          <div className="w-3 h-3 bg-white rounded-full" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#1A3C40] mb-1">{option.label}</h3>
                        <p className="text-sm text-[#1A3C40]/70">{option.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="px-8 py-6 bg-[#E8F6F3] border-t border-[#6FB5B0]/20">
            <div className="flex justify-between">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  currentStep === 0
                    ? 'text-[#1A3C40]/40 cursor-not-allowed'
                    : 'text-[#1A3C40] hover:bg-white'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Previous</span>
              </button>

              <button
                onClick={handleNext}
                disabled={!currentAnswer}
                className={`flex items-center space-x-2 px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                  currentAnswer
                    ? 'bg-gradient-to-r from-[#6FB5B0] to-[#1A3C40] text-white hover:shadow-lg hover:scale-105'
                    : 'bg-[#1A3C40]/20 text-[#1A3C40]/40 cursor-not-allowed'
                }`}
              >
                <span>{currentStep === questions.length - 1 ? 'See Results' : 'Next'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
