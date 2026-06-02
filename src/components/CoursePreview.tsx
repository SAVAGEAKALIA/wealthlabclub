import { Lightbulb, TrendingUp, Briefcase, Layers, Zap, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

type Course = {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon: JSX.Element;
  features: string[];
  status: 'available' | 'coming-soon';
  popular?: boolean;
  badge?: string;
  link?: string;
};

export default function CoursePreview() {
  const courses: Course[] = [
    {
      id: 1,
      slug: 'intro-to-crypto',
      title: "Intro to Crypto",
      description: "Complete beginner's guide to digital assets, wallets, and blockchain technology.",
      icon: <Lightbulb className="h-8 w-8" />,
      features: [
        "Blockchain basics explained simply",
        "Exchange & Wallet Setup Guide",
        "Security & Scam Prevention"
      ],
      status: 'available',
      link: "/courses/intro-to-crypto"
    },
    {
      id: 2,
      slug: 'futures-trading-basics',
      title: "Futures Trading Basics",
      description: "Learn how to trade leverage safely and profit in both bull and bear markets.",
      icon: <TrendingUp className="h-8 w-8" />,
      features: [
        "Long vs. Short Strategies",
        "Strict Risk Management Rules",
        "Leverage fundamentals"
      ],
      status: 'available',
      popular: true,
      link: "/courses/futures-course"
    },
    {
      id: 3,
      slug: 'options-made-simple',
      title: "Options Made Simple",
      description: "Master calls, puts, portfolio protection, and income generation strategies.",
      icon: <Briefcase className="h-8 w-8" />,
      features: [
        "Calls vs. Puts",
        "Hedging Techniques",
        "Selling Premium for Income"
      ],
      status: 'available',
      link: "/courses/options-course"
    },
    {
      id: 4,
      slug: 'starter-pack',
      title: "Starter Pack Bundle",
      description: "The perfect 1-2 punch. Build your foundation then learn to actively trade.",
      icon: <Layers className="h-8 w-8" />,
      features: [
        "Intro to Crypto + Futures Course",
        "All Workbooks & Calculators",
        "Bundle Discount applied"
      ],
      status: 'available',
      badge: "BEST VALUE",
      link: "/bundles/crypto-futures"
    },
    {
      id: 5,
      slug: 'traders-toolkit',
      title: "Trader's Toolkit Bundle",
      description: "Master both sides of the market. Flexibility with futures, safety with options.",
      icon: <Zap className="h-8 w-8" />,
      features: [
        "Futures Course + Options Course",
        "Active Trading + Defense",
        "Bundle Discount applied"
      ],
      status: 'available',
      link: "/bundles/futures-options"
    },
    {
      id: 6,
      slug: 'trifecta-bundle',
      title: "The Trifecta Bundle",
      description: "The ultimate package taking you from absolute zero to a versatile trader.",
      icon: <Award className="h-8 w-8" />,
      features: [
        "All 3 Core Courses",
        "Ultimate Savings",
        "Lifetime Updates for All"
      ],
      status: 'available',
      badge: "ULTIMATE",
      link: "/bundles/trifecta"
    }
    
  ];

  return (
    <section id="courses" className="section bg-primary-light">
      <div className="container">
        <h2 className="section-title text-center">Our Courses</h2>
        <p className="section-subtitle text-center">
          Comprehensive cryptocurrency education designed to take you from beginner to expert. All courses include lifetime access and community support.
        </p>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {courses.map((course) => (
            <div 
              key={course.id} 
              className="course-card relative"
            >
              {course.badge && (
                <div className="card-badge">
                  {course.badge}
                </div>
              )}
              {course.popular && !course.badge && (
                <div className="card-badge">
                  Most Popular
                </div>
              )}
              <div className="p-6 flex-grow">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${course.popular ? 'gradient-icon-bg' : 'bg-gradient-to-r from-gradient-start/10 to-gradient-end/10 text-gradient-mid'}`}>
                  {course.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{course.title}</h3>
                <p className="text-gray-400 mb-4">{course.description}</p>
                <ul className="space-y-2 mb-4">
                  {course.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="h-5 w-5 text-gradient-mid mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-400 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-primary p-6 border-t border-gray-800">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">Available Now</span>
                  </div>
                  {course.link && (
                    <Link 
                      to={course.link}
                      className="btn btn-primary px-4 py-2"
                    >
                      View Details
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
  