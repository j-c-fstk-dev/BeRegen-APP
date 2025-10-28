import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';
import type { HabitCategory } from '@/types';

type GardenPlantProps = SVGProps<SVGSVGElement> & {
  isBlooming?: boolean;
  category: HabitCategory;
};

// Define HSL color variables for each category
const categoryColors = {
  Environmental: {
    '--plant-primary': '140 25% 31%',
    '--plant-accent': '120 40% 60%',
  },
  Social: {
    '--plant-primary': '207 44% 30%',
    '--plant-accent': '220 50% 70%',
  },
  Personal: {
    '--plant-primary': '340 35% 45%',
    '--plant-accent': '350 50% 75%',
  },
};

export function GardenPlant({ isBlooming = false, category, className, ...props }: GardenPlantProps) {
  const colors = categoryColors[category];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={cn("transition-all duration-1000", className)}
      style={colors as React.CSSProperties}
      {...props}
    >
      {/* Stem and basic leaves (visible for both states) */}
      <path
        d="M50 95V40"
        stroke="hsl(var(--plant-primary))"
        strokeWidth="4"
        strokeLinecap="round"
        className="transition-colors duration-500"
      />
      <path
        d={`M50 80 C40 75 35 65 35 60`}
        fill="none"
        stroke="hsl(var(--plant-primary))"
        strokeWidth="3"
        strokeLinecap="round"
        className="transition-colors duration-500"
      />
      <path
        d={`M50 80 C60 75 65 65 65 60`}
        fill="none"
        stroke="hsl(var(--plant-primary))"
        strokeWidth="3"
        strokeLinecap="round"
        className="transition-colors duration-500"
      />

      {/* Sprout state */}
      <g opacity={isBlooming ? 0 : 1} className="transition-opacity duration-500" style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}>
        <path
          d="M50 60C45 57 42 50 42 45"
          fill="none"
          stroke="hsl(var(--muted-foreground))"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M50 60C55 57 58 50 58 45"
          fill="none"
          stroke="hsl(var(--muted-foreground))"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      
      {/* Blooming state */}
      <g transform={`scale(${isBlooming ? 1 : 0.4})`} className="origin-center transition-transform duration-1000" style={{ transformBox: 'fill-box', transformOrigin: '50% 40%' }}>
        <g opacity={isBlooming ? 1 : 0} className="transition-opacity duration-500 delay-300">
          <path
            d="M50 50C42 47 40 40 40 35"
            fill="none"
            stroke="hsl(var(--plant-primary))"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M50 50C58 47 60 40 60 35"
            fill="none"
            stroke="hsl(var(--plant-primary))"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="50" cy="25" r="10" fill="hsl(var(--plant-accent))" />
          <circle cx="50" cy="25" r="5" fill="hsl(var(--background))" />
          <circle cx="40" cy="18" r="8" fill="hsl(var(--plant-primary))" opacity="0.8" />
          <circle cx="60" cy="18" r="8" fill="hsl(var(--plant-primary))" opacity="0.8" />
          <circle cx="38" cy="32" r="8" fill="hsl(var(--plant-primary))" opacity="0.8" />
          <circle cx="62" cy="32" r="8" fill="hsl(var(--plant-primary))" opacity="0.8" />
        </g>
      </g>
    </svg>
  );
}
