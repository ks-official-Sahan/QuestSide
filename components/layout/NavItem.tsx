'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface NavItemProps {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function NavItem({ href, children, onClick, className }: NavItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <Link 
      href={href}
      onClick={onClick}
      className={cn(
        "relative px-4 py-1.5 rounded-full text-xs font-headline font-bold uppercase tracking-wider transition-colors duration-160 ease-out active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]",
        isActive 
          ? "text-[#C5A059]" 
          : "text-white/80 [@media(hover:hover)]:hover:text-[#C5A059] [@media(hover:hover)]:hover:bg-white/5",
        className
      )}
    >
      {isActive && (
        <motion.span
          layoutId="activeNavPill"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="absolute inset-0 bg-[#C5A059]/20 border border-[#C5A059]/40 rounded-full z-0"
        />
      )}
      <span className="relative z-10">{children}</span>
    </Link>
  );
}
