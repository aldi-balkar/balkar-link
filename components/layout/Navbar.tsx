'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { APP_NAME } from '@/lib/constants';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-50 shadow-sm" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold gradient-text hover:scale-105 transition-transform flex items-center gap-2">
              <span className="text-2xl">🔗</span>
              {APP_NAME}
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="#pricing"
              className="text-text-secondary hover:text-primary transition-colors font-medium"
            >
              Pricing
            </Link>
            <Link
              href="#faq"
              className="text-text-secondary hover:text-primary transition-colors font-medium"
            >
              FAQ
            </Link>
            <Link
              href="/login"
              className="text-text-secondary hover:text-primary transition-colors font-medium"
            >
              Sign In
            </Link>
            <Link href="/register">
              <Button size="sm" className="shine-effect">Sign Up</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-text-primary hover:text-primary transition-colors p-2"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-border animate-in slide-in-from-top">
            <Link
              href="#pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2 text-text-secondary hover:text-primary hover:bg-surface-light rounded-lg transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="#faq"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2 text-text-secondary hover:text-primary hover:bg-surface rounded-lg transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2 text-text-secondary hover:text-primary hover:bg-surface rounded-lg transition-colors"
            >
              Sign In
            </Link>
            <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>
              <Button size="sm" className="w-full">Sign Up</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
