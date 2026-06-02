import {
  ArrowRight,
  Shield,
  BookOpen,
  CheckCircle,
  Play,
  FileText,
  Lightbulb,
  Lock,
  Wallet
} from "lucide-react";

export default function IntroToCrypto() {
  const modules = [
    {
      id: 1,
      title: "The Absolute Basics",
      lessons: [
        { title: "What is Money? (A Quick History)", type: "video" },
        { title: "What is Bitcoin and Why Does it Matter?", type: "video" },
        { title: "The Blockchain Explained (In Plain English)", type: "video" },
      ],
    },
    {
      id: 2,
      title: "Getting Set Up",
      lessons: [
        { title: "How to Buy Your First Crypto safely", type: "video" },
        { title: "Exchanges vs. Wallets", type: "video" },
        { title: "Securing Your Assets (Crucial)", type: "video" },
      ],
    },
    {
      id: 3,
      title: "Navigating the Market",
      lessons: [
        { title: "Reading a Basic Crypto Chart", type: "video" },
        { title: "What are Altcoins?", type: "video" },
        { title: "Avoiding Common Scams", type: "video" },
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
                  Intro to Crypto
                </h1>
                <p className="text-lg text-gray-300 mb-6">
                  Think of this as your crypto starting line. No confusing crypto jargon just clear, simple talk on what crypto actually is, how to buy it without getting stressed, and how to keep it safe.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="bg-primary-light/50 px-4 py-2 rounded-full backdrop-blur-sm border border-gray-800">
                    <span className="text-white font-medium">For Absolute Beginners</span>
                  </div>
                  <div className="bg-primary-light/50 px-4 py-2 rounded-full backdrop-blur-sm border border-gray-800">
                    <span className="text-white font-medium">Easy to learn</span>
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
                src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Crypto Beginner Concept"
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
                <h2 className="text-2xl md:text-3xl font-bold text-white">Mini-Lesson: What actually is Crypto?</h2>
              </div>
              <div className="text-gray-300 space-y-6 text-lg">
                <p>
                  Before you buy a single coin, you need to know what you're buying. People make crypto sound complicated with terms like "cryptography," "decentralization," and "nodes."
                </p>
                <p>
                  <strong className="text-white font-semibold">Let's make it simple:</strong> Imagine a giant, digital spreadsheet that keeps track of who owns what. Instead of one bank holding this spreadsheet, millions of computers around the world hold a copy of it.
                </p>
                <p>
                  Whenever someone sends digital money, all the computers check their spreadsheets to make sure the person actually has the money. If they all agree, the transaction is locked in. 
                </p>
                <p>
                  That's it. That's the "blockchain." It's just a secure, public record book. Bitcoin was the first digital money to use this system, making it possible to send value anywhere in the world without a middleman. In this course, we'll teach you exactly how to navigate this new financial system securely.
                </p>
                <p>
                  Bitcoin, which was founded in 2009 and remains the best known today and was created by someone best known by the pseudonym Satoshi Nakamoto.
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
                <BookOpen className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                Zero Experience Needed
              </h3>
              <p className="text-gray-400">
                We assume you know nothing about crypto. We start from scratch and build your knowledge step-by-step.
              </p>
            </div>

            <div className="bg-primary-light p-6 rounded-lg border border-gray-800">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                Safety First
              </h3>
              <p className="text-gray-400">
                The crypto world has scams. We teach you how to spot them instantly and protect your hard-earned money.
              </p>
            </div>

            <div className="bg-primary-light p-6 rounded-lg border border-gray-800">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-4">
                <Wallet className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">
                Practical Steps
              </h3>
              <p className="text-gray-400">
                You won't just learn theory. We'll show you exactly what buttons to click to buy, store, and sell safely.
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
              A structured, stress-free path to understanding digital assets.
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
              Get immediate lifetime access to the Intro to Crypto course.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-primary-light p-8 rounded-lg border border-gradient-mid flex flex-col h-full relative overflow-hidden shadow-xl">
              <div className="absolute -top-1 -right-1 -left-1 h-1 bg-gradient-to-r from-gradient-start to-gradient-end"></div>
              <h3 className="text-xl font-bold mb-2 text-white text-center">
                Intro to Crypto
              </h3>

              <div className="space-y-4 my-8 flex-grow">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5" />
                  <span className="text-gray-300">Full Video Curriculum</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5" />
                  <span className="text-gray-300">Beginner-Friendly Workbooks</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5" />
                  <span className="text-gray-300">Security Checklists</span>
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
