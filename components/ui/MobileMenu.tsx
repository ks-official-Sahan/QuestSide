'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { NavItem } from '@/components/layout/NavItem';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import Link from 'next/link';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuVariants = {
  initial: { opacity: 0, y: '-100%' },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.28, ease: [0.23, 1, 0.32, 1] as const }
  },
  exit: { 
    opacity: 0, 
    y: '-100%',
    transition: { duration: 0.18, ease: [0.32, 0.72, 0, 1] as const }
  }
};

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/properties', label: 'Properties' },
  { href: '/contact', label: 'Contact' },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div 
          id="mobile-menu"
          initial="initial"
          animate="animate"
          exit="exit"
          variants={menuVariants}
          className="fixed inset-0 bg-[#050505]/95 backdrop-blur-3xl z-[100] lg:hidden flex flex-col p-6 overflow-y-auto text-white"
        >
          <div className="flex items-center justify-between mb-8 shrink-0">
            <Logo size="sm" />
            
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/10 text-white hover:text-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] transition-colors cursor-pointer"
                aria-label="Close mobile menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 my-auto py-6">
            {navItems.map((item, idx) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: 0.08 + idx * 0.035, ease: [0.23, 1, 0.32, 1] as const }}
              >
                <NavItem href={item.href} onClick={onClose} className="text-lg py-3">
                  {item.label}
                </NavItem>
              </motion.div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10 shrink-0 space-y-4">
            <Link href="/contact" onClick={onClose} className="block w-full">
              <Button size="lg" className="w-full flex items-center justify-center gap-2">
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
