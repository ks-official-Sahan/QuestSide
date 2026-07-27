'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
        "px-4 py-1.5 rounded-full text-xs font-headline font-bold uppercase tracking-wider transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]",
        isActive 
          ? "bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40" 
          : "text-white/80 hover:text-[#C5A059] hover:bg-white/5",
        className
      )}
    >
      {children}
    </Link>
  );
}
