'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  href?: string;
}

export function Logo({ className, size = 'md', href = '/' }: LogoProps) {
  const logoDimensions = {
    sm: { width: 140, height: 42 },
    md: { width: 180, height: 54 },
    lg: { width: 230, height: 68 },
  }[size];

  const content = (
    <div className={cn("inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-xl p-1", className)}>
      <div className="relative flex items-center justify-center">
        <Image
          src="/images/logo.png"
          alt="QuestSide Real Estate Abu Dhabi Logo"
          width={logoDimensions.width}
          height={logoDimensions.height}
          priority
          className="h-9 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
