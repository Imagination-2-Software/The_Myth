"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";

interface CircularExploreButtonProps {
  href?: string;
}

export function CircularExploreButton({
  href = "/experience",
}: CircularExploreButtonProps) {
  return (
    <MagneticButton strength={0.22}>
      <Link
        href={href}
        aria-label="Explore The Experience"
        className="group relative flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-full border border-[#C7A46B]/80 bg-transparent text-[#F0E9DD] transition-all duration-500 hover:border-[#C7A46B] hover:bg-[#C7A46B] hover:text-[#080809] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A46B] lg:h-32 lg:w-32"
      >
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:h-5 lg:w-5"
          strokeWidth={1.5}
        />
        <span className="text-[10px] font-medium uppercase tracking-[0.22em]">
          Explore
        </span>
      </Link>
    </MagneticButton>
  );
}
