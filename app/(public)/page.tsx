'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { APP_DOMAIN, FEATURES, PRICING_PLANS } from '@/lib/constants';

export default function LandingPage() {
  const [username, setUsername] = useState('');

  return (
    <>
      <Navbar />
      <div className="min-h-screen">
      <main>
        {/* Hero Section */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left order-2 lg:order-1">
              <div className="inline-block mb-4">
                <span className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-semibold shine-effect">
                  ✨ Accessibility-First Platform
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6 leading-tight">
                Your Inclusive{' '}
                <span className="block gradient-text mt-2">Link-in-Bio</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-text-secondary mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Create a beautiful, accessible page to share all your important links.
                Built for everyone, especially for creators with disabilities. 🚀
              </p>

              <div className="max-w-md mx-auto lg:mx-0 mb-6">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <label htmlFor="username-preview" className="sr-only">
                      Choose your username
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary text-sm sm:text-base">
                        {APP_DOMAIN}/
                      </span>
                      <input
                        id="username-preview"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="yourname"
                        className="w-full pl-28 sm:pl-32 pr-4 py-3 sm:py-4 bg-slate-800 border-2 border-slate-700 rounded-xl text-white placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary transition-all text-sm sm:text-base shadow-sm"
                        aria-label="Username preview"
                      />
                    </div>
                  </div>
                  <Link href="/register" className="w-full sm:w-auto">
                    <Button size="lg" className="w-full sm:w-auto shine-effect pulse-glow shadow-lg shadow-primary/50 hover:scale-105 transition-transform">
                      🎯 Get Started Free
                    </Button>
                  </Link>
                </div>
              </div>

              <p className="text-sm text-text-secondary flex items-center justify-center lg:justify-start gap-2">
                <span className="text-primary text-xl">⚡</span>{' '}
                Free forever. No credit card required.
              </p>
            </div>

            {/* Mobile Link Image */}
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative float-animation">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-teal-500/30 rounded-3xl blur-2xl" />
                <Image 
                  src="/mobile-link.svg" 
                  alt="Mobile link-in-bio preview" 
                  width={280} 
                  height={560}
                  className="relative z-10 drop-shadow-2xl"
                  priority
                />
                {/* Decorative circles */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse" />
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-teal-500/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '0.5s' }} />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-surface/50 py-16 sm:py-20 border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-4">
                Built for <span className="gradient-text">Everyone</span>
              </h2>
              <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
                Powerful features that make your link-in-bio accessible and beautiful
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {FEATURES.map((feature) => (
                <Card key={feature.title} className="hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-xl group">
                  <div className="text-5xl sm:text-6xl mb-4 transform group-hover:scale-110 transition-transform" aria-hidden="true">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Simple, <span className="gradient-text">Inclusive</span> Pricing
            </h2>
            <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
              Free for users with disabilities. Always. 💚
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {PRICING_PLANS.map((plan, index) => (
              <Card key={plan.name} className={`relative hover:scale-105 transition-all duration-300 flex flex-col ${index === 1 ? 'border-primary shadow-2xl ring-2 ring-primary/30 mt-0 lg:scale-110 lg:z-10' : 'mt-6 lg:mt-8'}`}>
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-800 px-3 py-1 z-10">
                    <div className="bg-gradient-to-r from-primary to-emerald-400 text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap shadow-lg">
                      ✨ {plan.badge}
                    </div>
                  </div>
                )}
                <div className="flex-grow">
                  <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-6">
                    <span className="text-4xl sm:text-5xl font-bold gradient-text">
                      ${plan.price}
                    </span>
                    <span className="text-text-secondary text-sm sm:text-base">/month</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start text-sm sm:text-base">
                        <svg
                          className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/register" className="mt-auto">
                  <Button
                    variant={index === 1 ? 'primary' : 'secondary'}
                    className={`w-full ${index === 1 ? 'shine-effect shadow-lg shadow-primary/30 bg-gradient-to-r from-primary to-emerald-500 hover:from-primary-hover hover:to-emerald-600 text-white font-bold' : ''}`}
                  >
                    {index === 1 ? '🎉 Claim Free Access' : 'Get Started'}
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="bg-surface/50 py-16 sm:py-20 border-y border-border">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-4">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h2>
            </div>
            
            <div className="space-y-6">
              <Card className="hover:border-primary/30 transition-all hover:shadow-lg">
                <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-2 flex items-center gap-2">
                  <span className="text-2xl">💰</span>{' '}
                  Is it really free?
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  Yes! Our free plan includes unlimited links and basic customization.
                  Users with disabilities get all premium features for free.
                </p>
              </Card>
              <Card className="hover:border-primary/30 transition-all">
                <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-2 flex items-center gap-2">
                  <span className="text-2xl">♿</span>{' '}
                  How do I qualify for the Disability plan?
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  Simply contact our support team with proof of disability status.
                  We respect your privacy and handle all information confidentially.
                </p>
              </Card>
              <Card className="hover:border-primary/30 transition-all">
                <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-2 flex items-center gap-2">
                  <span className="text-2xl">🎯</span>{' '}
                  What makes this platform accessible?
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  We built every feature with screen readers, keyboard navigation,
                  and high contrast in mind. All pages are WCAG 2.1 AA compliant.
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
    <Footer />
    </>
  );
}