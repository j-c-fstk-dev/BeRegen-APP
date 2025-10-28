import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

type PlantIconProps = SVGProps<SVGSVGElement> & {
  isBlooming?: boolean;
};

export function PlantIcon({ isBlooming = false, className, ...props }: PlantIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={cn("transition-all duration-1000", className)}
      {...props}
    >
      <g opacity={isBlooming ? 1 : 0.3}>
        {/* Stem */}
        <path
          d="M50 95V40"
          stroke="hsl(var(--primary))"
          strokeWidth="4"
          className="transition-all duration-1000"
          strokeLinecap="round"
        />
        {/* Leaves */}
        <path
          d="M50 65C40 60 35 50 35 45"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M50 65C60 60 65 50 65 45"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M50 50C42 47 40 40 40 35"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
          strokeLinecap="round"
        />
         <path
          d="M50 50C58 47 60 40 60 35"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Flower */}
        <g transform={`scale(${isBlooming ? 1 : 0.5}) translate(${isBlooming ? '0,0' : '50,40'})`} className="origin-center transition-transform duration-1000" style={{transformBox: 'fill-box', transformOrigin: '50% 40%'}}>
            <circle cx="50" cy="25" r="10" fill="hsl(var(--accent))" />
            <circle cx="50" cy="25" r="5" fill="hsl(var(--background))" />
            <circle cx="40" cy="18" r="8" fill="hsl(var(--primary))" opacity="0.8" />
            <circle cx="60" cy="18" r="8" fill="hsl(var(--primary))" opacity="0.8"/>
            <circle cx="38" cy="32" r="8" fill="hsl(var(--primary))" opacity="0.8"/>
            <circle cx="62" cy="32" r="8" fill="hsl(var(--primary))" opacity="0.8"/>
        </g>
      </g>
    </svg>
  );
}
