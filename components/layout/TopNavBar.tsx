'use client';

import React, { useState, useEffect } from 'react';
import { NavItem } from './NavItem';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { Menu, ArrowRight } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import Link from 'next/link';
import { MobileMenu } from '@/components/ui/MobileMenu';

export function TopNavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 80) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    const heroZone = typeof window !== 'undefined' ? window.innerHeight * 0.4 : 0;

    if (latest > lastScrollY && latest > 150 && latest > heroZone) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setLastScrollY(latest);
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-250%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        data-navbar
        className="fixed w-full z-50 transition-all duration-300 top-12 md:top-14"
      >
        <div className="flex items-center justify-between w-[94%] max-w-screen-2xl mx-auto relative gap-2">

          {/* LEFT: QuestSide Brand Identity with Official Logo */}
          <div data-nav-logo className="flex-1 flex items-center justify-start z-[60]">
            <Logo size="md" />
          </div>

          {/* CENTER: Desktop Floating Liquid Glass Pill Navigation */}
          <div className="hidden lg:flex flex-none justify-center items-center z-[10]">
            <motion.div
              animate={{
                padding: isScrolled ? "4px 8px" : "6px 12px",
                boxShadow: isScrolled ? "0 4px 24px rgba(0,0,0,0.3)" : "0 4px 20px rgba(0,0,0,0.2)"
              }}
              className="flex items-center rounded-full liquid-glass backdrop-blur-2xl border border-white/20 dark:border-white/10 transition-all duration-300 shadow-2xl"
            >
              <NavItem href="/" className="px-3 xl:px-4">Home</NavItem>
              <NavItem href="/about" className="px-3 xl:px-4">About</NavItem>
              <NavItem href="/services" className="px-3 xl:px-4">Services</NavItem>
              <NavItem href="/properties" className="px-3 xl:px-4">Properties</NavItem>
              <NavItem href="/projects" className="px-3 xl:px-4">Projects</NavItem>
              <NavItem href="/blog" className="px-3 xl:px-4">Insights</NavItem>
            </motion.div>
          </div>

          {/* RIGHT: Actions */}
          <div className="flex-1 flex items-center justify-end gap-3 z-[60]">
            <ThemeToggle />
            <div className="hidden sm:block">
              <Link href="/contact">
                <Button size="md" className="flex items-center gap-2">
                  <span>Consultation</span>
                  <span className="w-6 h-6 rounded-full bg-black/20 flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 text-black" />
                  </span>
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <Button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] p-2 text-white rounded-full transition-colors liquid-glass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] active:scale-95 cursor-pointer"
              aria-label="Open QuestSide Real Estate mobile menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
