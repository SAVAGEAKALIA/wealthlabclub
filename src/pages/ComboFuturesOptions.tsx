import {
  ArrowRight,
  TrendingUp,
  CheckCircle,
  Play,
  Briefcase,
  Shield,
  Layers,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ComboFuturesOptions() {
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
                  <span className="gradient-text font-medium">Advanced Bundle</span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  The Trader's Toolkit: Futures + Options
                </h1>
                <p className="text-lg text-gray-300 mb-6">
                  The ultimate trader's toolkit. Master both sides of the market. You'll get the flexibility to trade daily moves with futures, plus the strategic safety of options.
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
                src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Futures and Options Bundle Concept"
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
            <h2 className="text-3xl font-bold text-white mb-4">Why Combine These Strategies?</h2>
            <p className="text-gray-400">
              Professional traders don't rely on just one tool. By combining Futures and Options, you unlock the ability to profit in literally any market condition—up, down, or sideways.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-primary-light p-8 rounded-lg border border-gray-800 flex flex-col h-full">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Active Daily Trading</h3>
              <p className="text-gray-400 flex-grow">
                The <strong className="text-white">Futures Course</strong> gives you the tools to capitalize on short-term price movements. When you see a setup on the charts, futures allow you to strike quickly with precision and controlled leverage.
              </p>
            </div>

            <div className="bg-primary-light p-8 rounded-lg border border-gray-800 flex flex-col h-full">
              <div className="w-12 h-12 bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 rounded-lg flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-gradient-mid" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Strategic Defense & Income</h3>
              <p className="text-gray-400 flex-grow">
                The <strong className="text-white">Options Course</strong> acts as your shield and your passive income engine. Use options to hedge your risky futures trades, or sell options to collect weekly premiums while you wait for your next big setup.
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
                    <Briefcase className="h-12 w-12 text-gradient-mid" />
                  </div>
                </div>
                <div className="md:w-2/3">
                  <h3 className="text-2xl font-bold text-white mb-2">Options Made Simple</h3>
                  <p className="text-gray-400 mb-4">Master calls, puts, portfolio protection, and income generation strategies.</p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-sm text-gray-300">
                      <Play className="h-4 w-4 text-gradient-mid mr-2" /> 3 Core Modules
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle className="h-4 w-4 text-gradient-mid mr-2" /> Hedging Techniques
                    </li>
                    <li className="flex items-center text-sm text-gray-300">
                      <CheckCircle className="h-4 w-4 text-gradient-mid mr-2" /> Selling Premium for Income
                    </li>
                  </ul>
                  <div className="mt-4">
                    <Link to="/courses/options-course" className="text-gradient-mid text-sm font-medium hover:underline flex items-center">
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
              Get both advanced courses together for a significant discount compared to buying them separately.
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
                <h3 className="text-2xl font-bold text-white">Trader's Toolkit Bundle</h3>
              </div>

              <div className="space-y-4 my-6 flex-grow bg-primary/50 p-6 rounded-lg">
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
