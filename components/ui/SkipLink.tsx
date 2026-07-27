import React from 'react';

export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-[#C5A059] focus:text-black focus:font-bold focus:rounded-full focus:shadow-2xl"
    >
      Skip to main content
    </a>
  );
}
