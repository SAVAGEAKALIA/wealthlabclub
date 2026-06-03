import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { WealthLabLogo } from "./WealthLabLogo";
import { useState } from "react";

interface HeaderProps {
  mobileMenuOpen: boolean;
  toggleMenu: () => void;
}

export default function Header({ mobileMenuOpen, toggleMenu }: HeaderProps) {
  const [bannerVisible, setBannerVisible] = useState(false);

  const closeBanner = () => {
    setBannerVisible(false);
  };

  return (
    <>
      <header className="fixed w-full bg-primary-dark/90 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <div className="w-10 h-10 mr-3 rounded-full overflow-hidden">
                  <WealthLabLogo />
                </div>
                <span className="text-xl font-bold text-white">Wealth Lab</span>
              </Link>
            </div>

            <div className="hidden md:block">
              <nav className="flex items-center space-x-8">
                <Link
                  to="/"
                  className="text-white hover:text-gradient-mid transition-colors"
                >
                  Home
                </Link>
                <div className="relative group">
                  <button className="text-white hover:text-gradient-mid transition-colors flex items-center">
                    Courses
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  <div className="absolute left-0 mt-2 w-64 rounded-md shadow-lg bg-primary-light border border-gray-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <div className="rounded-md ring-1 ring-black ring-opacity-5 py-1">
                      {/*<Link*/}
                      {/*  to="/courses/futures-trading"*/}
                      {/*  className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary"*/}
                      {/*>*/}
                      {/*  Futures Trading Masterclass*/}
                      {/*</Link>*/}
                      {/*<Link*/}
                      {/*  to="/courses/technical-analysis"*/}
                      {/*  className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary"*/}
                      {/*>*/}
                      {/*  Technical Analysis 101*/}
                      {/*</Link>*/}
                      {/*<Link*/}
                      {/*  to="/courses/options-trading-masterclass"*/}
                      {/*  className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary"*/}
                      {/*>*/}
                      {/*  Options Trading Masterclass*/}
                      {/*</Link>*/}
                      {/*<Link*/}
                      {/*  to="/courses/options-trading-basics"*/}
                      {/*  className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary"*/}
                      {/*>*/}
                      {/*  Options Trading 101*/}
                      {/*</Link>*/}
                      {/*<Link*/}
                      {/*  to="/courses/bull-run"*/}
                      {/*  className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary"*/}
                      {/*>*/}
                      {/*  Bull Run Cohort*/}
                      {/*</Link>*/}
                      {/*<Link to="/courses/bitcoin-crypto" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary">*/}
                      {/*  Bitcoin & Crypto 101*/}
                      {/*</Link>*/}
                      {/*<Link to="/courses/wallets-exchanges" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary">*/}
                      {/*  Wallets & Exchanges 101*/}
                      {/*</Link>*/}
                      {/*<div className="border-t border-gray-700 my-1"></div>*/}

                      {/*Addition of New Courses*/}

                      {/*<div className="px-4 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">New</div>*/}
                      <Link to="/courses/intro-to-crypto" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary">
                        Intro to Crypto
                      </Link>
                      <Link to="/courses/futures-course" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary">
                        Futures Course
                      </Link>
                      <Link to="/courses/options-course" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary">
                        Options Course
                      </Link>
                      <div className="border-t border-gray-700 my-1"></div>
                      <div className="px-4 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">Bundles</div>
                      <Link to="/bundles/crypto-futures" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary">
                        Starter Pack
                      </Link>
                      <Link to="/bundles/futures-options" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary">
                        Trader's Toolkit
                      </Link>
                      <Link to="/bundles/trifecta" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary">
                        The Trifecta
                      </Link>
                    </div>
                  </div>
                </div>
                <Link
                  to="/about"
                  className="text-white hover:text-gradient-mid transition-colors"
                >
                  About
                </Link>
              </nav>
            </div>

            <div className="hidden md:block">
              <a
                href="https://t.me/WealthLabClub_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Get Started
              </a>
            </div>

            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white focus:outline-none"
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden ${mobileMenuOpen ? "block" : "hidden"}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 bg-primary-dark">
            <Link
              onClick={toggleMenu}
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"
            >
              Home
            </Link>
            {/*<Link*/}
            {/*  to="/courses/futures-trading"*/}
            {/*  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"*/}
            {/*>*/}
            {/*  Futures Trading Masterclass*/}
            {/*</Link>*/}
            {/*<Link*/}
            {/*  to="/courses/technical-analysis"*/}
            {/*  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"*/}
            {/*>*/}
            {/*  Technical Analysis 101*/}
            {/*</Link>*/}
            {/*<Link*/}
            {/*  to="/courses/options-trading-masterclass"*/}
            {/*  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"*/}
            {/*>*/}
            {/*  Options Trading Masterclass*/}
            {/*</Link>*/}
            {/*<Link*/}
            {/*  to="/courses/options-trading-basics"*/}
            {/*  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"*/}
            {/*>*/}
            {/*  Options Trading 101*/}
            {/*</Link>*/}
            {/*<Link*/}
            {/*  to="/bitcoin-crypto"*/}
            {/*  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"*/}
            {/*>*/}
            {/*  Bitcoin & Crypto 101*/}
            {/*</Link>*/}
            {/*<Link*/}
            {/*  to="/courses/wallets-exchanges"*/}
            {/*  className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"*/}
            {/*>*/}
            {/*  Wallets & Exchanges 101*/}
            {/*</Link>*/}
            {/*<div className="border-t border-gray-700 my-2"></div>*/}
            {/*<div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">New Courses</div>*/}
            <Link
              onClick={toggleMenu}
              to="/courses/intro-to-crypto"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"
            >
              Intro to Crypto
            </Link>
            <Link
              onClick={toggleMenu}
              to="/courses/futures-course"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"
            >
              Futures Course
            </Link>
            <Link
              onClick={toggleMenu}
              to="/courses/options-course"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"
            >
              Options Course
            </Link>
            <div className="border-t border-gray-700 my-2"></div>
            <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">Bundles</div>
            <Link
              onClick={toggleMenu}
              to="/bundles/crypto-futures"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"
            >
              Starter Pack Bundle
            </Link>
            <Link
              onClick={toggleMenu}
              to="/bundles/futures-options"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"
            >
              Trader's Toolkit Bundle
            </Link>
            <Link
              onClick={toggleMenu}
              to="/bundles/trifecta"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"
            >
              The Trifecta Bundle
            </Link>
            <div className="border-t border-gray-700 my-2"></div>
            <Link
              onClick={toggleMenu}
              to="/about"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary"
            >
              About
            </Link>
            <div className="pt-4">
              <a
                onClick={toggleMenu}
                href="https://t.me/WealthLabClub_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn btn-primary text-center"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Promotional Banner */}
      {/* {bannerVisible && (
        <div className="fixed w-full top-16 bg-gradient-to-r from-blue-500 to-green-400 z-40 py-3">
          <div className="container">
            <div className="flex items-center justify-between">
              <div className="flex-1 text-center">
                <p className="text-white font-semibold text-sm md:text-base">
                  Bullrun cohorts coming soon!
                  <span className="ml-2 text-white/90">
                    Join the{" "}
                    <a
                      className="underline"
                      href="https://new-course-bull.web.app/"
                    >
                      waitlist
                    </a>
                  </span>
                </p>
              </div>
              <button
                onClick={closeBanner}
                className="text-white hover:text-white/70 p-1 ml-4 flex-shrink-0"
                aria-label="Close banner"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )} */}
    </>
  );
}
