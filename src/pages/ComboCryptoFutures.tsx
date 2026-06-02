import {
  ArrowRight,
  TrendingUp,
  CheckCircle,
  Play,
  Lightbulb,
  Shield,
  Layers
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ComboCryptoFutures() {
  const TELEGRAM_BOT_URL = "https://t.me/WealthLabClub_bot";

  return (
    <>
      {/* Hero Section */}
      <section className="pt-28 pb-16 bg-primary-dark">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <div className="text-white">
                <div className="inline-flex items-center justify-center px-4 py-1 mb-6 rounded-full bg-gradient-to-r from-gradient-start/20 to-gradient-end/20 text-sm">
                  <span className="gradient-text font-medium">Bundle & Save</span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  The Starter Pack: Crypto + Futures
                </h1>
                <p className="text-lg text-gray-300 mb-6">
                  The perfect 1-2 punch. Start with the basics so you know exactly what you're buying, then jump straight into futures to learn how to actively trade it.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={TELEGRAM_BOT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Get The Bundle
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                  <a href="#whats-included" className="btn btn-outline">
                    See What's Included
                  </a>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent z-10 md:hidden"></div>
              <img
                src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Crypto and Futures Bundle Concept"
                className="rounded-lg shadow-xl w-full border border-gray-800 object-cover aspect-video"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-16 bg-primary">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Why Bundle These Together?</h2>
            <p className="text-gray-400">
              Learning to trade without understanding the underlying technology is dangerous. Learning the technology without knowing how to trade it leaves money on the table.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-primary-light p-8 rounded-lg border border-gray-800 flex flex-col h-full">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">1. Build the Foundation</h3>
              <p className="text-gray-400 flex-grow">
                The <strong className="text-white">Intro to Crypto</strong> course ensures you know how to safely buy, store, and transfer digital assets. You'll understand the market cycles and the technology driving the prices. This keeps you safe from scams and technical errors.
              </p>
            </div>

            <div className="bg-primary-light p-8 rounded-lg border border-gray-800 flex flex-col h-full">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">2. Multiply the Opportunity</h3>
              <p className="text-gray-400 flex-grow">
                Once your foundation is solid, the <strong className="text-white">Futures Course</strong> teaches you how to actively trade. Instead of just holding and hoping, you'll learn how to short the market when it drops and use leverage to maximize your capital safely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section id="whats-included" className="py-16 bg-primary-dark">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-10 text-center">
              What's Included in the Bundle
            </h2>

            <div className="space-y-8">
              {/* Course 1 */}
              <div className="bg-primary p-8 rounded-xl border border-gray-800 flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/3">
                  <div className="aspect-video rounded-lg bg-primary-light flex items-center justify-center border border-gray-700">
                    <Lightbulb className="h-12 w-12 text-gradient-mid" />
                  </div>
                </div>
                <div className="md:w-2/3">
                  <h3 className="text-2xl font-bold text-white mb-2">Intro to Crypto</h3>
                  <p className="text-gray-400 mb-4">Complete beginner's guide to digital assets, wallets, and blockchain technology.</p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-sm text-gray-300">
                      <Play className="h-4 w-4 text-gradient-mid mr-2" /> 3 Core Modules
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle className="h-4 w-4 text-gradient-mid mr-2" /> Exchange & Wallet Setup Guide
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle className="h-4 w-4 text-gradient-mid mr-2" /> Security & Scam Prevention
                    </li>
                  </ul>
                  <div className="mt-4">
                    <Link to="/courses/intro-to-crypto" className="text-gradient-mid text-sm font-medium hover:underline flex items-center">
                      View full curriculum <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Plus Icon */}
              <div className="flex justify-center">
                <div className="h-12 w-12 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end flex items-center justify-center shadow-lg shadow-gradient-mid/20 text-white font-bold text-2xl">
                  +
                </div>
              </div>

              {/* Course 2 */}
              <div className="bg-primary p-8 rounded-xl border border-gray-800 flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/3">
                  <div className="aspect-video rounded-lg bg-primary-light flex items-center justify-center border border-gray-700">
                    <TrendingUp className="h-12 w-12 text-gradient-mid" />
                  </div>
                </div>
                <div className="md:w-2/3">
                  <h3 className="text-2xl font-bold text-white mb-2">Futures Trading Basics</h3>
                  <p className="text-gray-400 mb-4">Learn how to trade leverage safely and profit in both bull and bear markets.</p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-sm text-gray-300">
                      <Play className="h-4 w-4 text-gradient-mid mr-2" /> 3 Core Modules
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle className="h-4 w-4 text-gradient-mid mr-2" /> Long vs. Short Strategies
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle className="h-4 w-4 text-gradient-mid mr-2" /> Strict Risk Management Rules
                    </li>
                  </ul>
                  <div className="mt-4">
                    <Link to="/courses/futures-course" className="text-gradient-mid text-sm font-medium hover:underline flex items-center">
                      View full curriculum <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Unlock the Bundle</h2>
            <p className="text-gray-400">
              Get both courses together for a significant discount compared to buying them separately.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-primary-light p-8 rounded-lg border border-gradient-mid flex flex-col h-full relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-gradient-start to-gradient-end text-white text-xs px-3 py-1 font-medium">
                BEST VALUE
              </div>
              <div className="absolute -top-1 -right-1 -left-1 h-1 bg-gradient-to-r from-gradient-start to-gradient-end"></div>
              
              <div className="text-center mb-6 mt-4">
                <Layers className="h-10 w-10 text-gradient-mid mx-auto mb-3" />
                <h3 className="text-2xl font-bold text-white">Starter Pack Bundle</h3>
              </div>

              <div className="space-y-4 my-6 flex-grow bg-primary/50 p-6 rounded-lg">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300"><strong>Intro to Crypto</strong> (Full Access)</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300"><strong>Futures Basics</strong> (Full Access)</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">All Workbooks & Calculators</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Lifetime Updates for Both</span>
                </div>
              </div>

              <a
                href={TELEGRAM_BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full shadow-lg shadow-gradient-mid/20"
              >
                Purchase Bundle via Telegram
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
