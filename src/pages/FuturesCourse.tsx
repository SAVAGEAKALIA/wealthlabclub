import {
  ArrowRight,
  TrendingUp,
  BarChart2,
  CheckCircle,
  Play,
  FileText,
  Lightbulb,
  ShieldAlert,
  Target
} from "lucide-react";

export default function FuturesCourse() {
  const modules = [
    {
      id: 1,
      title: "Futures Fundamentals",
      lessons: [
        { title: "Spot vs. Futures: The Core Differences", type: "video" },
        { title: "Understanding Longs and Shorts", type: "video" },
        { title: "What is Leverage (and how it can bite you)?", type: "video" },
      ],
    },
    {
      id: 2,
      title: "Executing Your First Trade",
      lessons: [
        { title: "Navigating the Futures Interface", type: "video" },
        { title: "Order Types: Market, Limit, and Stop-Loss", type: "video" },
        { title: "Calculating Fees and Funding Rates", type: "video" },
      ],
    },
    {
      id: 3,
      title: "Risk Management & Strategy",
      lessons: [
        { title: "The 1% Rule: Never Blow Your Account", type: "video" },
        { title: "Setting Proper Take-Profits", type: "video" },
        { title: "Reading Basic Support and Resistance", type: "video" },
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
                  Futures Trading Basics
                </h1>
                <p className="text-lg text-gray-300 mb-6">
                  Ready to step up? This course breaks down how to make money whether the market is going up or down. We'll cover leverage, managing your risk, and reading charts like a pro, all in plain English.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="bg-primary-light/50 px-4 py-2 rounded-full backdrop-blur-sm border border-gray-800">
                    <span className="text-white font-medium">For Active Traders</span>
                  </div>
                  <div className="bg-primary-light/50 px-4 py-2 rounded-full backdrop-blur-sm border border-gray-800">
                    <span className="text-white font-medium">Risk-Focused</span>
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
                src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Futures Trading Concept"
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
                <h2 className="text-2xl md:text-3xl font-bold text-white">Mini-Lesson: What is a Futures Contract?</h2>
              </div>
              <div className="text-gray-300 space-y-6 text-lg">
                <p>
                  Most beginners only trade "Spot." This means you buy a coin, hold it, and pray the price goes up. If the market crashes, you lose value. You are stuck waiting for the market to recover.
                </p>
                <p>
                  <strong className="text-white font-semibold">Futures trading changes the game entirely.</strong> 
                </p>
                <p>
                  When you trade a Future, you aren't actually buying the coin itself. You are entering into an agreement (a contract) betting on whether the price of that coin will go UP or DOWN.
                </p>
                <p>
                  If you think Bitcoin is going to crash, you can open a <strong className="text-red-400">Short</strong> position. As the price drops, your position becomes profitable. If you think it will rise, you open a <strong className="text-green-400">Long</strong> position.
                </p>
                <p>
                  Because you are trading contracts, exchanges allow you to use <strong className="text-white">Leverage</strong>—borrowed money that multiplies your buying power. A $100 trade with 10x leverage acts like a $1,000 trade. This means bigger profits, but also much bigger risks. In this course, we teach you how to use this tool without blowing up your account.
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
                <TrendingUp className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                Profit in Any Direction
              </h3>
              <p className="text-gray-400">
                Stop waiting for bull markets. Learn how to identify trends and short the market when it's going down.
              </p>
            </div>

            <div className="bg-primary-light p-6 rounded-lg border border-gray-800">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-4">
                <ShieldAlert className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                Ironclad Risk Rules
              </h3>
              <p className="text-gray-400">
                We spend an entire module just on risk. You will learn the exact formulas professionals use to protect their capital.
              </p>
            </div>

            <div className="bg-primary-light p-6 rounded-lg border border-gray-800">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                Clear Entry & Exits
              </h3>
              <p className="text-gray-400">
                No guessing games. We teach you how to plan your entry, your stop-loss, and your take-profit before you ever click "Buy."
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
              A structured path to mastering leveraged trading safely.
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
              Get immediate lifetime access to the Futures Trading Basics course.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-primary-light p-8 rounded-lg border border-gradient-mid flex flex-col h-full relative overflow-hidden shadow-xl">
              <div className="absolute -top-1 -right-1 -left-1 h-1 bg-gradient-to-r from-gradient-start to-gradient-end"></div>
              <h3 className="text-xl font-bold mb-2 text-white text-center">
                Futures Basics
              </h3>

              <div className="space-y-4 my-8 flex-grow">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5" />
                  <span className="text-gray-300">Full Video Curriculum</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5" />
                  <span className="text-gray-300">Risk Management Calculator</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5" />
                  <span className="text-gray-300">Live Trade Examples</span>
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
