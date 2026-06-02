import {
  ArrowRight,
  TrendingUp,
  BarChart2,
  CheckCircle,
  Play,
  FileText,
  Lightbulb,
  ShieldAlert,
  Target,
  Briefcase
} from "lucide-react";

export default function OptionsCourse() {
  const modules = [
    {
      id: 1,
      title: "Options Basics",
      lessons: [
        { title: "What are Options? (Simply Explained)", type: "video" },
        { title: "Calls vs. Puts", type: "video" },
        { title: "The Greeks: Delta and Theta made easy", type: "video" },
      ],
    },
    {
      id: 2,
      title: "Buying Options",
      lessons: [
        { title: "How to Buy a Call (Betting on Upside)", type: "video" },
        { title: "How to Buy a Put (Betting on Downside)", type: "video" },
        { title: "Choosing the Right Strike and Expiry", type: "video" },
      ],
    },
    {
      id: 3,
      title: "Selling Options (Advanced)",
      lessons: [
        { title: "Becoming the Casino: Selling Premium", type: "video" },
        { title: "Covered Calls to Generate Income", type: "video" },
        { title: "Cash-Secured Puts to Buy the Dip", type: "video" },
      ],
    },
  ];

  const TELEGRAM_BOT_URL = "https://t.me/WealthLabClub_bot";

  return (
    <>
      {/* Hero Section */}
      <section className="pt-28 pb-16 bg-primary-dark">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <div className="text-white">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  Options Trading Made Simple
                </h1>
                <p className="text-lg text-gray-300 mb-6">
                  Options trading sounds scary, but it doesn't have to be. We strip away the complexity so you can understand calls, puts, and how to protect your portfolio without needing a finance degree.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="bg-primary-light/50 px-4 py-2 rounded-full backdrop-blur-sm border border-gray-800">
                    <span className="text-white font-medium">Clear & Simple</span>
                  </div>
                  <div className="bg-primary-light/50 px-4 py-2 rounded-full backdrop-blur-sm border border-gray-800">
                    <span className="text-white font-medium">Income Generation</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={TELEGRAM_BOT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Start Learning
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                  <a href="#curriculum" className="btn btn-outline">
                    View Curriculum
                  </a>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent z-10 md:hidden"></div>
              <img
                src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Options Trading Concept"
                className="rounded-lg shadow-xl w-full border border-gray-800 object-cover aspect-video"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mini-Lesson / Value Section */}
      <section className="py-16 bg-primary">
        <div className="container">
          <div className="max-w-5xl mx-auto bg-primary-light rounded-xl border border-gradient-mid/30 overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end"></div>
            <div className="p-8 md:p-12">
              <div className="flex items-center mb-6">
                <Lightbulb className="h-8 w-8 text-gradient-mid mr-4" />
                <h2 className="text-2xl md:text-3xl font-bold text-white">Mini-Lesson: What exactly is an Option?</h2>
              </div>
              <div className="text-gray-300 space-y-6 text-lg">
                <p>
                  Most people think Options are just complicated gambling. They're actually the exact opposite. They were invented as <strong className="text-white">insurance</strong>.
                </p>
                <p>
                  Think about car insurance. You pay a small fee every month (the premium). If you crash your car, the insurance company pays for the damage. If you don't crash, you just lose that small premium.
                </p>
                <p>
                  A <strong className="text-red-400">Put Option</strong> works the exact same way for your crypto. You pay a small premium to protect your Bitcoin. If Bitcoin crashes, your Put Option pays you out, saving your portfolio. If it doesn't crash, you just lose the small fee you paid.
                </p>
                <p>
                  A <strong className="text-green-400">Call Option</strong> is the opposite. You pay a small fee for the right to buy crypto at today's price, even if it skyrockets next week. 
                </p>
                <p>
                  You can even play the role of the insurance company. By <strong className="text-white">Selling Options</strong>, you can collect those small premiums from other people, generating a steady weekly income. In this course, we'll show you exactly how to do both.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-primary-dark">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-primary-light p-6 rounded-lg border border-gray-800">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-4">
                <ShieldAlert className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                Protect Your Portfolio
              </h3>
              <p className="text-gray-400">
                Learn how to hedge your investments so you never have to panic during a market crash again.
              </p>
            </div>

            <div className="bg-primary-light p-6 rounded-lg border border-gray-800">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-4">
                <Briefcase className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                Generate Weekly Income
              </h3>
              <p className="text-gray-400">
                Discover how to use Covered Calls to generate steady, passive income on the crypto you already hold.
              </p>
            </div>

            <div className="bg-primary-light p-6 rounded-lg border border-gray-800">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                No Math Degree Required
              </h3>
              <p className="text-gray-400">
                We skip the complex Greek formulas and focus strictly on what you need to know to place profitable trades.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="py-16 bg-primary-light">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6">
              Course Curriculum
            </h2>
            <p className="text-gray-400 mb-10">
              Your step-by-step guide to mastering the options market.
            </p>

            <div className="space-y-6">
              {modules.map((module) => (
                <div
                  key={module.id}
                  className="bg-primary p-6 rounded-lg shadow-md border border-gray-800"
                >
                  <h3 className="text-xl font-semibold mb-4 text-white flex items-center">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end flex items-center justify-center mr-3 text-sm">
                      {module.id}
                    </span>
                    {module.title}
                  </h3>

                  <div className="space-y-3 mt-4">
                    {module.lessons.map((lesson, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center py-2 border-b border-gray-800 last:border-0"
                      >
                        <div className="flex items-center">
                          <div className="w-6 h-6 rounded-full bg-primary-light flex items-center justify-center mr-3">
                            {lesson.type === "video" ? (
                              <Play className="h-3 w-3 text-gradient-mid" />
                            ) : (
                              <FileText className="h-3 w-3 text-gradient-mid" />
                            )}
                          </div>
                          <span className="text-gray-300">{lesson.title}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Start Your Journey</h2>
            <p className="text-gray-400">
              Get immediate lifetime access to the Options Trading course.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-primary-light p-8 rounded-lg border border-gradient-mid flex flex-col h-full relative overflow-hidden shadow-xl">
              <div className="absolute -top-1 -right-1 -left-1 h-1 bg-gradient-to-r from-gradient-start to-gradient-end"></div>
              <h3 className="text-xl font-bold mb-2 text-white text-center">
                Options Made Simple
              </h3>

              <div className="space-y-4 my-8 flex-grow">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5" />
                  <span className="text-gray-300">Full Video Curriculum</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5" />
                  <span className="text-gray-300">Income Generation Strategies</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5" />
                  <span className="text-gray-300">Portfolio Hedging Guide</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5" />
                  <span className="text-gray-300">Lifetime Updates</span>
                </div>
              </div>

              <a
                href={TELEGRAM_BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full"
              >
                Enroll via Telegram
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
