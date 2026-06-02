import {
  ArrowRight,
  TrendingUp,
  CheckCircle,
  Play,
  Briefcase,
  Shield,
  Layers,
  Lightbulb,
  Award
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ComboTrifecta() {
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
                  <span className="gradient-text font-medium">Ultimate Bundle</span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  The Complete Playbook
                </h1>
                <p className="text-lg text-gray-300 mb-6">
                  Take yourself from absolute zero to a confident, versatile trader. Getting all three core courses together is the smartest move for your education (and your wallet).
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={TELEGRAM_BOT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Get The Trifecta Bundle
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
                src="https://images.unsplash.com/photo-1629537060162-41ff48997d2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Ultimate Trading Bundle Concept"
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
            <h2 className="text-3xl font-bold text-white mb-4">The Complete Trading Journey</h2>
            <p className="text-gray-400">
              Don't learn in fragments. The Trifecta bundle takes you through a logical progression from understanding the technology to executing advanced derivative strategies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-primary-light p-8 rounded-lg border border-gray-800 flex flex-col h-full">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Step 1: Foundation</h3>
              <p className="text-gray-400 flex-grow">
                Understand the asset class. Learn how to securely store your wealth and navigate exchanges without falling victim to scams or technical errors.
              </p>
            </div>

            <div className="bg-primary-light p-8 rounded-lg border border-gray-800 flex flex-col h-full">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Step 2: Active Trading</h3>
              <p className="text-gray-400 flex-grow">
                Stop relying on "up only" markets. Learn to use leverage and short-selling to extract daily profit from volatility.
              </p>
            </div>

            <div className="bg-primary-light p-8 rounded-lg border border-gray-800 flex flex-col h-full">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-6">
                <Briefcase className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Step 3: Defense & Yield</h3>
              <p className="text-gray-400 flex-grow">
                Protect your long-term bags with put options and generate weekly passive income by selling covered calls.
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
              What's Included in the Trifecta
            </h2>

            <div className="space-y-6">
              {/* Course 1 */}
              <div className="bg-primary p-6 rounded-xl border border-gray-800 flex flex-col sm:flex-row gap-6 items-center">
                <div className="sm:w-1/4">
                  <div className="aspect-square sm:aspect-auto sm:h-32 w-full rounded-lg bg-primary-light flex items-center justify-center border border-gray-700">
                    <Lightbulb className="h-10 w-10 text-gradient-mid" />
                  </div>
                </div>
                <div className="sm:w-3/4">
                  <h3 className="text-xl font-bold text-white mb-2">Intro to Crypto</h3>
                  <p className="text-gray-400 text-sm mb-3">Complete beginner's guide to digital assets, wallets, and blockchain technology.</p>
                  <div className="flex gap-4">
                    <Link to="/courses/intro-to-crypto" className="text-gradient-mid text-sm font-medium hover:underline flex items-center">
                      View details <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Plus Icon */}
              <div className="flex justify-center">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end flex items-center justify-center shadow-lg shadow-gradient-mid/20 text-white font-bold text-lg">
                  +
                </div>
              </div>

              {/* Course 2 */}
              <div className="bg-primary p-6 rounded-xl border border-gray-800 flex flex-col sm:flex-row gap-6 items-center">
                <div className="sm:w-1/4">
                  <div className="aspect-square sm:aspect-auto sm:h-32 w-full rounded-lg bg-primary-light flex items-center justify-center border border-gray-700">
                    <TrendingUp className="h-10 w-10 text-gradient-mid" />
                  </div>
                </div>
                <div className="sm:w-3/4">
                  <h3 className="text-xl font-bold text-white mb-2">Futures Trading Basics</h3>
                  <p className="text-gray-400 text-sm mb-3">Learn how to trade leverage safely and profit in both bull and bear markets.</p>
                  <div className="flex gap-4">
                    <Link to="/courses/futures-course" className="text-gradient-mid text-sm font-medium hover:underline flex items-center">
                      View details <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Plus Icon */}
              <div className="flex justify-center">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end flex items-center justify-center shadow-lg shadow-gradient-mid/20 text-white font-bold text-lg">
                  +
                </div>
              </div>

              {/* Course 3 */}
              <div className="bg-primary p-6 rounded-xl border border-gray-800 flex flex-col sm:flex-row gap-6 items-center">
                <div className="sm:w-1/4">
                  <div className="aspect-square sm:aspect-auto sm:h-32 w-full rounded-lg bg-primary-light flex items-center justify-center border border-gray-700">
                    <Briefcase className="h-10 w-10 text-gradient-mid" />
                  </div>
                </div>
                <div className="sm:w-3/4">
                  <h3 className="text-xl font-bold text-white mb-2">Options Made Simple</h3>
                  <p className="text-gray-400 text-sm mb-3">Master calls, puts, portfolio protection, and income generation strategies.</p>
                  <div className="flex gap-4">
                    <Link to="/courses/options-course" className="text-gradient-mid text-sm font-medium hover:underline flex items-center">
                      View details <ArrowRight className="h-4 w-4 ml-1" />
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
            <h2 className="text-3xl font-bold text-white mb-4">Unlock the Trifecta</h2>
            <p className="text-gray-400">
              Get all three courses together for our absolute best discount.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-primary-light p-8 rounded-lg border border-gradient-mid flex flex-col h-full relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-gradient-start to-gradient-end text-white text-xs px-3 py-1 font-medium">
                ULTIMATE SAVINGS
              </div>
              <div className="absolute -top-1 -right-1 -left-1 h-1 bg-gradient-to-r from-gradient-start to-gradient-end"></div>
              
              <div className="text-center mb-6 mt-4">
                <Award className="h-10 w-10 text-gradient-mid mx-auto mb-3" />
                <h3 className="text-2xl font-bold text-white">The Complete Playbook</h3>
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
                  <span className="text-gray-300"><strong>Options Simple</strong> (Full Access)</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">All Workbooks & Calculators</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-gradient-mid mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">Lifetime Updates for All</span>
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
